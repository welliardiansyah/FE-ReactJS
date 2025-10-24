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
} from '@coreui/react'

const PathsTable = ({
  items,
  loading,
  error,
  page,
  totalPages,
  setPage,
  searchQuery,
  setSearchQuery,
  fetchPaths,
}) => {
  if (loading) return <div>Loading paths...</div>
  if (error) return <div className="text-danger">Error: {error}</div>

  return (
    <>
      {/* Search */}
      <div className="d-flex justify-content-between mb-3">
        <CFormInput
          style={{ maxWidth: '300px' }}
          placeholder="Search by path name"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Table */}
      <CTable hover responsive>
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell>ID</CTableHeaderCell>
            <CTableHeaderCell>Name</CTableHeaderCell>
            <CTableHeaderCell>Route</CTableHeaderCell>
            <CTableHeaderCell>Created At</CTableHeaderCell>
            <CTableHeaderCell>Updated At</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {items.length === 0 ? (
            <CTableRow>
              <CTableDataCell colSpan={5} className="text-center">
                No paths found.
              </CTableDataCell>
            </CTableRow>
          ) : (
            items.map((item) => (
              <CTableRow key={item.id}>
                <CTableDataCell>{item.id}</CTableDataCell>
                <CTableDataCell>{item.name}</CTableDataCell>
                <CTableDataCell>{item.route || '-'}</CTableDataCell>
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
              </CTableRow>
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

export default PathsTable
