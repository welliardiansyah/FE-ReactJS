import React, { useState } from 'react'
import {
  CButton,
  CFormInput,
} from '@coreui/react'
import UserEditForm from './UserEditForm'
import ConfirmDeleteModal from './ConfirmDeleteModal'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'

const UserDetails = ({ user, editingId, setEditingId, fetchUsers }) => {
  const { showAlert } = useAlert()

  const [editFormData, setEditFormData] = useState({
    name: user.name || '',
    email: user.email || '',
    old_password: '',
    password: '',
    confirm_password: '',
    role: user.role_id || user.role || '',
  })

  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const handleEditClick = () => {
    setEditingId(user.id)
  }

  const handleCancelClick = () => {
    setEditingId(null)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setEditFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveClick = async (id) => {
    if (editFormData.password && editFormData.password !== editFormData.confirm_password) {
      showAlert('Password and Confirm Password do not match', 'danger')
      return
    }

    try {
      const payload = {
        name: editFormData.name,
        email: editFormData.email,
        old_password: editFormData.old_password,
        password: editFormData.password,
        confirm_password: editFormData.confirm_password,
        role: editFormData.role,
      }

      const { data } = await api.put(`/users/${id}`, payload)
      if (data.success) {
        showAlert('User updated successfully', 'success')
        fetchUsers()
        setEditingId(null)
      } else {
        showAlert('Failed to update user', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    }
  }

  const handleDeleteClick = () => {
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = async () => {
    setShowDeleteModal(false)
    try {
      const { data } = await api.delete(`/users/${user.id}`)
      if (data.success) {
        showAlert('User deleted successfully', 'success')
        fetchUsers()
      } else {
        showAlert('Failed to delete user', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    }
  }

  return (
    <div className="p-3" style={{ backgroundColor: '#f9f9f9' }}>
      {editingId === user.id ? (
        <UserEditForm
          formData={editFormData}
          onInputChange={handleInputChange}
          onSave={() => handleSaveClick(user.id)}
          onCancel={handleCancelClick}
        />
      ) : (
        <>
          <h4>{user.name}</h4>
          <p>Email: {user.email}</p>
          <p>Role: {user.role || '-'}</p>
          <CButton color="info" size="sm" onClick={handleEditClick}>
            Edit
          </CButton>
          <CButton
            color="danger"
            size="sm"
            className="ms-2"
            onClick={handleDeleteClick}
          >
            Delete
          </CButton>
        </>
      )}

      <ConfirmDeleteModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteConfirm}
        message={`Are you sure you want to delete user "${user.name}"?`}
      />
    </div>
  )
}

export default UserDetails
