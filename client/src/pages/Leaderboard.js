import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiAward, FiTrendingUp, FiStar, FiMedal, FiRefreshCw } from 'react-icons/fi';

function Leaderboard() {
  const token = localStorage.getItem('token');
  const [period, setPeriod] = useState('all');
  const [leaderboard, setLeaderboard] = useState([]);
  const [userPosition, setUserPosition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchLeaderboard();
  }, [period, page]);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/learning/leaderboard', {
        params: { type: period, page, limit: 20 }
      });

      setLeaderboard(res.data.leaderboard || []);

      // Find user position if authenticated
      if (token) {
        const userStats = await axios.get('/api/learning/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });

        const userIndex = res.data.leaderboard.findIndex(
          u => u.userId === userStats.data.userId
        );

        if (userIndex >= 0) {
          setUserPosition(res.data.leaderboard[userIndex]);
        } else {
          setUserPosition({
            rank: res.data.total + 1,
            userName: 'You',
            totalPoints: userStats.data.totalPoints || 0,
            weekScore: 0,
            monthScore: 0,
            streakDays: userStats.data.streakDays || 0
          });
        }
      }
    } catch (err) {
      console.error('Error fetching leaderboard:', err);
      setLeaderboard([]);
    } finally {
      setLoading(false);
    }
  };

  const getMedalIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return null;
  };

  const getPointsForPeriod = (entry) => {
    switch (period) {
      case 'weekly':
        return entry.weekScore || entry.totalPoints;
      case 'monthly':
        return entry.monthScore || entry.totalPoints;
      default:
        return entry.totalPoints;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-amber-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <FiAward className="text-yellow-600" />
              Leaderboard
            </h1>
            <p className="text-slate-600">
              Top candidates ranked by interview practice points
            </p>
          </div>
          <button
            onClick={fetchLeaderboard}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md"
          >
            <FiRefreshCw size={18} /> Refresh
          </button>
        </div>

        {/* Period Tabs */}
        <div className="flex gap-3 mb-6">
          {['all', 'weekly', 'monthly'].map((p) => (
            <button
              key={p}
              onClick={() => { setPeriod(p); setPage(1); }}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                period === p
                  ? 'bg-yellow-600 text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {p === 'weekly' ? 'This Week' : p === 'monthly' ? 'This Month' : 'All Time'}
            </button>
          ))}
        </div>

        {/* User Position Card */}
        {userPosition && (
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold">#{userPosition.rank}</div>
                <div>
                  <h3 className="text-xl font-bold">{userPosition.userName}</h3>
                  <p className="text-cyan-100">Your Position</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-4xl font-bold">{getPointsForPeriod(userPosition)}</p>
                <p className="text-cyan-100">Points</p>
              </div>
            </div>
          </div>
        )}

        {/* Leaderboard Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Points</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Streak</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.length > 0 ? (
                  leaderboard.map((entry, idx) => (
                    <tr key={idx} className="border-b hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {getMedalIcon(entry.rank) && <span className="text-2xl">{getMedalIcon(entry.rank)}</span>}
                          <span className="font-bold text-slate-900">#{entry.rank}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-slate-900">{entry.userName}</p>
                          <p className="text-sm text-slate-500">{entry.userEmail}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <FiStar className="text-yellow-500" />
                          <span className="font-bold text-slate-900">{getPointsForPeriod(entry)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                          🔥 {entry.streakDays}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-slate-500">
                      No leaderboard data available yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-4 py-2 bg-white rounded-lg shadow hover:shadow-md disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">Page {page}</span>
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 bg-white rounded-lg shadow hover:shadow-md"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Leaderboard;
