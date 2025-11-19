import PropTypes from 'prop-types'
import styles from './Pagination.module.css'

export function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1)

  const handleClick = (page) => () => {
    if (page !== currentPage) {
      onPageChange(page)
    }
  }

  return (
    <div className={styles.pagination}>
      <button
        type="button"
        className={styles.navButton}
        onClick={handleClick(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <div className={styles.pages}>
        {pages.map((page) => (
          <button
            type="button"
            key={page}
            className={`${styles.pageButton} ${
              page === currentPage ? styles.active : ''
            }`}
            onClick={handleClick(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        className={styles.navButton}
        onClick={handleClick(Math.min(currentPage + 1, totalPages))}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  )
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
}

