import React, { useState, useEffect } from 'react'
import RolesTable from './RolesTable'
import RegisterRoleModal from './RegisterRoleModal'
import api from '../../api/axios'

const PAGE_SIZE = 5

const Roles = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('')
  const [showRegisterModal, setShowRegisterModal] = useState(false)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery.trim())
      setPage(1)
    }, 500)
    return () => clearTimeout(handler)
  }, [searchQuery])

  const fetchRoles = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/roles/get/all/role', {
        params: {
          page,
          limit: PAGE_SIZE,
          name: debouncedSearchQuery || undefined,
        },
      })
      if (data.success) {
        setItems(data.data || [])
        setTotalPages(
          data.total_pages || (data.total ? Math.ceil(data.total / PAGE_SIZE) : 1),
        )
        setError('')
      } else {
        setError('Failed to load roles')
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRoles()
  }, [page, debouncedSearchQuery])

  return (
    <>
      <RolesTable
        items={items}
        loading={loading}
        error={error}
        page={page}
        totalPages={totalPages}
        setPage={setPage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        fetchRoles={fetchRoles}
        openRegisterModal={() => setShowRegisterModal(true)}
      />
      <RegisterRoleModal
        visible={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        fetchRoles={fetchRoles}
        setPage={setPage}
      />
    </>
  )
}

export default Roles
