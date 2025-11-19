import { useEffect, useMemo, useState } from 'react'
import styles from './App.module.css'
import { CompanyFilters } from './components/CompanyFilters/CompanyFilters'
import { CompanyTable } from './components/CompanyTable/CompanyTable'
import { Pagination } from './components/Pagination/Pagination'
import { useCompanies } from './hooks/useCompanies'

const PAGE_SIZE = 10

const sortOptions = [
  { value: 'name-asc', label: 'Name (A → Z)' },
  { value: 'name-desc', label: 'Name (Z → A)' },
  { value: 'founded-desc', label: 'Latest founded' },
  { value: 'founded-asc', label: 'Oldest founded' },
  { value: 'employees-desc', label: 'Largest teams' },
  { value: 'employees-asc', label: 'Smallest teams' },
]

const toOptions = (values) =>
  values.map((value) => ({
    value,
    label: value,
  }))

function App() {
  const { companies, loading, error } = useCompanies()
  const [currentPage, setCurrentPage] = useState(1)
  const [filters, setFilters] = useState({
    search: '',
    industry: 'all',
    location: 'all',
    status: 'all',
    sortBy: sortOptions[0].value,
  })

  const industryOptions = useMemo(() => {
    const values = Array.from(
      new Set(companies.map((company) => company.industry)),
    ).sort()
    return toOptions(values)
  }, [companies])

  const locationOptions = useMemo(() => {
    const values = Array.from(
      new Set(companies.map((company) => company.location)),
    ).sort()
    return toOptions(values)
  }, [companies])

  const statusOptions = useMemo(() => {
    const values = Array.from(
      new Set(companies.map((company) => company.status)),
    ).sort()
    return toOptions(values)
  }, [companies])

  const filteredCompanies = useMemo(() => {
    const searchValue = filters.search.trim().toLowerCase()
    return companies.filter((company) => {
      const matchesSearch = company.name.toLowerCase().includes(searchValue)
      const matchesIndustry =
        filters.industry === 'all' || company.industry === filters.industry
      const matchesLocation =
        filters.location === 'all' || company.location === filters.location
      const matchesStatus =
        filters.status === 'all' || company.status === filters.status

      return matchesSearch && matchesIndustry && matchesLocation && matchesStatus
    })
  }, [companies, filters])

  const sortedCompanies = useMemo(() => {
    const list = [...filteredCompanies]
    switch (filters.sortBy) {
      case 'name-desc':
        return list.sort((a, b) => b.name.localeCompare(a.name))
      case 'founded-desc':
        return list.sort((a, b) => b.foundedYear - a.foundedYear)
      case 'founded-asc':
        return list.sort((a, b) => a.foundedYear - b.foundedYear)
      case 'employees-desc':
        return list.sort((a, b) => b.employeeCount - a.employeeCount)
      case 'employees-asc':
        return list.sort((a, b) => a.employeeCount - b.employeeCount)
      case 'name-asc':
      default:
        return list.sort((a, b) => a.name.localeCompare(b.name))
    }
  }, [filteredCompanies, filters.sortBy])

  const totalPages = Math.max(1, Math.ceil(sortedCompanies.length / PAGE_SIZE))

  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, totalPages))
  }, [totalPages])

  const paginatedCompanies = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return sortedCompanies.slice(start, start + PAGE_SIZE)
  }, [sortedCompanies, currentPage])

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }))
    if (field !== 'sortBy') {
      setCurrentPage(1)
    }
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Companies Directory</h1>
        <p className={styles.subtitle}>
          Explore {companies.length.toLocaleString()} Indian companies with
          powerful filtering, sorting, and pagination tools.
        </p>
      </header>

      <CompanyFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        industryOptions={industryOptions}
        locationOptions={locationOptions}
        statusOptions={statusOptions}
        sortOptions={sortOptions}
      />

      <div className={styles.resultsMeta}>
        <span>
          Showing{' '}
          <strong>{paginatedCompanies.length.toLocaleString()}</strong> of{' '}
          <strong>{filteredCompanies.length.toLocaleString()}</strong> filtered
          companies
        </span>
        <span className={styles.statusCard}>
          Page <span className={styles.highlight}>{currentPage}</span> of{' '}
          <span className={styles.highlight}>{totalPages}</span>
        </span>
      </div>

      {loading && <div className={styles.placeholder}>Loading companies…</div>}
      {error && !loading && (
        <div className={styles.placeholder}>Error: {error}</div>
      )}
      {!loading && !error && filteredCompanies.length === 0 && (
        <div className={styles.placeholder}>
          No companies match your filters. Try adjusting your search.
        </div>
      )}
      {!loading && !error && filteredCompanies.length > 0 && (
        <>
          <CompanyTable companies={paginatedCompanies} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  )
}

export default App
