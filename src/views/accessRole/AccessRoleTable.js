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
import AccessRoleDetails from './AccessRoleDetails'

const AccessRoleTable = ({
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
  userPermissions = [],
}) => {
  const [details, setDetails] = useState([])

  const toggleDetails = (id) => {
    setDetails((prev) =>
      prev.includes(id) ? prev.filter((detailId) => detailId !== id) : [...prev, id]
    )
  }

  if (loading) return <div>Loading access roles...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <>
      {/* Search + Add Button */}
      <div className="d-flex justify-content-between mb-3">
        <CFormInput
          style={{ maxWidth: '300px' }}
          placeholder="Search by route path"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {userPermissions.includes('create') && (
          <CButton color="primary" onClick={openRegisterModal}>
            Add New Access Role
          </CButton>
        )}
      </div>

      {/* Table */}
      <CTable hover responsive>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell>ID</CTableHeaderCell>
            <CTableHeaderCell>Route Path</CTableHeaderCell>
            <CTableHeaderCell>HTTP Method</CTableHeaderCell>
            <CTableHeaderCell>Role</CTableHeaderCell>
            <CTableHeaderCell>Permission</CTableHeaderCell>
            <CTableHeaderCell>Actions</CTableHeaderCell>
          </CTableRow>
        </CTableHead>

        <CTableBody>
          {items.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan={6} className="text-center">
                No access roles found.
              </CTableDataCell>
            </CTableRow>
          ) : (
            items.map((item) => {
              // fallback field agar tetap tampil walau API beda format
              const id = item.ID || item.id
              const routePath = item.RoutePath || item.route_path
              const httpMethod = item.HTTPMethod || item.http_method
              const roleName = item.RoleName || item.role_name
              const permissionName = item.PermissionName || item.permission_name

              return (
                <React.Fragment key={id}>
                  <CTableRow>
                    <CTableDataCell>{id}</CTableDataCell>
                    <CTableDataCell>{routePath}</CTableDataCell>
                    <CTableDataCell>{httpMethod}</CTableDataCell>
                    <CTableDataCell>{roleName}</CTableDataCell>
                    <CTableDataCell>{permissionName}</CTableDataCell>
                    <CTableDataCell>
                      <CButton
                        color="primary"
                        size="sm"
                        variant="outline"
                        onClick={() => toggleDetails(id)}
                      >
                        {details.includes(id) ? 'Hide' : 'Show'}
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>

                  {details.includes(id) && (
                    <CTableRow>
                      <CTableDataCell colSpan={6}>
                        <CCollapse visible>
                          <AccessRoleDetails
                            accessRole={item}
                            fetchAccessRoles={fetchUsers}
                            userPermissions={userPermissions}
                          />
                        </CCollapse>
                      </CTableDataCell>
                    </CTableRow>
                  )}
                </React.Fragment>
              )
            })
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

export default AccessRoleTable
