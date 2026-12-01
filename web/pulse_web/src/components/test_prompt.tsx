import React, { useState } from 'react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalItems = 100;

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const renderPaginationButtons = () => {
    return Array.from({ length: totalPages }, (_, index) => (
      <button
        key={index}
        onClick={() => handlePageChange(index + 1)}
        className={`px-3 py-2 rounded ${
          currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'
        }`}
      >
        {index + 1}
      </button>
    ));
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Pagination Component</h1>

      {/* Dummy content */}
      <div className="space-y-4">
        {[...Array(itemsPerPage)].map((_, index) => (
          <div
            key={index}
            className="p-4 bg-gray-100 rounded-lg shadow-sm"
          >
            Item {itemsPerPage * (currentPage - 1) + index + 1}
          </div>
        ))}
      </div>

      {/* Pagination controls */}
      <div className="flex justify-center mt-6 space-x-2">
        {renderPaginationButtons()}
      </div>
    </div>
  );
};

export default App;