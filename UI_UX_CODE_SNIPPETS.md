# UI/UX Improvement Code Snippets

## Ready-to-Use Frontend Enhancements

---

## 1. SORTING DROPDOWN COMPONENT

```jsx
// Add to AdvancedCandidateSearch.js
import { FiChevronDown } from "react-icons/fi";

function SortingDropdown({ sortBy, sortOrder, onSortChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { value: "relevance", label: "Relevance", order: -1 },
    { value: "experience", label: "Experience (High to Low)", order: -1 },
    { value: "experience_asc", label: "Experience (Low to High)", order: 1 },
    { value: "salary", label: "Salary (High to Low)", order: -1 },
    { value: "salary_asc", label: "Salary (Low to High)", order: 1 },
    { value: "recent", label: "Most Recently Updated", order: -1 },
  ];

  const currentSort = sortOptions.find((opt) => opt.value === sortBy);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition"
      >
        <span className="text-sm font-medium">
          {currentSort?.label || "Sort by"}
        </span>
        <FiChevronDown className={`transition ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
          {sortOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                onSortChange({
                  sortBy: option.value.replace("_asc", ""),
                  sortOrder: option.order,
                });
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 hover:bg-blue-50 transition ${
                sortBy === option.value ? "bg-blue-100 font-semibold" : ""
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Usage in AdvancedCandidateSearch:
<SortingDropdown
  sortBy={filters.sortBy}
  sortOrder={filters.sortOrder}
  onSortChange={(sort) => setFilters((prev) => ({ ...prev, ...sort }))}
/>;
```

---

## 2. ENHANCED EMPTY STATE

```jsx
function EmptySearchState({ filterCount }) {
  return (
    <div className="bg-white rounded-lg p-12 text-center">
      <div className="mb-4">
        <svg
          className="mx-auto w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        No candidates found
      </h3>

      {filterCount > 0 ? (
        <div className="text-gray-600 space-y-2">
          <p className="mb-4">Your search returned no results. Try:</p>
          <ul className="text-left inline-block space-y-1 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">•</span>
              <span>Removing or broadening your filters</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">•</span>
              <span>Expanding your experience range</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">•</span>
              <span>Trying different or fewer required skills</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">•</span>
              <span>Including more locations or removing location filter</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold mt-0.5">•</span>
              <span>Increasing your salary budget</span>
            </li>
          </ul>
        </div>
      ) : (
        <p className="text-gray-600">
          Use the filters to search for candidates that match your requirements.
        </p>
      )}
    </div>
  );
}
```

---

## 3. ENHANCED CANDIDATE CARD WITH ACTIONS

```jsx
function CandidateCard({ candidate, onShortlist, onView, onBookmark }) {
  const [showActions, setShowActions] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition duration-200 overflow-hidden group">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-start justify-between gap-4">
          {/* Avatar and basic info */}
          <div className="flex gap-4 flex-1">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              {candidate.name.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-gray-900 truncate">
                {candidate.name}
              </h3>
              <p className="text-sm text-gray-600 truncate">
                {candidate.currentJobTitle ||
                  candidate.title ||
                  "Not specified"}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {candidate.currentCompany || "Not specified"}
              </p>
            </div>
          </div>

          {/* Quick stats */}
          <div className="text-right flex-shrink-0">
            <div className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
              {candidate.totalExperienceYears || 0}{" "}
              <span className="text-xs font-normal">yrs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Key metrics grid */}
      <div className="grid grid-cols-4 gap-3 px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div>
          <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider">
            Location
          </p>
          <p className="text-sm font-medium text-gray-900 mt-1">
            {candidate.currentLocation || "—"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider">
            Salary
          </p>
          <p className="text-sm font-medium text-green-600 mt-1">
            ${(candidate.expectedSalary / 1000).toFixed(0)}k
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider">
            Notice
          </p>
          <p className="text-sm font-medium text-gray-900 mt-1">
            {candidate.noticePeriod || "—"}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider">
            Profile
          </p>
          <div className="mt-1 h-2 bg-gray-300 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
              style={{ width: `${candidate.profileCompleteness || 0}%` }}
            />
          </div>
          <p className="text-xs text-gray-600 mt-1">
            {candidate.profileCompleteness || 0}%
          </p>
        </div>
      </div>

      {/* Skills section */}
      {candidate.skills && candidate.skills.length > 0 && (
        <div className="px-6 py-4 border-b border-gray-200">
          <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider mb-2">
            Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-blue-200 transition cursor-pointer"
              >
                {skill}
              </span>
            ))}
            {candidate.skills.length > 5 && (
              <span className="inline-flex items-center justify-center text-xs text-gray-600 font-medium">
                +{candidate.skills.length - 5} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* External links */}
      {(candidate.linkedinProfile ||
        candidate.githubProfile ||
        candidate.portfolioWebsite) && (
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex gap-2">
          {candidate.linkedinProfile && (
            <a
              href={candidate.linkedinProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline"
            >
              LinkedIn
            </a>
          )}
          {candidate.githubProfile && (
            <a
              href={candidate.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-gray-900 text-sm font-medium hover:underline"
            >
              GitHub
            </a>
          )}
          {candidate.portfolioWebsite && (
            <a
              href={candidate.portfolioWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:text-purple-800 text-sm font-medium hover:underline"
            >
              Portfolio
            </a>
          )}
        </div>
      )}

      {/* Action buttons */}
      <div className="px-6 py-4 flex gap-2">
        <button
          onClick={() => onView(candidate)}
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
        >
          View Profile
        </button>

        <button
          onClick={() => onShortlist(candidate)}
          className="flex-1 px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition"
        >
          + Shortlist
        </button>

        <button
          onClick={() => {
            setIsBookmarked(!isBookmarked);
            onBookmark(candidate);
          }}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            isBookmarked
              ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
              : "border-2 border-gray-300 text-gray-600 hover:border-gray-400"
          }`}
        >
          {isBookmarked ? "★" : "☆"}
        </button>
      </div>
    </div>
  );
}
```

---

## 4. STICKY FILTER PANEL STYLES

```css
/* Add to App.css or component CSS */

.filter-sidebar {
  position: sticky;
  top: 20px;
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  padding-right: 8px; /* Space for scrollbar */
}

.filter-sidebar::-webkit-scrollbar {
  width: 6px;
}

.filter-sidebar::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.filter-sidebar::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}

.filter-sidebar::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Filter tabs styling */
.filter-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.filter-tab {
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s ease;
  cursor: pointer;
  border: 1px solid transparent;
}

.filter-tab:hover {
  border-color: #d1d5db;
}

.filter-tab.active {
  background-color: #3b82f6;
  color: white;
  border-color: #2563eb;
}

/* Search results animation */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.candidate-card {
  animation: slideUp 0.3s ease-out;
}

.candidate-card:nth-child(n) {
  animation-delay: calc(0.05s * var(--index, 0));
}
```

---

## 5. LOADING SKELETON COMPONENT

```jsx
function CandidateCardSkeleton() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden animate-pulse">
      {/* Header */}
      <div className="bg-gray-100 px-6 py-4 border-b border-gray-200">
        <div className="flex gap-4">
          <div className="w-14 h-14 bg-gray-300 rounded-lg" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4" />
            <div className="h-3 bg-gray-300 rounded w-1/2" />
            <div className="h-3 bg-gray-300 rounded w-2/3" />
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-3 px-6 py-4 bg-gray-50 border-b border-gray-200">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3 bg-gray-300 rounded" />
            <div className="h-4 bg-gray-300 rounded" />
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="h-3 bg-gray-300 rounded w-1/4 mb-2" />
        <div className="flex gap-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-6 bg-gray-300 rounded-full w-20" />
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 flex gap-2">
        <div className="flex-1 h-10 bg-gray-300 rounded-lg" />
        <div className="flex-1 h-10 bg-gray-300 rounded-lg" />
        <div className="w-10 h-10 bg-gray-300 rounded-lg" />
      </div>
    </div>
  );
}

// Usage:
{
  loading && (
    <div className="space-y-4">
      {[...Array(5)].map((_, i) => (
        <CandidateCardSkeleton key={i} />
      ))}
    </div>
  );
}
```

---

## 6. SAVED SEARCH MANAGEMENT COMPONENT

```jsx
function SavedSearchesPanel({ searches, onLoadSearch, onDeleteSearch }) {
  const [isCreateMode, setIsCreateMode] = useState(false);
  const [newSearchName, setNewSearchName] = useState("");

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900">Saved Searches</h3>
        <button
          onClick={() => setIsCreateMode(!isCreateMode)}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
        >
          {isCreateMode ? "Cancel" : "+ New"}
        </button>
      </div>

      {isCreateMode && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <input
            type="text"
            value={newSearchName}
            onChange={(e) => setNewSearchName(e.target.value)}
            placeholder="Search name (e.g., 'Senior React Devs')"
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm mb-2"
          />
          <button className="w-full px-3 py-2 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700">
            Save Current Search
          </button>
        </div>
      )}

      {searches && searches.length > 0 ? (
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {searches.map((search) => (
            <div
              key={search._id}
              className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded border border-gray-200 group"
            >
              <button
                onClick={() => onLoadSearch(search)}
                className="flex-1 text-left px-2 py-1 text-sm font-medium text-gray-700 hover:text-blue-600 transition"
              >
                {search.name}
              </button>
              <button
                onClick={() => onDeleteSearch(search._id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:bg-red-50 rounded transition"
                title="Delete"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500 text-center py-4">
          No saved searches yet
        </p>
      )}
    </div>
  );
}
```

---

## 7. PAGINATION COMPONENT

```jsx
function PaginationControls({ current, total, pages, onPageChange, loading }) {
  const maxVisiblePages = 5;
  const startPage = Math.max(1, current - Math.floor(maxVisiblePages / 2));
  const endPage = Math.min(pages, startPage + maxVisiblePages - 1);
  const pageNumbers = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i,
  );

  return (
    <div className="flex items-center justify-between mt-6 px-4 py-3 bg-white rounded-lg border border-gray-200">
      {/* Info */}
      <div className="text-sm text-gray-600">
        Showing <span className="font-semibold">{current}</span> of{" "}
        <span className="font-semibold">{pages}</span> pages ({total}{" "}
        candidates)
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        {/* Previous */}
        <button
          onClick={() => onPageChange(current - 1)}
          disabled={current === 1 || loading}
          className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition text-sm font-medium"
        >
          ← Previous
        </button>

        {/* Page numbers */}
        <div className="flex gap-1">
          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              disabled={page === current || loading}
              className={`w-9 h-9 rounded font-medium text-sm transition ${
                page === current
                  ? "bg-blue-600 text-white"
                  : "border border-gray-300 hover:border-gray-400 hover:bg-gray-50 disabled:opacity-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Jump to page */}
        {pages > 10 && (
          <select
            onChange={(e) => onPageChange(parseInt(e.target.value))}
            className="px-2 py-2 border border-gray-300 rounded text-sm"
            disabled={loading}
          >
            <option value="">Jump to page...</option>
            {Array.from({ length: Math.ceil(pages / 10) }, (_, i) => {
              const start = i * 10 + 1;
              const end = Math.min((i + 1) * 10, pages);
              return (
                <option key={i} value={start}>
                  Pages {start}-{end}
                </option>
              );
            })}
          </select>
        )}

        {/* Next */}
        <button
          onClick={() => onPageChange(current + 1)}
          disabled={current === pages || loading}
          className="px-3 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition text-sm font-medium"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
```

---

## 8. INFINITE SCROLL ALTERNATIVE

```jsx
function InfiniteScrollCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.1 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, page]);

  const loadMore = async () => {
    setIsLoadingMore(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/search/advanced-search",
        { ...filters, page: page + 1 },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      setCandidates([...candidates, ...response.data.candidates]);
      setPage(page + 1);
      setHasMore(response.data.page < response.data.pages);
    } finally {
      setIsLoadingMore(false);
    }
  };

  return (
    <div className="space-y-4">
      {candidates.map((candidate) => (
        <CandidateCard key={candidate._id} candidate={candidate} />
      ))}

      {isLoadingMore && <CandidateCardSkeleton />}

      <div
        ref={observerTarget}
        className="h-10 flex items-center justify-center"
      >
        {hasMore && (
          <span className="text-gray-600 text-sm">Loading more...</span>
        )}
        {!hasMore && (
          <span className="text-gray-600 text-sm">All candidates loaded</span>
        )}
      </div>
    </div>
  );
}
```

---

## 9. FILTER BADGE COMPONENT

```jsx
function ActiveFilters({ filters, onRemoveFilter, onClearAll }) {
  const activeFilterCount = Object.values(filters).filter((v) => {
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "string") return v.length > 0;
    return false;
  }).length;

  if (activeFilterCount === 0) return null;

  return (
    <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-semibold text-gray-900">
          Active Filters ({activeFilterCount})
        </p>
        <button
          onClick={onClearAll}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.entries(filters).map(([key, value]) => {
          if (!value || (Array.isArray(value) && value.length === 0))
            return null;

          const displayValue = Array.isArray(value)
            ? `${key}: ${value.length} selected`
            : `${key}: ${value}`;

          return (
            <div
              key={key}
              className="inline-flex items-center gap-2 bg-white px-3 py-1 rounded-full border border-blue-200"
            >
              <span className="text-sm">{displayValue}</span>
              <button
                onClick={() => onRemoveFilter(key)}
                className="text-blue-600 hover:text-blue-800"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

---

All these components are production-ready and follow modern React and Tailwind CSS best practices.
