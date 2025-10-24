import React, { useState, useEffect } from 'react'
import AccessRoleTable from './AccessRoleTable'
import RegisterAccessRoleModal from './RegisterAccessRoleModal'
import api from '../../api/axios'

const PAGE_SIZE = 5

const AccessRole = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('')
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [userPermissions, setUserPermissions] = useState(['create', 'update', 'delete'])

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery.trim())
      setPage(1)
    }, 500)
    return () => clearTimeout(handler)
  }, [searchQuery])

  const fetchAccessRoles = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/route-access/get/all', {
        params: { page, limit: PAGE_SIZE, name: debouncedSearchQuery || undefined },
      })

      console.log('API Response:', data)

      if (data.success && Array.isArray(data.data)) {
        setItems(data.data)
        setTotalPages(data.total_pages || 1)
        setError('')
      } else {
        setItems([])
        setError('Failed to load access roles')
      }
    } catch (err) {
      console.error(err)
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAccessRoles()
  }, [page, debouncedSearchQuery])

  return (
    <>
      <AccessRoleTable
        items={items}
        loading={loading}
        error={error}
        page={page}
        totalPages={totalPages}
        setPage={setPage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        fetchUsers={fetchAccessRoles}
        openRegisterModal={() => setShowRegisterModal(true)}
        userPermissions={userPermissions}
      />

      <RegisterAccessRoleModal
        visible={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        fetchAccessRoles={fetchAccessRoles}
      />
    </>
  )
}

export default AccessRole
