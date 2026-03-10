#!/usr/bin/env node

/**
 * ATS System Development Helper
 * Quick API testing and debugging for ATS endpoints
 * Usage: node ats-helper.js [command] [args]
 */

const axios = require('axios');

const API = 'http://localhost:5000/api';

// Mock tokens for testing
const recruiterId = '65a1b2c3d4e5f6g7h8i9j0k1';
const candidateId = '65a1b2c3d4e5f6g7h8i9j0k2';
const recruiterToken = `Bearer ${recruiterId}`;

const api = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Test commands
const commands = {
  async getDashboard() {
    console.log('\n📊 Fetching Dashboard Overview...\n');
    try {
      const res = await api.get('/ats/dashboard/overview', {
        headers: { 'Authorization': recruiterToken }
      });
      console.log('Dashboard Metrics:', JSON.stringify(res.data, null, 2));
      console.log('\n✅ Dashboard loaded successfully');
    } catch (err) {
      console.error('❌ Error:', err.response?.data || err.message);
    }
  },

  async getJobs() {
    console.log('\n📋 Fetching Jobs...\n');
    try {
      const res = await api.get('/ats/recruiter/jobs?page=1&limit=10', {
        headers: { 'Authorization': recruiterToken }
      });
      console.log(`Found ${res.data.total} jobs`);
      if (res.data.jobs.length > 0) {
        console.log('First job:', {
          id: res.data.jobs[0]._id,
          title: res.data.jobs[0].title,
          status: res.data.jobs[0].status,
          applicants: res.data.jobs[0].stats?.totalApplications || 0
        });
      }
      console.log('\n✅ Jobs loaded');
    } catch (err) {
      console.error('❌ Error:', err.response?.data || err.message);
    }
  },

  async getApplicants(jobId) {
    console.log(`\n👥 Fetching Applicants for Job ${jobId}...\n`);
    if (!jobId) {
      console.log('❌ Job ID required: ats-helper getApplicants [jobId]');
      return;
    }
    try {
      const res = await api.get(`/ats/recruiter/job/${jobId}/applicants?limit=20`, {
        headers: { 'Authorization': recruiterToken }
      });
      console.log(`Found ${res.data.applicants?.length || 0} applicants`);
      if (res.data.applicants?.length > 0) {
        res.data.applicants.forEach((app, idx) => {
          console.log(`${idx + 1}. ${app.jobSeekerId?.name} - ${app.pipelineStage}`);
        });
      }
      console.log('\n✅ Applicants loaded');
    } catch (err) {
      console.error('❌ Error:', err.response?.data || err.message);
    }
  },

  async getInterviews() {
    console.log('\n🎥 Fetching Interviews...\n');
    try {
      const res = await api.get('/ats/recruiter/interviews?status=scheduled&limit=20', {
        headers: { 'Authorization': recruiterToken }
      });
      console.log(`Found ${res.data.interviews?.length || 0} interviews`);
      if (res.data.interviews?.length > 0) {
        res.data.interviews.slice(0, 3).forEach((int, idx) => {
          console.log(`${idx + 1}. ${int.title} - ${int.status} - ${new Date(int.scheduledDate).toLocaleDateString()}`);
        });
      }
      console.log('\n✅ Interviews loaded');
    } catch (err) {
      console.error('❌ Error:', err.response?.data || err.message);
    }
  },

  async testWorkflow() {
    console.log('\n🔄 Testing Complete ATS Workflow...\n');
    try {
      // 1. Get dashboard
      console.log('Step 1: Dashboard metrics');
      const dashboard = await api.get('/ats/dashboard/overview', {
        headers: { 'Authorization': recruiterToken }
      });
      console.log(`  • Total Jobs: ${dashboard.data.metrics.jobs.total}`);
      console.log(`  • Total Applicants: ${dashboard.data.metrics.applicants.total}`);

      // 2. Get jobs
      console.log('\nStep 2: Job list');
      const jobs = await api.get('/ats/recruiter/jobs', {
        headers: { 'Authorization': recruiterToken }
      });
      console.log(`  • Found ${jobs.data.jobs.length} jobs`);

      if (jobs.data.jobs.length > 0) {
        const jobId = jobs.data.jobs[0]._id;

        // 3. Get applicants
        console.log('\nStep 3: Job applicants');
        const apps = await api.get(`/ats/recruiter/job/${jobId}/applicants?limit=5`, {
          headers: { 'Authorization': recruiterToken }
        });
        console.log(`  • Found ${apps.data.applicants?.length || 0} applicants`);

        // 4. Get interviews
        console.log('\nStep 4: Scheduled interviews');
        const interviews = await api.get('/ats/recruiter/interviews?limit=5', {
          headers: { 'Authorization': recruiterToken }
        });
        console.log(`  • Found ${interviews.data.interviews?.length || 0} interviews`);
      }

      console.log('\n✅ Complete workflow test successful!');
    } catch (err) {
      console.error('❌ Error:', err.response?.data || err.message);
    }
  },

  async help() {
    console.log(`
╔════════════════════════════════════════════════╗
║       ATS Development Helper Commands          ║
╚════════════════════════════════════════════════╝

Usage: node ats-helper.js [command] [args]

Commands:
  dashboard              Get dashboard metrics
  jobs                   List all recruiter jobs
  applicants [jobId]     Get applicants for a job
  interviews             Get scheduled interviews
  workflow               Run complete workflow test
  help                   Show this help message

Examples:
  node ats-helper.js dashboard
  node ats-helper.js jobs
  node ats-helper.js applicants 65a1b2c3d4e5f6g7h
  node ats-helper.js workflow

Environment:
  API: ${API}
  Recruiter Token: Uses mock token for testing
    `);
  }
};

// Run command
const command = process.argv[2] || 'help';
const args = process.argv.slice(3);

if (commands[command]) {
  commands[command](...args).catch(err => {
    console.error('Fatal error:', err.message);
    process.exit(1);
  });
} else {
  console.error(`❌ Unknown command: ${command}`);
  commands.help();
  process.exit(1);
}
