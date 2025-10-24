import React, { useEffect, useState } from 'react'
import { CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter, CButton, CFormSelect } from '@coreui/react'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext' // <- import

const RegisterAccessRoleModal = ({ visible, onClose, fetchAccessRoles, editData }) => {
  const { showAlert } = useAlert() // <- gunakan context
  const [formData, setFormData] = useState({
    role_name: '',
    permission_name: '',
    route_path: '',
    http_method: '',
  })
  const [roles, setRoles] = useState([])
  const [routePaths, setRoutePaths] = useState([])

  const permissionOptions = ['create','read','update','delete','export','import']

  useEffect(() => {
    if (visible) {
      fetchRoles()
      fetchRoutePaths()
      if (editData) {
        setFormData({
          role_name: editData.RoleName,
          permission_name: editData.PermissionName,
          route_path: editData.RoutePath,
          http_method: editData.HTTPMethod,
        })
      } else {
        setFormData({ role_name:'', permission_name:'', route_path:'', http_method:'' })
      }
    }
  }, [visible, editData])

  const fetchRoles = async () => {
    try {
      const { data } = await api.get('/roles/get/all/role')
      if (data.success && data.data) setRoles(data.data)
    } catch (err) {
      console.error('Failed to fetch roles', err)
      showAlert('Failed to fetch roles', 'danger')
    }
  }

  const fetchRoutePaths = async () => {
    try {
      const { data } = await api.get('/path-route', { params: { page: 1, limit: 100 } })
      if (data.success && data.data) setRoutePaths(data.data)
    } catch (err) {
      console.error('Failed to fetch route paths', err)
      showAlert('Failed to fetch route paths', 'danger')
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async () => {
    try {
      if (editData) {
        const { data } = await api.put(`/route-access/update/${editData.ID}`, formData)
        if (data.success) {
          showAlert('Access role updated successfully', 'success')
        } else {
          showAlert(data.message || 'Update failed', 'danger')
        }
      } else {
        const { data } = await api.post('/route-access/create', formData)
        if (data.success) {
          showAlert('Access role added successfully', 'success')
        } else {
          showAlert(data.message || 'Add failed', 'danger')
        }
      }
      fetchAccessRoles()
      onClose()
    } catch (err) {
      console.error('Submit failed', err)
      showAlert(err.response?.data?.message || err.message, 'danger')
    }
  }

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader>
        <CModalTitle>{editData ? 'Edit Access Role' : 'Add New Access Role'}</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <CFormSelect label="Role Name" name="role_name" value={formData.role_name} onChange={handleChange}>
          <option value="">Select Role</option>
          {roles.map((r) => (
            <option key={r.ID || r.id} value={r.Name || r.name}>
              {r.Name || r.name}
            </option>
          ))}
        </CFormSelect>

        <CFormSelect label="Permission Name" name="permission_name" value={formData.permission_name} onChange={handleChange} className="mt-2">
          <option value="">Select Permission</option>
          {permissionOptions.map((p) => <option key={p} value={p}>{p}</option>)}
        </CFormSelect>

        <CFormSelect label="Route Path" name="route_path" value={formData.route_path} onChange={handleChange} className="mt-2">
          <option value="">Select Route Path</option>
          {routePaths.map((r) => <option key={r.id} value={r.path}>{r.path}</option>)}
        </CFormSelect>

        <CFormSelect label="HTTP Method" name="http_method" value={formData.http_method} onChange={handleChange} className="mt-2">
          <option value="">Select HTTP Method</option>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </CFormSelect>
      </CModalBody>
      <CModalFooter>
        <CButton color="secondary" onClick={onClose}>Cancel</CButton>
        <CButton color="primary" onClick={handleSubmit}>{editData ? 'Update' : 'Add'}</CButton>
      </CModalFooter>
    </CModal>
  )
}

export default RegisterAccessRoleModal
