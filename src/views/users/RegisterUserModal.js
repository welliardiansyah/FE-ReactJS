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
  CFormText,
} from '@coreui/react'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'

const RegisterUserModal = ({ visible, onClose, fetchUsers, setPage }) => {
  const { showAlert } = useAlert()
  const [roles, setRoles] = useState([])
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm_password: '',
    role: '', // backend expects "role" name
  })
  const [registerLoading, setRegisterLoading] = useState(false)

  useEffect(() => {
    if (visible) {
      fetchRoles()
      setRegisterForm({
        name: '',
        email: '',
        password: '',
        confirm_password: '',
        role: '',
      })
    }
  }, [visible])

  const fetchRoles = async () => {
    try {
      const { data } = await api.get('/roles/get/all/role')
      if (data.success && data.data) {
        setRoles(data.data) // gunakan data.data sesuai backend
      } else {
        showAlert('Failed to fetch roles', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    }
  }

  const handleRegisterInputChange = (e) => {
    const { name, value } = e.target
    setRegisterForm((prev) => ({ ...prev, [name]: value }))
  }

  // Validasi
  const passwordTooShort = registerForm.password.length > 0 && registerForm.password.length < 6
  const passwordsMatch = registerForm.password === registerForm.confirm_password
  const showMatchMessage = registerForm.confirm_password.length > 0

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()

    if (passwordTooShort) {
      showAlert('Password minimal harus 6 karakter', 'danger')
      return
    }

    if (!passwordsMatch) {
      showAlert('Password dan Confirm Password tidak sama', 'danger')
      return
    }

    setRegisterLoading(true)
    try {
      const payload = {
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
        confirm_password: registerForm.confirm_password,
        role: registerForm.role, // role name
      }

      const { data } = await api.post('/users/register', payload)

      if (data.success) {
        showAlert('User registered successfully!', 'success')
        setRegisterForm({
          name: '',
          email: '',
          password: '',
          confirm_password: '',
          role: '',
        })
        onClose()
        setPage(1)
        fetchUsers()
      } else {
        const errorMsg = data.error
          ? `${data.message}: ${data.error}`
          : data.message || 'Failed to register user'
        showAlert(errorMsg, 'danger')
      }
    } catch (err) {
      const responseData = err.response?.data
      const errorMsg = responseData?.error
        ? `${responseData.message}: ${responseData.error}`
        : responseData?.message || err.message || 'Something went wrong'
      showAlert(errorMsg, 'danger')
    } finally {
      setRegisterLoading(false)
    }
  }

  return (
    <CModal visible={visible} onClose={onClose}>
      <CModalHeader>
        <CModalTitle>Register User</CModalTitle>
      </CModalHeader>
      <form onSubmit={handleRegisterSubmit}>
        <CModalBody>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <CFormInput
              name="name"
              value={registerForm.name}
              onChange={handleRegisterInputChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <CFormInput
              type="email"
              name="email"
              value={registerForm.email}
              onChange={handleRegisterInputChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <CFormInput
              type="password"
              name="password"
              value={registerForm.password}
              onChange={handleRegisterInputChange}
              required
              minLength={6}
            />
            {registerForm.password.length > 0 && (
              <CFormText
                color={passwordTooShort ? 'danger' : 'success'}
                className="mt-1"
              >
                {passwordTooShort
                  ? 'Password minimal 6 karakter'
                  : 'Password sudah memenuhi panjang minimal'}
              </CFormText>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label">Confirm Password</label>
            <CFormInput
              type="password"
              name="confirm_password"
              value={registerForm.confirm_password}
              onChange={handleRegisterInputChange}
              required
              minLength={6}
            />
            {showMatchMessage && (
              <CFormText
                color={passwordsMatch ? 'success' : 'danger'}
                className="mt-1"
              >
                {passwordsMatch
                  ? 'Password dan Confirm Password sudah sama'
                  : 'Password dan Confirm Password tidak sama'}
              </CFormText>
            )}
          </div>
          <div className="mb-3">
            <label className="form-label">Role</label>
            <CFormSelect
              name="role"
              value={registerForm.role}
              onChange={handleRegisterInputChange}
              required
            >
              <option value="">Pilih Role</option>
              {roles.map((role) => (
                <option key={role.id} value={role.name}>
                  {role.name}
                </option>
              ))}
            </CFormSelect>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={onClose} disabled={registerLoading}>
            Cancel
          </CButton>
          <CButton color="primary" type="submit" disabled={registerLoading}>
            {registerLoading ? <CSpinner size="sm" /> : 'Register'}
          </CButton>
        </CModalFooter>
      </form>
    </CModal>
  )
}

export default RegisterUserModal
