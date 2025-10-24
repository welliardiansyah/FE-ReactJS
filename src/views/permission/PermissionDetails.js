import React, { useState } from 'react'
import { CButton } from '@coreui/react'
import ConfirmDeleteModal from './ConfirmDeleteModal'
import EditPermissionModal from './EditPermissionModal'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'

const PermissionDetails = ({ permission, fetchPermissions }) => {
  const { showAlert } = useAlert()
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)

  const handleDeleteConfirm = async () => {
    setShowDeleteModal(false)
    try {
      const { data } = await api.delete(`permissions/delete/${permission.id}`)
      if (data.success) {
        showAlert('Permission deleted successfully', 'success')
        fetchPermissions()
      } else {
        showAlert(data.message || 'Failed to delete permission', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    }
  }

  return (
    <div className="p-3 mb-3 border rounded bg-light">
      <h5 className="mb-2">{permission.name}</h5>
      <ul className="mb-3">
        <li>Create: {permission.can_create ? '✅' : '❌'}</li>
        <li>Read: {permission.can_read ? '✅' : '❌'}</li>
        <li>Update: {permission.can_update ? '✅' : '❌'}</li>
        <li>Delete: {permission.can_delete ? '✅' : '❌'}</li>
        <li>Export: {permission.can_export ? '✅' : '❌'}</li>
        <li>Import: {permission.can_import ? '✅' : '❌'}</li>
        <li>View: {permission.can_view ? '✅' : '❌'}</li>
      </ul>

      <CButton color="info" size="sm" onClick={() => setShowEditModal(true)}>
        Edit
      </CButton>
      <CButton
        color="danger"
        size="sm"
        className="ms-2"
        onClick={() => setShowDeleteModal(true)}
      >
        Delete
      </CButton>

      <ConfirmDeleteModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        message={`Are you sure you want to delete permission "${permission.name}"?`}
      />

      <EditPermissionModal
        visible={showEditModal}
        onClose={() => setShowEditModal(false)}
        permission={permission}
        fetchPermissions={fetchPermissions}
      />
    </div>
  )
}

export default PermissionDetails
