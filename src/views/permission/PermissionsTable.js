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
import PermissionDetails from './PermissionDetails'

const PermissionsTable = ({
  items,
  loading,
  error,
  page,
  totalPages,
  setPage,
  searchQuery,
  setSearchQuery,
  fetchPermissions,
  openRegisterModal,
}) => {
  const [details, setDetails] = useState([])

  const toggleDetails = (id) => {
    setDetails((prev) =>
      prev.includes(id) ? prev.filter((detailId) => detailId !== id) : [...prev, id],
    )
  }

  if (loading) return <div>Loading permissions...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <>
      {/* Search + Add Permission */}
      <div className="d-flex justify-content-between mb-3">
        <CFormInput
          style={{ maxWidth: '300px' }}
          placeholder="Search by permission name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <CButton color="primary" onClick={openRegisterModal}>
          Add Permission
        </CButton>
      </div>

      {/* Table */}
      <CTable hover responsive>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell>ID</CTableHeaderCell>
            <CTableHeaderCell>Name</CTableHeaderCell>
            <CTableHeaderCell>Flags</CTableHeaderCell>
            <CTableHeaderCell>Created At</CTableHeaderCell>
            <CTableHeaderCell>Updated At</CTableHeaderCell>
            <CTableHeaderCell>Actions</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {items.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan={6} className="text-center">
                No permissions found.
              </CTableDataCell>
            </CTableRow>
          ) : (
            items.map((item) => (
              <React.Fragment key={item.id}>
                <CTableRow>
                  <CTableDataCell>{item.id}</CTableDataCell>
                  <CTableDataCell>{item.name}</CTableDataCell>
                  <CTableDataCell>
                    {[
                      item.can_create && 'Create',
                      item.can_read && 'Read',
                      item.can_update && 'Update',
                      item.can_delete && 'Delete',
                      item.can_export && 'Export',
                      item.can_import && 'Import',
                      item.can_view && 'View',
                    ]
                      .filter(Boolean)
                      .join(', ') || '-'}
                  </CTableDataCell>
                  <CTableDataCell>
                    {item.created_at
                      ? new Date(item.created_at).toLocaleString()
                      : '-'}
                  </CTableDataCell>
                  <CTableDataCell>
                    {item.updated_at
                      ? new Date(item.updated_at).toLocaleString()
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
                        <PermissionDetails
                          permission={item}
                          fetchPermissions={fetchPermissions}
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

export default PermissionsTable
