import React, { useState, useEffect } from 'react'
import UsersTable from './UsersTable'
import RegisterUserModal from './RegisterUserModal'
import api from '../../api/axios'

const PAGE_SIZE = 5

const Users = () => {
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

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/users/', {
        params: {
          page,
          limit: PAGE_SIZE,
          name: debouncedSearchQuery || undefined,
        },
      })
      if (data.success) {
        setItems(data.data || [])
        setTotalPages(data.total_pages || (data.total ? Math.ceil(data.total / PAGE_SIZE) : 1))
        setError('')
      } else {
        setError('Failed to load users')
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [page, debouncedSearchQuery])

  return (
    <>
      <UsersTable
        items={items}
        loading={loading}
        error={error}
        page={page}
        totalPages={totalPages}
        setPage={setPage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        fetchUsers={fetchUsers}
        openRegisterModal={() => setShowRegisterModal(true)}
      />
      <RegisterUserModal
        visible={showRegisterModal}
        onClose={() => setShowRegisterModal(false)}
        fetchUsers={fetchUsers}
        setPage={setPage}
      />
    </>
  )
}

export default Users
