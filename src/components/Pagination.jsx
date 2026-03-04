import React from "react";

const Pagination = ({ page, pages, onPageChange }) => {
  const pageNumbers = Array.from({ length: pages }, (_, i) => i + 1);

  return (
    <div className="d-flex justify-content-center mt-4 gap-2 flex-wrap">
      {pageNumbers.map((num) => (
        <button
          key={num}
          onClick={() => onPageChange(num)}
          className={`btn ${num === page ? "btn-primary" : "btn-outline-primary"}`}
        >
          {num}
        </button>
      ))}
    </div>
  );
};

export default Pagination;