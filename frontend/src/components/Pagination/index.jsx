import React from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import './index.css'

const Pagination = ({ activePage, totalPages, onPageChange }) => {
  const onClickPrevious = () => {
    if (activePage > 1) {
      onPageChange(activePage - 1)
    }
  }

  const onClickNext = () => {
    if (activePage < totalPages) {
      onPageChange(activePage + 1)
    }
  }

  return (
    <div className="pagination-container">
      <button
        type="button"
        testid="pagination-left-button"
        data-testid="pagination-left-button"
        className="pagination-btn"
        onClick={onClickPrevious}
        disabled={activePage <= 1}
        aria-label="Previous Page"
      >
        <FiChevronLeft className="pagination-icon" />
      </button>

      <div className="pagination-page-indicator">
        <span
          testid="active-page-number"
          data-testid="active-page-number"
          className="active-page-number"
        >
          {activePage}
        </span>{' '}
        <span className="of-total-text">of {totalPages}</span>
      </div>

      <button
        type="button"
        testid="pagination-right-button"
        data-testid="pagination-right-button"
        className="pagination-btn"
        onClick={onClickNext}
        disabled={activePage >= totalPages}
        aria-label="Next Page"
      >
        <FiChevronRight className="pagination-icon" />
      </button>
    </div>
  )
}

export default Pagination
