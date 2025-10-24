import React, { useState } from 'react'
import {
  CButton,
  CFormInput,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CCollapse,
} from '@coreui/react'
import UserDetails from './UserDetails'

const UsersTable = ({
  items,
  loading,
  error,
  page,
  totalPages,
  setPage,
  searchQuery,
  setSearchQuery,
  fetchUsers,
  openRegisterModal,
}) => {
  const [details, setDetails] = useState([])
  const [editingId, setEditingId] = useState(null)

  const toggleDetails = (id) => {
    setDetails((prev) =>
      prev.includes(id) ? prev.filter((detailId) => detailId !== id) : [...prev, id],
    )
    if (editingId === id) setEditingId(null)
  }

  if (loading) return <div>Loading users...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <>
      {/* Search and Add User Button */}
      <div className="d-flex justify-content-between mb-3">
        <CFormInput
          style={{ maxWidth: '300px' }}
          placeholder="Search by name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <CButton color="primary" onClick={openRegisterModal}>
          Add User
        </CButton>
      </div>

      {/* Users Table */}
      <CTable hover responsive>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell>ID</CTableHeaderCell>
            <CTableHeaderCell>Name</CTableHeaderCell>
            <CTableHeaderCell>Email</CTableHeaderCell>
            <CTableHeaderCell>Role</CTableHeaderCell>
            <CTableHeaderCell>Permissions</CTableHeaderCell>
            <CTableHeaderCell>Actions</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {items.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan={6} className="text-center">
                No users found.
              </CTableDataCell>
            </CTableRow>
          ) : (
            items.map((item) => (
              <React.Fragment key={item.id}>
                <CTableRow>
                  <CTableDataCell>{item.id}</CTableDataCell>
                  <CTableDataCell>{item.name}</CTableDataCell>
                  <CTableDataCell>{item.email}</CTableDataCell>
                  <CTableDataCell>{item.role || '-'}</CTableDataCell>
                  <CTableDataCell>
                    {item.permissions && item.permissions.length > 0
                      ? item.permissions.join(', ')
                      : '-'}
                  </CTableDataCell>
                  <CTableDataCell>
                    <CButton
                      color="primary"
                      variant="outline"
                      size="sm"
                      onClick={() => toggleDetails(item.id)}
                    >
                      {details.includes(item.id) ? 'Hide' : 'Show'}
                    </CButton>
                  </CTableDataCell>
                </CTableRow>

                {details.includes(item.id) && (
                  <CTableRow>
                    <CTableDataCell colSpan={6}>
                      <CCollapse visible={true}>
                        <UserDetails
                          user={item}
                          editingId={editingId}
                          setEditingId={setEditingId}
                          fetchUsers={fetchUsers}
                        />
                      </CCollapse>
                    </CTableDataCell>
                  </CTableRow>
                )}
              </React.Fragment>
            ))
          )}
        </CTableBody>
      </CTable>

      {/* Pagination */}
      <div className="d-flex justify-content-end align-items-center mt-3">
        <CButton
          color="secondary"
          size="sm"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
        >
          Prev
        </CButton>
        <span className="mx-3">
          Page {page} of {totalPages}
        </span>
        <CButton
          color="secondary"
          size="sm"
          disabled={page === totalPages}
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
        >
          Next
        </CButton>
      </div>
    </>
  )
}

export default UsersTable
