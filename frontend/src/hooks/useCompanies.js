import { useCallback, useEffect, useState } from 'react'

export function useCompanies() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchCompanies = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/companies.json')
      if (!response.ok) {
        throw new Error('Unable to load companies data.')
      }
      const payload = await response.json()
      if (!Array.isArray(payload)) {
        throw new Error('Unexpected response shape.')
      }
      setCompanies(payload)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
      setCompanies([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchCompanies()
  }, [fetchCompanies])

  return {
    companies,
    loading,
    error,
    refresh: fetchCompanies,
  }
}

