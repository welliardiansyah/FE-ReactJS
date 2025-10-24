import React, { useState, useEffect } from 'react'
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormInput,
  CFormCheck,
  CButton,
  CSpinner,
} from '@coreui/react'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'

const EditPermissionModal = ({ visible, onClose, permission, fetchPermissions }) => {
  const { showAlert } = useAlert()
  const [form, setForm] = useState({
    name: '',
    can_create: false,
    can_read: false,
    can_update: false,
    can_delete: false,
    can_export: false,
    can_import: false,
    can_view: false,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (permission) {
      setForm({
        name: permission.name || '',
        can_create: permission.can_create || false,
        can_read: permission.can_read || false,
        can_update: permission.can_update || false,
        can_delete: permission.can_delete || false,
        can_export: permission.can_export || false,
        can_import: permission.can_import || false,
        can_view: permission.can_view || false,
      })
    }
  }, [permission])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: checked }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      showAlert('Permission name is required', 'danger')
      return
    }
    setLoading(true)
    try {
      const { data } = await api.put(`permissions/update/${permission.id}`, form)

      if (data.success) {
        showAlert('Permission updated successfully!', 'success')
        onClose()
        fetchPermissions()
      } else {
        showAlert(data.message || 'Failed to update permission', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    } finally {
      setLoading(false)
    }
  }

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader>
        <CModalTitle>Edit Permission</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          <div className="mb-3">
            <label className="form-label">Permission Name</label>
            <CFormInput
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-flex flex-wrap gap-3">
            {[
              'can_create',
              'can_read',
              'can_update',
              'can_delete',
              'can_export',
              'can_import',
              'can_view',
            ].map((field) => (
              <CFormCheck
                key={field}
                id={field}
                name={field}
                label={field.replace('can_', 'Can ')}
                checked={form[field]}
                onChange={handleCheckboxChange}
              />
            ))}
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </CButton>
          <CButton color="primary" type="submit" disabled={loading}>
            {loading ? <CSpinner size="sm" /> : 'Update'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  )
}

export default EditPermissionModal
