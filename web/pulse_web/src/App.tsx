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
        className={`px-4 py-2 rounded-lg ${
          currentPage === index + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'
        } transition-colors duration-300 hover:bg-blue-600 hover:text-white`}
      >
        {index + 1}
      </button>
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Pagination Component</h1>

      {/* Dummy Data */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl">
        {[...Array(itemsPerPage)].map((_, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden transform transition-all duration-300 hover:scale-105"
          >
            <img
              src={`https://picsum.photos/400/300?random=${index}`}
              alt="Placeholder"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Item {index + 1}</h2>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="mt-8 flex space-x-2 justify-center">
        {renderPaginationButtons()}
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-600">
        &copy; 2023 Your Company. All rights reserved.
      </footer>
    </div>
  );
};

export default App;