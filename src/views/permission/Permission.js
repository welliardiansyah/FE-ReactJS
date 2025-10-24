import React, { useEffect, useState } from 'react'
import { CSpinner } from '@coreui/react'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'
import PermissionsTable from './PermissionsTable'
import RegisterPermissionModal from './RegisterPermissionModal'

const Permissions = () => {
  const { showAlert } = useAlert()
  const [permissions, setPermissions] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const fetchPermissions = async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get('permissions/get/all')
      if (data.success) {
        setPermissions(data.data || [])
        setTotalPages(1)
      } else {
        setError(data.message || 'Failed to fetch permissions')
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message)
      showAlert(err.response?.data?.message || err.message, 'danger')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPermissions()
  }, [])

  const filteredPermissions = permissions.filter((perm) =>
    perm.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div>
      {loading ? (
        <div className="text-center">
          <CSpinner />
        </div>
      ) : (
        <PermissionsTable
          items={filteredPermissions}
          loading={loading}
          error={error}
          page={page}
          totalPages={totalPages}
          setPage={setPage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          fetchPermissions={fetchPermissions}
          openRegisterModal={() => setShowRegisterModal(true)}
        />
      )}

      <RegisterPermissionModal
        visible={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        fetchPermissions={fetchPermissions}
        setPage={setPage}
      />
    </div>
  )
}

export default Permissions
