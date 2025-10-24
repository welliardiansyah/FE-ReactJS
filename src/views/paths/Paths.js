import React, { useEffect, useState } from 'react'
import { CSpinner } from '@coreui/react'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'
import PathsTable from './PathsTable'

const DEFAULT_LIMIT = 10

const Paths = () => {
  const { showAlert } = useAlert()
  const [paths, setPaths] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchPaths = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get('path-route', {
        params: { page, limit: DEFAULT_LIMIT },
      })
      if (data.success) {
        setPaths(data.data || [])
        setTotalPages(data.total_pages || (data.total ? Math.ceil(data.total / DEFAULT_LIMIT) : 1))
      } else {
        setError(data.message || 'Failed to fetch paths')
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message)
      showAlert(err.response?.data?.message || err.message, 'danger')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPaths()
  }, [page])

  const filteredPaths = paths.filter((path) =>
    path.name?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div>
      {loading ? (
        <div className="text-center">
          <CSpinner />
        </div>
      ) : (
        <PathsTable
          items={filteredPaths}
          loading={loading}
          error={error}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          fetchPaths={fetchPaths}
        />
      )}
    </div>
  )
}

export default Paths
