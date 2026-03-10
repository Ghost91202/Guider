import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FiSearch, FiArrowRight, FiBriefcase, FiMapPin, FiUsers } from 'react-icons/fi';
import Navbar from '../components/Navbar';

function CompaniesList() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 12;

  const fetchCompanies = () => {
    const params = { page, limit };
    if (search) params.search = search;
    if (industry) params.industry = industry;

    axios
      .get('http://localhost:5000/api/companies', { params })
      .then((res) => {
        // Handle both array response and object response
        const companiesData = Array.isArray(res.data) ? res.data : (res.data.companies || []);
        const totalCount = Array.isArray(res.data) ? res.data.length : (res.data.total || companiesData.length);

        setCompanies(companiesData);
        setTotal(totalCount);
      })
      .catch((err) => {
        console.error('Failed to fetch companies:', err);
        setCompanies([]);
        setTotal(0);
      });
  };

  useEffect(() => {
    fetchCompanies();
  }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchCompanies();
  };

  const industries = [
    'Technology',
    'Finance',
    'Healthcare',
    'E-commerce',
    'Education',
    'Media',
    'Manufacturing',
    'Retail',
  ];

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */ }
      <Navbar />
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Explore Companies</h1>
          <p className="text-xl text-cyan-100">
            Discover thousands of companies hiring top talent
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <FiSearch className="absolute left-4 top-3 text-slate-400 text-xl" />
                <input
                  type="text"
                  placeholder="Search companies..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
                />
              </div>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
              >
                <option value="">All Industries</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700 font-semibold transition"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {companies.length > 0 ? (
          <>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {companies.map((company) => (
                <div
                  key={company._id}
                  className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-lg hover:border-cyan-200 transition group"
                >
                  {/* Company Logo Placeholder */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:shadow-md transition">
                    <span className="text-3xl">🏢</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-cyan-600 transition">
                    {company.name}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">{company.industry || 'Technology'}</p>

                  <div className="space-y-2 mb-4 text-sm text-slate-600">
                    {company.size && (
                      <div className="flex items-center gap-2">
                        <FiUsers className="text-lg" />
                        <span>{company.size} employees</span>
                      </div>
                    )}
                    {company.location && (
                      <div className="flex items-center gap-2">
                        <FiMapPin className="text-lg" />
                        <span>{company.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <FiBriefcase className="text-lg" />
                      <span>{Math.floor(Math.random() * 50) + 5} open jobs</span>
                    </div>
                  </div>

                  {company.description && (
                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                      {company.description}
                    </p>
                  )}

                  <Link
                    to={`/company/${company._id}`}
                    className="inline-flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-semibold"
                  >
                    View Profile
                    <FiArrowRight />
                  </Link>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                {[...Array(totalPages)].map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`px-4 py-2 rounded-lg font-semibold transition ${
                        pageNum === page
                          ? 'bg-cyan-600 text-white'
                          : 'border border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-lg p-12 text-center border border-slate-200">
            <p className="text-slate-600 text-lg">No companies found.</p>
            <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CompaniesList;
