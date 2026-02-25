import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FaSearch } from 'react-icons/fa';
import { useQuery } from '@tanstack/react-query';
import { getSearchResults } from '../Services/productApi';
import Loader from '../Ui/Loader';

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchSuggestOpen, setIsSearchSuggestOpen] = useState(false);

  const navigate = useNavigate();
  const searchRef = useRef(null);

  /* Submit search */
  function handleSubmit(e) {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  }

  const { data: searchResults, isLoading } = useQuery({
    queryKey: ['search-results', searchQuery],
    queryFn: () => getSearchResults(searchQuery),
    enabled: !!searchQuery.trim(),
  });

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchSuggestOpen(false);
      }
    }

    if (isSearchSuggestOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchSuggestOpen]);

  

  return (
    <div ref={searchRef} className="relative">
      <form className="flex items-center" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for Products..."
          className="w-40 rounded-l-lg border px-2 py-2 text-sm placeholder:text-xs focus:outline-0 md:w-md md:px-3.5"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setIsSearchSuggestOpen(true);
          }}
        />
        <button
          type="submit"
          className="rounded-r-lg bg-black px-3.5 py-2.5 text-lg text-white"
        >
          <FaSearch />
        </button>
      </form>

      {isSearchSuggestOpen && (
        <div className="custom-scrollbar absolute top-full z-50 mt-1 w-full max-h-80 overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg">
          {isLoading ? (
            <div className="flex justify-center py-6">
              <Loader />
            </div>
          ) : searchResults?.products?.length === 0 ? (
            <p className="px-4 py-3 text-sm text-gray-500">
              No results for “{searchQuery}”
            </p>
          ) : (
            searchResults?.products?.map((item) => (
              <li
                key={item.id}
                className="border-b border-gray-100 last:border-none"
              >
                <Link
                  to={`/products/${item.id}`}
                  onClick={() => {
                    setIsSearchSuggestOpen(false);
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100"
                >
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="h-10 w-10 shrink-0 rounded object-contain bg-gray-50"
                  />
                  <span className="truncate text-sm font-medium">
                    {item.title}
                  </span>
                </Link>
              </li>
            ))
          )}
        </div>
      )}
    </div>
  );
}
