/**
 * Test Suite for Candidate Search and Management Features
 * Unit and Integration Tests for QA Coverage
 */

// Test data helpers
const testUsers = {
  recruiter: {
    _id: 'recruiter_001',
    email: 'recruiter@test.com',
    role: 'recruiter',
    companyName: 'Tech Corp'
  },
  candidate1: {
    _id: 'candidate_001',
    name: 'John Doe',
    email: 'john@test.com',
    role: 'jobseeker',
    title: 'Senior React Developer',
    totalExperienceYears: 5,
    expectedSalary: 120000,
    currentLocation: 'San Francisco',
    skills: ['React', 'JavaScript', 'Node.js'],
    currentCompany: 'Tech Startup',
    noticePeriod: '30 days',
    resumeContent: 'React expert with 5 years experience in JavaScript and Node.js'
  },
  candidate2: {
    _id: 'candidate_002',
    name: 'Jane Smith',
    email: 'jane@test.com',
    role: 'jobseeker',
    title: 'Backend Engineer',
    totalExperienceYears: 7,
    expectedSalary: 140000,
    currentLocation: 'New York',
    skills: ['Python', 'Java', 'Kubernetes'],
    currentCompany: 'Enterprise Inc',
    noticePeriod: '60 days',
    resumeContent: 'Backend engineer with expertise in Java, Python, and Kubernetes'
  }
};

// ==================== ADVANCED SEARCH TESTS ====================

describe('Advanced Candidate Search', () => {

  test('Should return candidates matching single skill filter', async () => {
    // Given: Database has candidate with React skill
    // When: Search for React
    // Then: Candidate should be returned
    const result = await searchCandidates({
      programmingLanguages: ['React']
    });

    expect(result.candidates.length).toBeGreaterThan(0);
    expect(result.candidates[0].programmingLanguages).toContain('React');
  });

  test('Should return candidates matching multiple mandatory skills', async () => {
    // When: Search for both "React" AND "Node.js"
    // Then: Only candidates with both skills should be returned
    const result = await searchCandidates({
      mandatorySkills: ['React', 'Node.js']
    });

    result.candidates.forEach(candidate => {
      expect(candidate.skills).toContain('React');
      expect(candidate.skills).toContain('Node.js');
    });
  });

  test('Should combine mandatory and optional skills correctly', async () => {
    // Given: Search with mandatorySkills AND optionalSkills
    // When: Executing search
    // Then: Results should have ALL mandatory + AT LEAST ONE optional
    const result = await searchCandidates({
      mandatorySkills: ['React'],
      optionalSkills: ['Vue', 'Angular']
    });

    result.candidates.forEach(candidate => {
      expect(candidate.skills).toContain('React');
      const hasOptional = ['Vue', 'Angular'].some(s => candidate.skills.includes(s));
      expect(hasOptional).toBe(true);
    });
  });

  test('Should filter by experience range', async () => {
    // When: Search with minExperience=3 and maxExperience=7
    // Then: Only candidates with 3-7 years should be returned
    const result = await searchCandidates({
      minExperience: 3,
      maxExperience: 7
    });

    result.candidates.forEach(candidate => {
      expect(candidate.totalExperienceYears).toBeGreaterThanOrEqual(3);
      expect(candidate.totalExperienceYears).toBeLessThanOrEqual(7);
    });
  });

  test('Should filter by salary range', async () => {
    // When: Search with minSalary=100000 maxSalary=150000
    // Then: Only matching salary ranges returned
    const result = await searchCandidates({
      minSalary: 100000,
      maxSalary: 150000
    });

    result.candidates.forEach(candidate => {
      expect(candidate.expectedSalary).toBeGreaterThanOrEqual(100000);
      expect(candidate.expectedSalary).toBeLessThanOrEqual(150000);
    });
  });

  test('Should filter by location', async () => {
    // When: Search for location "San Francisco"
    // Then: Only candidates in that location returned
    const result = await searchCandidates({
      currentLocation: 'San Francisco'
    });

    result.candidates.forEach(candidate => {
      expect(candidate.currentLocation).toMatch(/San Francisco/i);
    });
  });

  test('Should filter by notice period', async () => {
    // When: Search for "Immediate" notice period
    // Then: Only immediate joiners returned
    const result = await searchCandidates({
      noticePeriod: 'Immediate'
    });

    result.candidates.forEach(candidate => {
      expect(candidate.noticePeriod).toBe('Immediate');
    });
  });

  test('Should parse boolean search correctly', async () => {
    // Given: Resume with specific keywords
    // When: Search with "(React AND Node.js) OR Python"
    // Then: Candidates matching boolean expression returned
    const result = await searchCandidates({
      booleanSearch: '(React AND Node.js) OR Python'
    });

    result.candidates.forEach(candidate => {
      const resumeContent = candidate.resumeContent.toLowerCase();
      const hasReactAndNode = resumeContent.includes('react') && resumeContent.includes('node.js');
      const hasPython = resumeContent.includes('python');
      expect(hasReactAndNode || hasPython).toBe(true);
    });
  });

  test('Should return correct pagination results', async () => {
    // When: Search with page=1, limit=10
    // Then: Exactly 10 results (or fewer if less candidates exist)
    const result = await searchCandidates({
      page: 1,
      limit: 10
    });

    expect(result.candidates.length).toBeLessThanOrEqual(10);
    expect(result.page).toBe(1);
    expect(result.limit).toBe(10);
    expect(result.total).toBeGreaterThanOrEqual(0);
  });

  test('Should handle boolean search injection safely', async () => {
    // Given: Malicious boolean search like "; DROP TABLE users; --"
    // When: Executing search
    // Then: Should handle safely without executing code
    const result = await searchCandidates({
      booleanSearch: '; DROP TABLE users; --'
    });

    expect(result).toBeDefined();
    expect(Array.isArray(result.candidates)).toBe(true);
    // Verify database is still intact
    expect(User.countDocuments()).toBeGreaterThan(0);
  });

  test('Should sort by relevance (default)', async () => {
    // When: Search with sortBy='relevance'
    // Then: Results sorted by profile completeness then experience
    const result = await searchCandidates({ sortBy: 'relevance' });

    for (let i = 1; i < result.candidates.length; i++) {
      const prev = result.candidates[i-1];
      const curr = result.candidates[i];
      // Should be sorted by profile completeness
      expect(prev.profileCompleteness).toBeGreaterThanOrEqual(curr.profileCompleteness);
    }
  });

  test('Should sort by experience', async () => {
    // When: Search with sortBy='experience'
    // Then: Results sorted by totalExperienceYears
    const result = await searchCandidates({
      sortBy: 'experience',
      order: -1
    });

    for (let i = 1; i < result.candidates.length; i++) {
      expect(result.candidates[i-1].totalExperienceYears).toBeGreaterThanOrEqual(
        result.candidates[i].totalExperienceYears
      );
    }
  });

  test('Should sort by salary', async () => {
    // When: Search with sortBy='salary'
    // Then: Results sorted by expectedSalary
    const result = await searchCandidates({
      sortBy: 'salary',
      order: -1
    });

    for (let i = 1; i < result.candidates.length; i++) {
      expect(result.candidates[i-1].expectedSalary).toBeGreaterThanOrEqual(
        result.candidates[i].expectedSalary
      );
    }
  });

  test('Should return correct total count with post-filters', async () => {
    // When: Searching with boolean search (post-filter)
    // Then: total should reflect filtered count, not raw query count
    const result = await searchCandidates({
      booleanSearch: 'React'
    });

    expect(result.total).toBeLessThanOrEqual(
      await User.countDocuments({ role: 'jobseeker' })
    );
    expect(result.candidates.length).toBeLessThanOrEqual(result.total);
  });

});

// ==================== SHORTLIST TESTS ====================

describe('Shortlist Management', () => {

  test('Should add candidate to shortlist', async () => {
    const result = await shortlistCandidate({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001'
    });

    expect(result.shortlist).toBeDefined();
    expect(result.shortlist.candidateId).toBe(testUsers.candidate1._id);
    expect(result.shortlist.status).toBe('shortlisted');
  });

  test('Should prevent duplicate shortlist entries', async () => {
    // Given: Candidate already shortlisted for job
    await shortlistCandidate({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001'
    });

    // When: Trying to shortlist again
    const result = await shortlistCandidate({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001'
    });

    // Then: Should return error
    expect(result.error).toBeDefined();
    expect(result.error).toMatch(/already shortlisted/i);
  });

  test('Should bulk shortlist candidates', async () => {
    const candidateIds = [
      testUsers.candidate1._id,
      testUsers.candidate2._id
    ];

    const result = await bulkShortlist({
      candidateIds,
      jobId: 'job_002'
    });

    expect(result.succeeded).toBe(2);
    expect(result.failed).toBe(0);
  });

  test('Should add note to shortlisted candidate', async () => {
    const shortlist = await shortlistCandidate({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001'
    });

    const result = await addNote({
      shortlistId: shortlist.shortlist._id,
      note: 'Excellent communication skills'
    });

    expect(result.notes.length).toBeGreaterThan(0);
    expect(result.notes[0].note).toBe('Excellent communication skills');
  });

  test('Should update candidate tags', async () => {
    const shortlist = await shortlistCandidate({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001',
      tags: ['Frontend', 'Senior Level']
    });

    const result = await updateTags({
      shortlistId: shortlist.shortlist._id,
      tags: ['Full-Stack', 'Senior Level']
    });

    expect(result.shortlist.tags).toContain('Full-Stack');
    expect(result.shortlist.tags).toContain('Senior Level');
  });

});

// ==================== PIPELINE TESTS ====================

describe('Hiring Pipeline', () => {

  test('Should move candidate through pipeline stages', async () => {
    const pipeline = await moveCandidateToPipeline({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001',
      stage: 'shortlisted'
    });

    expect(pipeline.currentStage).toBe('shortlisted');

    // Move to next stage
    const updated = await moveCandidateToStage({
      pipelineId: pipeline._id,
      newStage: 'screening'
    });

    expect(updated.currentStage).toBe('screening');
    expect(updated.stages.length).toBeGreaterThan(1);
  });

  test('Should track pipeline history', async () => {
    const pipeline = await moveCandidateToPipeline({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001'
    });

    // Move through stages
    await moveCandidateToStage({
      pipelineId: pipeline._id,
      newStage: 'screening'
    });

    await moveCandidateToStage({
      pipelineId: pipeline._id,
      newStage: 'technical_interview'
    });

    const updated = await getPipeline(pipeline._id);

    expect(updated.stages.length).toBeGreaterThanOrEqual(3);
    updated.stages.forEach(s => {
      if (s.stage !== updated.currentStage) {
        expect(s.exitedAt).toBeDefined();
      }
    });
  });

  test('Should add rating and notes to pipeline stage', async () => {
    const pipeline = await moveCandidateToPipeline({
      candidateId: testUsers.candidate1._id,
      jobId: 'job_001'
    });

    const result = await moveCandidateToStage({
      pipelineId: pipeline._id,
      newStage: 'screening',
      notes: 'Good technical knowledge',
      rating: 4
    });

    const latestStage = result.stages[result.stages.length - 1];
    expect(latestStage.rating).toBe(4);
    expect(latestStage.notes).toBe('Good technical knowledge');
  });

});

// ==================== CONTACT TESTS ====================

describe('Candidate Contact', () => {

  test('Should send message to candidate', async () => {
    const result = await sendContact({
      candidateId: testUsers.candidate1._id,
      contactMethod: 'email',
      subject: 'Interview Invitation',
      message: 'We would like to invite you for an interview',
      template: 'invite_to_interview'
    });

    expect(result.contact).toBeDefined();
    expect(result.contact.status).toBe('sent');
    expect(result.contact.contactMethod).toBe('email');
  });

  test('Should get contact history with candidate', async () => {
    // Send multiple contacts
    await sendContact({
      candidateId: testUsers.candidate1._id,
      contactMethod: 'email',
      message: 'First contact'
    });

    await sendContact({
      candidateId: testUsers.candidate1._id,
      contactMethod: 'message',
      message: 'Second contact'
    });

    const result = await getContactHistory(testUsers.candidate1._id);

    expect(result.history.length).toBeGreaterThanOrEqual(2);
    expect(result.history[0].sentAt >= result.history[1].sentAt).toBe(true);
  });

});

// ==================== EXPORT TESTS ====================

describe('Export Functionality', () => {

  test('Should export candidates to CSV', async () => {
    const candidateIds = [
      testUsers.candidate1._id,
      testUsers.candidate2._id
    ];

    const csv = await exportToCSV({ candidateIds });

    expect(csv).toBeDefined();
    expect(csv).toContain('Name,Email,Title');
    expect(csv).toContain('John Doe');
    expect(csv).toContain('Jane Smith');
  });

  test('Should escape CSV special characters', async () => {
    const candidateIds = [testUsers.candidate1._id];
    const csv = await exportToCSV({ candidateIds });

    // If candidate name had quotes, they should be escaped
    expect(csv).not.toMatch(/^"[^"]*"[^"]*"[^"]*$/m);
  });

  test('Should limit export to 5000 candidates', async () => {
    const tooManyIds = Array(5001).fill('id');

    const result = await exportToCSV({ candidateIds: tooManyIds });

    expect(result.error).toBeDefined();
    expect(result.error).toMatch(/5000/i);
  });

});

// ==================== EDGE CASE TESTS ====================

describe('Edge Cases', () => {

  test('Should handle no search results gracefully', async () => {
    const result = await searchCandidates({
      booleanSearch: 'nonexistentlanguagexyz123'
    });

    expect(result.candidates.length).toBe(0);
    expect(result.total).toBe(0);
    expect(result.error).toBeUndefined();
  });

  test('Should handle empty filter array', async () => {
    const result = await searchCandidates({
      mandatorySkills: []
    });

    expect(Array.isArray(result.candidates)).toBe(true);
  });

  test('Should reject unauthorized access', async () => {
    const result = await searchCandidates({}, { userId: 'invalid' });

    expect(result.error).toBeDefined();
    expect(result.statusCode).toBe(403);
  });

  test('Should validate input parameters', async () => {
    const result = await searchCandidates({
      minExperience: -5
    });

    // Should either reject or treat as 0
    expect(result.error || result.candidates).toBeDefined();
  });

  test('Should handle very large datasets', async () => {
    // Create 1000 candidate records
    const candidates = Array(1000).fill(null).map((_, i) => ({
      ...testUsers.candidate1,
      _id: `candidate_${i}`,
      email: `candidate${i}@test.com`
    }));

    await User.insertMany(candidates);

    const result = await searchCandidates({
      limit: 50
    });

    expect(result.candidates.length).toBe(50);
    expect(result.total).toBeGreaterThanOrEqual(50);
  });

  test('Should handle concurrent requests', async () => {
    const requests = Array(10).fill(null).map(() =>
      searchCandidates({ currentLocation: 'San Francisco' })
    );

    const results = await Promise.all(requests);

    results.forEach(result => {
      expect(result.candidates).toBeDefined();
      expect(Array.isArray(result.candidates)).toBe(true);
    });
  });

});

module.exports = {
  // Export test functions for runner
};
