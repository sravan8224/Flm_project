import PropTypes from 'prop-types'
import styles from './CompanyFilters.module.css'

const defaultOption = { value: 'all', label: 'All' }

export function CompanyFilters({
  filters,
  onFilterChange,
  industryOptions,
  locationOptions,
  statusOptions,
  sortOptions,
}) {
  const handleChange = (field) => (event) => {
    onFilterChange(field, event.target.value)
  }

  return (
    <section className={styles.filters}>
      <div className={styles.searchGroup}>
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="text"
          placeholder="Search by company name"
          value={filters.search}
          onChange={handleChange('search')}
        />
      </div>

      <div className={styles.group}>
        <label htmlFor="industry">Industry</label>
        <select
          id="industry"
          value={filters.industry}
          onChange={handleChange('industry')}
        >
          {[defaultOption, ...industryOptions].map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label htmlFor="location">Location</label>
        <select
          id="location"
          value={filters.location}
          onChange={handleChange('location')}
        >
          {[defaultOption, ...locationOptions].map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={filters.status}
          onChange={handleChange('status')}
        >
          {[defaultOption, ...statusOptions].map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label htmlFor="sort">Sort by</label>
        <select
          id="sort"
          value={filters.sortBy}
          onChange={handleChange('sortBy')}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}

CompanyFilters.propTypes = {
  filters: PropTypes.shape({
    search: PropTypes.string,
    industry: PropTypes.string,
    location: PropTypes.string,
    status: PropTypes.string,
    sortBy: PropTypes.string,
  }).isRequired,
  onFilterChange: PropTypes.func.isRequired,
  industryOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string,
      label: PropTypes.string,
    }),
  ).isRequired,
  locationOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string,
      label: PropTypes.string,
    }),
  ).isRequired,
  statusOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string,
      label: PropTypes.string,
    }),
  ).isRequired,
  sortOptions: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string,
      label: PropTypes.string,
    }),
  ).isRequired,
}

