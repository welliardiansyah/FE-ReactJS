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
import RoleDetails from './RoleDetails'

const RolesTable = ({
  items,
  loading,
  error,
  page,
  totalPages,
  setPage,
  searchQuery,
  setSearchQuery,
  fetchRoles,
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

  if (loading) return <div>Loading roles...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <>
      <div className="d-flex justify-content-between mb-3">
        <CFormInput
          style={{ maxWidth: '300px' }}
          placeholder="Search by role name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <CButton color="primary" onClick={openRegisterModal}>
          Add Role
        </CButton>
      </div>

      <CTable hover responsive>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell>ID</CTableHeaderCell>
            <CTableHeaderCell>Name</CTableHeaderCell>
            <CTableHeaderCell>Permissions</CTableHeaderCell>
            <CTableHeaderCell>Created At</CTableHeaderCell>
            <CTableHeaderCell>Updated At</CTableHeaderCell>
            <CTableHeaderCell>Actions</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {items.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan={6} className="text-center">
                No roles found.
              </CTableDataCell>
            </CTableRow>
          ) : (
            items.map((item) => (
              <React.Fragment key={item.id}>
                <CTableRow>
                  <CTableDataCell>{item.id}</CTableDataCell>
                  <CTableDataCell>{item.name}</CTableDataCell>
                  <CTableDataCell>
                    {item.permissions && item.permissions.length > 0
                      ? item.permissions.map((p) => p.name).join(', ')
                      : '-'}
                  </CTableDataCell>
                  <CTableDataCell>
                    {new Date(item.created_at).toLocaleString()}
                  </CTableDataCell>
                  <CTableDataCell>
                    {new Date(item.updated_at).toLocaleString()}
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
                        <RoleDetails
                          role={item}
                          editingId={editingId}
                          setEditingId={setEditingId}
                          fetchRoles={fetchRoles}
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

export default RolesTable
