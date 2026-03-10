import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FiChevronDown,
  FiSearch,
  FiFilter,
  FiDownload,
  FiMoreVertical,
  FiArrowRight,
  FiX,
  FiCheckCircle,
  FiXCircle,
  FiClock,
  FiBriefcase
} from 'react-icons/fi';

import CandidatePreviewDrawer from '../components/CandidatePreviewDrawer';

// drag and drop
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

/**
 * Job Applicants Page
 * Displays all applicants for a specific job with filtering, sorting, and bulk actions
 */

function JobApplicantsPage({ jobId, jobTitle, onClose }) {
  const [applicants, setApplicants] = useState([]);
  const [jobInfo, setJobInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedApplicants, setSelectedApplicants] = useState(new Set());
  const [filterStage, setFilterStage] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // table or pipeline
  const [pipelineColumns, setPipelineColumns] = useState({
    applied: [],
    screening: [],
    shortlisted: [],
    interview: [],
    offer: [],
    hired: [],
    rejected: []
  });
  const [previewCandidate, setPreviewCandidate] = useState(null);

  const token = localStorage.getItem('token');

  const stages = ['applied', 'screening', 'shortlisted', 'interview', 'offer', 'hired', 'rejected'];

  useEffect(() => {
    if (viewMode === 'pipeline') {
      fetchPipeline();
    } else {
      fetchApplicants();
    }
  }, [filterStage, page, sortBy, viewMode]);

  // load job static details
  useEffect(() => {
    if (!jobId) return;
    axios.get(`/api/jobs/${jobId}`)
      .then(res => setJobInfo(res.data))
      .catch(err => console.error('Error loading job info', err));
  }, [jobId]);

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        stage: filterStage !== 'all' ? filterStage : '',
        page,
        limit: 20,
        sortBy
      });

      const res = await axios.get(
        `http://localhost:5000/api/ats/recruiter/job/${jobId}/applicants?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setApplicants(res.data.applicants);
    } catch (err) {
      console.error('Error fetching applicants:', err);
    } finally {
      setLoading(false);
    }
  };

  // pipeline helpers
  const fetchPipeline = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/ats/recruiter/job/${jobId}/applicants`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const apps = res.data.applicants || [];
      const grouped = {
        applied: [],
        screening: [],
        shortlisted: [],
        interview: [],
        offer: [],
        hired: [],
        rejected: []
      };
      apps.forEach((a) => {
        const stage = a.pipelineStage || 'applied';
        if (grouped[stage]) grouped[stage].push(a);
      });
      setPipelineColumns(grouped);
    } catch (err) {
      console.error('Error fetching pipeline:', err);
    } finally {
      setLoading(false);
    }
  };

  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId) return;

    const startCol = pipelineColumns[source.droppableId];
    const finishCol = pipelineColumns[destination.droppableId];

    const moved = startCol[source.index];
    const newStart = Array.from(startCol);
    newStart.splice(source.index, 1);
    const newFinish = Array.from(finishCol);
    newFinish.splice(destination.index, 0, moved);

    const newColumns = {
      ...pipelineColumns,
      [source.droppableId]: newStart,
      [destination.droppableId]: newFinish
    };
    setPipelineColumns(newColumns);

    // sync to server
    try {
      await axios.patch(
        `http://localhost:5000/api/ats/recruiter/application/${draggableId}/stage`,
        { pipelineStage: destination.droppableId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error('Error updating stage:', err);
      // revert if failure
      fetchPipeline();
    }
  };

  // preview drawer helpers
  const openPreview = (application) => {
    setPreviewCandidate(application);
  };
  const closePreview = () => setPreviewCandidate(null);

  const moveApplication = async (appId, stage) => {
    try {
      await axios.patch(
        `/api/ats/recruiter/application/${appId}/stage`,
        { pipelineStage: stage },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // refresh both views
      fetchPipeline();
      fetchApplicants();
    } catch (err) {
      console.error('Error moving application:', err);
    }
  };

  const exportCSV = () => {
    const rows = applicants.map(a => [
      a.jobSeekerId?.name || '',
      a.jobSeekerId?.email || '',
      a.jobId?.title || '',
      a.pipelineStage,
      new Date(a.createdAt).toLocaleDateString()
    ]);
    const header = ['Name','Email','Job','Stage','Applied'];
    const csvContent = [header, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `applicants_${jobTitle.replace(/\s+/g,'_')}.csv`);
    link.click();
  };


  const toggleApplicant = (id) => {
    const newSelected = new Set(selectedApplicants);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedApplicants(newSelected);
  };

  const toggleAllApplicants = () => {
    if (selectedApplicants.size === applicants.length) {
      setSelectedApplicants(new Set());
    } else {
      setSelectedApplicants(new Set(applicants.map(a => a._id)));
    }
  };

  const handleBulkMoveStage = async (stage) => {
    if (selectedApplicants.size === 0) return;

    try {
      const promises = Array.from(selectedApplicants).map(appId =>
        axios.patch(
          `http://localhost:5000/api/ats/recruiter/application/${appId}/stage`,
          { pipelineStage: stage },
          { headers: { Authorization: `Bearer ${token}` } }
        )
      );

      await Promise.all(promises);
      setSelectedApplicants(new Set());
      fetchApplicants();
    } catch (err) {
      console.error('Error moving applicants:', err);
    }
  };

  const filteredApplicants = applicants.filter(app =>
    app.jobSeekerId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.jobSeekerId?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">{jobTitle}</h1>
            <p className="mt-1 text-cyan-100">
              {applicants.length} applicants • {applicants.filter(a => a.pipelineStage === 'shortlisted').length} shortlisted
            </p>
            {jobInfo && (
              <p className="mt-1 text-sm">
                Status: <span className="font-semibold capitalize">{jobInfo.status}</span>
              </p>
            )}
            {jobInfo && jobInfo.description && (
              <p className="mt-2 text-slate-100 text-sm line-clamp-3">{jobInfo.description}</p>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${viewMode === 'table' ? 'bg-white text-cyan-600' : 'text-white hover:bg-cyan-500'}`}
            >
              Table
            </button>
            <button
              onClick={() => setViewMode('pipeline')}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${viewMode === 'pipeline' ? 'bg-white text-cyan-600' : 'text-white hover:bg-cyan-500'}`}
            >
              Pipeline
            </button>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-2 hover:bg-cyan-500 rounded-lg">
              <FiX size={24} />
            </button>
          )}
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-slate-50 border-b border-slate-200 p-4">
        <div className="flex flex-col space-y-4">
          {/* Search and Controls */}
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-100 font-medium"
            >
              <FiFilter size={18} />
              <span>Filters</span>
            </button>

            {selectedApplicants.size > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-slate-700">
                  {selectedApplicants.size} selected
                </span>
                <button
                  onClick={() => setSelectedApplicants(new Set())}
                  className="px-3 py-2 text-sm text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg"
                >
                  Clear
                </button>
              </div>
            )}
            <button
              onClick={exportCSV}
              className="ml-auto px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 text-sm"
            >
              Export CSV
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Pipeline Stage</label>
                <select
                  value={filterStage}
                  onChange={(e) => {
                    setFilterStage(e.target.value);
                    setPage(1);
                  }}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="all">All Stages</option>
                  {stages.map(stage => (
                    <option key={stage} value={stage}>
                      {stage.charAt(0).toUpperCase() + stage.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="highest-match">Highest Match</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Rating</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500">
                  <option>All Ratings</option>
                  <option>5 Stars</option>
                  <option>4+ Stars</option>
                  <option>3+ Stars</option>
                </select>
              </div>
            </div>
          )}

          {/* Bulk Actions */}
          {selectedApplicants.size > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
              <span className="text-sm font-medium text-slate-700 py-2">Move to:</span>
              {stages.map(stage => (
                <button
                  key={stage}
                  onClick={() => handleBulkMoveStage(stage)}
                  className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {stage.charAt(0).toUpperCase() + stage.slice(1)}
                </button>
              ))}
              <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
                Send Message
              </button>
              <button className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
                Schedule Interviews
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Applicants Table or Pipeline */}
      <div className="flex-1 overflow-auto">
        {viewMode === 'pipeline' ? (
          <PipelineBoard columns={pipelineColumns} onDragEnd={onDragEnd} onCardClick={openPreview} />
        ) : loading ? (
          <LoadingState />
        ) : applicants.length === 0 ? (
          <EmptyState />
        ) : (
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedApplicants.size === applicants.length && applicants.length > 0}
                    onChange={toggleAllApplicants}
                    className="w-4 h-4 rounded border-slate-300 cursor-pointer"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Candidate</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Experience</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Stage</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Match</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Applied</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredApplicants.map(app => (
                <ApplicantRow
                  key={app._id}
                  applicant={app}
                  isSelected={selectedApplicants.has(app._id)}
                  onToggle={() => toggleApplicant(app._id)}
                  onView={openPreview}
                />
              ))}
            </tbody>
          </table>
        )}
      </div>

      {previewCandidate && (
        <CandidatePreviewDrawer
          application={previewCandidate}
          onClose={closePreview}
          onStageChange={moveApplication}
        />
      )}

      {/* Pagination */}
      {!loading && applicants.length > 0 && (
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            Showing {(page - 1) * 20 + 1} to {Math.min(page * 20, applicants.length)} of {applicants.length}
          </p>
          <div className="flex space-x-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage(page + 1)}
              disabled={applicants.length < 20}
              className="px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * =============================================
 * APPLICANT ROW COMPONENT
 * =============================================
 */

function ApplicantRow({ applicant, isSelected, onToggle, onView }) {
  const [showActions, setShowActions] = useState(false);

  const stageColors = {
    applied: 'bg-slate-100 text-slate-800',
    screening: 'bg-cyan-100 text-cyan-800',
    shortlisted: 'bg-green-100 text-green-800',
    interview: 'bg-purple-100 text-purple-800',
    offer: 'bg-orange-100 text-orange-800',
    hired: 'bg-emerald-100 text-emerald-800',
    rejected: 'bg-red-100 text-red-800'
  };

  const getMatchColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStageIcon = (stage) => {
    switch (stage) {
      case 'hired':
        return <FiCheckCircle className="text-green-600" size={16} />;
      case 'rejected':
        return <FiXCircle className="text-red-600" size={16} />;
      default:
        return <FiClock className="text-cyan-600" size={16} />;
    }
  };

  return (
    <tr
      className={`hover:bg-cyan-50 transition-colors ${isSelected ? 'bg-cyan-50' : ''}`}
      onClick={() => onView && onView(applicant)}
    >
      <td className="px-6 py-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggle}
          className="w-4 h-4 rounded border-slate-300 cursor-pointer"
        />
      </td>
      <td className="px-6 py-4">
        <div>
          <p className="font-semibold text-slate-900">{applicant.jobSeekerId?.name || 'Unknown'}</p>
          <p className="text-sm text-slate-600">{applicant.jobSeekerId?.email}</p>
          {applicant.jobSeekerId?.title && (
            <p className="text-xs text-slate-600 mt-1">{applicant.jobSeekerId.title}</p>
          )}
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-slate-900">{applicant.jobSeekerId?.totalExperienceYears || 0} years</p>
        {applicant.jobSeekerId?.location && (
          <p className="text-xs text-slate-600">{applicant.jobSeekerId.location}</p>
        )}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center space-x-2">
          {getStageIcon(applicant.pipelineStage)}
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${stageColors[applicant.pipelineStage]}`}>
            {applicant.pipelineStage.charAt(0).toUpperCase() + applicant.pipelineStage.slice(1)}
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center space-x-2">
          <div className="w-12 h-1 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${applicant.matchPercentage >= 80 ? 'bg-green-500' : applicant.matchPercentage >= 60 ? 'bg-yellow-500' : 'bg-red-500'}`}
              style={{ width: `${applicant.matchPercentage || 0}%` }}
            />
          </div>
          <span className={`text-sm font-semibold ${getMatchColor(applicant.matchPercentage || 0)}`}>
            {applicant.matchPercentage || 0}%
          </span>
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-slate-600">{new Date(applicant.createdAt).toLocaleDateString()}</p>
        <p className="text-xs text-slate-500">{getRelativeTime(applicant.createdAt)}</p>
      </td>
      <td className="px-6 py-4 relative">
        <button
          onClick={() => setShowActions(!showActions)}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <FiMoreVertical size={18} className="text-slate-600" />
        </button>

        {showActions && (
          <ApplicantActionMenu applicantId={applicant._id} onClose={() => setShowActions(false)} />
        )}
      </td>
    </tr>
  );
}

/**
 * =============================================
 * ACTION MENU
 * =============================================
 */

function ApplicantActionMenu({ applicantId, onClose }) {
  return (
    <div className="absolute right-0 mt-0 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-10">
      <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 border-b border-slate-100">
        View Profile
      </button>
      <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 border-b border-slate-100">
        Download Resume
      </button>
      <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 border-b border-slate-100">
        Schedule Interview
      </button>
      <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-sm text-slate-700 border-b border-slate-100">
        Send Message
      </button>
      <button className="w-full text-left px-4 py-2 hover:bg-red-50 text-sm text-red-600">
        Reject Candidate
      </button>
    </div>
  );
}

/**
 * =============================================
 * UTILITY COMPONENTS
 * =============================================
 */

function LoadingState() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600" />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-64">
      <FiUsers size={48} className="text-slate-400 mb-4" />
      <h3 className="text-lg font-medium text-slate-900">No applicants found</h3>
      <p className="text-slate-600 mt-1">Adjust your filters and try again</p>
    </div>
  );
}

function getRelativeTime(date) {
  const now = new Date();
  const seconds = Math.floor((now - new Date(date)) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

/**
 * Pipeline board component for drag-and-drop stages
 */
function PipelineBoard({ columns, onDragEnd, onCardClick }) {
  const stageOrder = ['applied','screening','shortlisted','interview','offer','hired','rejected'];
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex overflow-x-auto space-x-4 p-4">
        {stageOrder.map((stage) => (
          <Droppable droppableId={stage} key={stage}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="bg-slate-50 rounded-lg p-2 w-64 min-h-[200px] flex flex-col"
              >
                <h3 className="text-sm font-semibold text-slate-700 mb-2">
                  {stage.charAt(0).toUpperCase() + stage.slice(1)} ({columns[stage]?.length || 0})
                </h3>
                {columns[stage]?.map((app, index) => (
                  <Draggable draggableId={String(app._id)} index={index} key={String(app._id)}>
                    {(provided2) => (
                      <div
                        ref={provided2.innerRef}
                        {...provided2.draggableProps}
                        {...provided2.dragHandleProps}
                        className="bg-white rounded-lg p-3 mb-2 shadow cursor-pointer"
                        onClick={() => onCardClick && onCardClick(app)}>
                        <p className="font-medium text-slate-900">{app.jobSeekerId?.name}</p>
                        <p className="text-xs text-slate-600">{app.jobSeekerId?.title}</p>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}

export default JobApplicantsPage;
