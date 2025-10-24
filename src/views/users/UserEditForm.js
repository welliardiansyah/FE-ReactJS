import React, { useEffect, useState } from 'react'
import { CButton, CFormInput, CFormSelect } from '@coreui/react'
import api from '../../api/axios'

const UserEditForm = ({ formData, onInputChange, onSave, onCancel }) => {
  const [roles, setRoles] = useState([])

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const { data } = await api.get('/roles/get/all/role')
        if (data.success && data.data) setRoles(data.data)
      } catch (err) {
        console.error('Failed to fetch roles', err)
      }
    }
    fetchRoles()
  }, [])

  return (
    <>
      <div className="mb-2">
        <label className="form-label">Name</label>
        <CFormInput name="name" value={formData.name} onChange={onInputChange} />
      </div>
      <div className="mb-2">
        <label className="form-label">Email</label>
        <CFormInput name="email" value={formData.email} onChange={onInputChange} />
      </div>
      <div className="mb-2">
        <label className="form-label">Old Password</label>
        <CFormInput
          type="password"
          name="old_password"
          value={formData.old_password}
          onChange={onInputChange}
        />
      </div>
      <div className="mb-2">
        <label className="form-label">New Password</label>
        <CFormInput
          type="password"
          name="password"
          value={formData.password}
          onChange={onInputChange}
        />
      </div>
      <div className="mb-2">
        <label className="form-label">Confirm Password</label>
        <CFormInput
          type="password"
          name="confirm_password"
          value={formData.confirm_password}
          onChange={onInputChange}
        />
      </div>
      <div className="mb-2">
        <label className="form-label">Role</label>
        <CFormSelect
          name="role"
          value={formData.role}
          onChange={onInputChange}
        >
          <option value="">Pilih Role</option>
          {roles.map((role) => (
            <option key={role.id} value={role.name}>
              {role.name}
            </option>
          ))}
        </CFormSelect>
      </div>
      <CButton color="success" size="sm" onClick={onSave}>
        Save
      </CButton>
      <CButton color="secondary" size="sm" className="ms-2" onClick={onCancel}>
        Cancel
      </CButton>
    </>
  )
}

export default UserEditForm
