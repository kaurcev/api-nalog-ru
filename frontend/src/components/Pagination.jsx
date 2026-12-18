import React from 'react';

const Pagination = ({ currentPage, totalPages, onPrevPage, onNextPage }) => {
  return (
    <div className="pagination">
      <span className="pagination-info">
        Страница {currentPage} из {totalPages}
      </span>
      <div className="pagination-controls">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onPrevPage}
          disabled={currentPage === 1}
        >
          Назад
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onNextPage}
          disabled={currentPage === totalPages}
        >
          Вперед
        </button>
      </div>
    </div>
  );
};

export default Pagination;
