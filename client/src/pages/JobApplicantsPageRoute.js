import React from 'react';
import { useParams } from 'react-router-dom';
import JobApplicantsPage from './JobApplicantsPage';

/**
 * Wrapper component for JobApplicantsPage when used as a route
 * Extracts jobId from URL parameters and passes to JobApplicantsPage
 */
export default function JobApplicantsPageRoute() {
  const { jobId } = useParams();
  const [jobTitle, setJobTitle] = React.useState('Job');

  // Fetch job title if needed
  React.useEffect(() => {
    if (jobId) {
      // The JobApplicantsPage will fetch this info via API
      // We can set a default here
      setJobTitle('Job');
    }
  }, [jobId]);

  return <JobApplicantsPage jobId={jobId} jobTitle={jobTitle} onClose={() => {}} />;
}
