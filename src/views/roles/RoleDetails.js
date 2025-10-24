import React, { useState, useEffect } from 'react'
import { CButton, CFormInput, CFormSelect } from '@coreui/react'
import ConfirmDeleteModal from '../users/ConfirmDeleteModal'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'

const RoleDetails = ({ role, editingId, setEditingId, fetchRoles }) => {
  const { showAlert } = useAlert()
  const [editFormData, setEditFormData] = useState({
    name: role.name || '',
    permission_ids: role.permissions ? role.permissions.map((p) => p.id) : [],
  })
  const [permissions, setPermissions] = useState([])
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const fetchPermissions = async () => {
    try {
      const { data } = await api.get('/permissions/get/all')
      if (data.success) setPermissions(data.data || [])
    } catch (err) {
      console.error('Failed to fetch permissions', err)
    }
  }

  useEffect(() => {
    fetchPermissions()
  }, [])

  const handleEditClick = () => setEditingId(role.id)
  const handleCancelClick = () => setEditingId(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setEditFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePermissionChange = (e) => {
    const options = Array.from(e.target.selectedOptions)
    setEditFormData((prev) => ({
      ...prev,
      permission_ids: options.map((o) => o.value),
    }))
  }

  const handleSaveClick = async (id) => {
    try {
      const payload = {
        name: editFormData.name,
        permission_ids: editFormData.permission_ids,
      }
      const { data } = await api.put(`/roles/update/${id}`, payload)
      if (data.success) {
        showAlert('Role updated successfully', 'success')
        fetchRoles()
        setEditingId(null)
      } else {
        showAlert('Failed to update role', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    }
  }

  const handleDeleteClick = () => setShowDeleteModal(true)
  const handleDeleteConfirm = async () => {
    setShowDeleteModal(false)
    try {
      const { data } = await api.delete(`/roles/delete/${role.id}`)
      if (data.success) {
        showAlert('Role deleted successfully', 'success')
        fetchRoles()
      } else {
        showAlert('Failed to delete role', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    }
  }

  return (
    <div className="p-3" style={{ backgroundColor: '#f9f9f9' }}>
      {editingId === role.id ? (
        <div>
          <div className="mb-2">
            <label className="form-label">Role Name</label>
            <CFormInput
              name="name"
              value={editFormData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Permissions</label>
            <CFormSelect
              multiple
              value={editFormData.permission_ids}
              onChange={handlePermissionChange}
            >
              {permissions.map((perm) => (
                <option key={perm.id} value={perm.id}>
                  {perm.name}
                </option>
              ))}
            </CFormSelect>
          </div>

          <CButton
            color="primary"
            size="sm"
            className="me-2"
            onClick={() => handleSaveClick(role.id)}
          >
            Save
          </CButton>
          <CButton color="secondary" size="sm" onClick={handleCancelClick}>
            Cancel
          </CButton>
        </div>
      ) : (
        <>
          <h4>{role.name}</h4>
          {role.permissions && role.permissions.length > 0 && (
            <ul>
              {role.permissions.map((perm) => (
                <li key={perm.id}>{perm.name}</li>
              ))}
            </ul>
          )}
          <CButton color="info" size="sm" onClick={handleEditClick}>
            Edit
          </CButton>
          <CButton color="danger" size="sm" className="ms-2" onClick={handleDeleteClick}>
            Delete
          </CButton>
        </>
      )}

      <ConfirmDeleteModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        message={`Are you sure you want to delete role "${role.name}"?`}
      />
    </div>
  )
}

export default RoleDetails
