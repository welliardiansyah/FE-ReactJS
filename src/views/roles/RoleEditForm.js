import React, { useState, useEffect } from 'react'
import {
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormInput,
  CFormSelect,
  CButton,
  CSpinner,
} from '@coreui/react'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'

const EditRoleModal = ({ visible, onClose, fetchRoles, setPage, role }) => {
  const { showAlert } = useAlert()
  const [form, setForm] = useState({
    name: '',
    permission_ids: [],
  })
  const [loading, setLoading] = useState(false)
  const [permissions, setPermissions] = useState([])

  // Fetch permissions for dropdown
  const fetchPermissions = async () => {
    try {
      const { data } = await api.get('/permissions/get/all')
      if (data.success) {
        setPermissions(data.data || [])
      }
    } catch (err) {
      console.error('Failed to fetch permissions', err)
    }
  }

  useEffect(() => {
    fetchPermissions()
  }, [])

  useEffect(() => {
    if (role) {
      setForm({
        name: role.name || '',
        permission_ids: role.permissions ? role.permissions.map((p) => p.id) : [],
      })
    }
  }, [role])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handlePermissionChange = (e) => {
    const options = Array.from(e.target.selectedOptions)
    setForm((prev) => ({
      ...prev,
      permission_ids: options.map((o) => o.value),
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      showAlert('Role name is required', 'danger')
      return
    }
    setLoading(true)
    try {
      const payload = {
        name: form.name,
        permission_ids: form.permission_ids,
      }
      const { data } = await api.put(`/roles/update/${role.id}`, payload)

      if (data.success) {
        showAlert('Role updated successfully!', 'success')
        onClose()
        setPage(1)
        fetchRoles()
      } else {
        showAlert(data.message || 'Failed to update role', 'danger')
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
        <CModalTitle>Edit Role</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleSubmit}>
        <CModalBody>
          <div className="mb-3">
            <label className="form-label">Role Name</label>
            <CFormInput
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Permissions</label>
            <CFormSelect
              multiple
              value={form.permission_ids}
              onChange={handlePermissionChange}
            >
              {permissions.map((perm) => (
                <option key={perm.id} value={perm.id}>
                  {perm.name}
                </option>
              ))}
            </CFormSelect>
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

export default EditRoleModal
