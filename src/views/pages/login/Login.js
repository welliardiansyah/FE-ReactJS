import React, { useState } from 'react'
import { Link, useNavigate, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import api from '../../../api/axios'
import { useAlert } from '../../../components/AlertContext'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { showAlert } = useAlert()

  // Ambil isAuthenticated dari redux
  const isAuthenticated = useSelector((state) => state.isAuthenticated)

  // Redirect kalau sudah login
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  const handleLogin = async (e) => {
    e.preventDefault()

    let valid = true

    if (!email.trim()) {
      setEmailError('Email harus diisi')
      valid = false
    }
    if (!password.trim()) {
      setPasswordError('Password harus diisi')
      valid = false
    }

    if (!valid) return

    try {
      const response = await api.post('/users/login', { email, password })
      const { success, data, message, error } = response.data

      if (success) {
        dispatch({ type: 'login', token: data.token })
        navigate('/dashboard')
      } else {
        showAlert(`${message || 'Login failed'}${error ? ` - ${error}` : ''}`, 'danger')
      }
    } catch (err) {
      const backendMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Login error'
      showAlert(backendMessage, 'danger')
    }
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={4}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm onSubmit={handleLogin}>
                    <h1>Login</h1>
                    <p className="text-body-secondary">
                      Sign In to your account
                    </p>

                    {/* Email */}
                    <CInputGroup className="mb-1">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        placeholder="Email"
                        autoComplete="username"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (emailError) setEmailError(' ') // jadi blank putih
                        }}
                      />
                    </CInputGroup>
                    <div
                      className="text-danger mb-2"
                      style={{ fontSize: '0.875rem', minHeight: '1rem' }}
                    >
                      {emailError}
                    </div>

                    {/* Password */}
                    <CInputGroup className="mb-1">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value)
                          if (passwordError) setPasswordError(' ') // jadi blank putih
                        }}
                      />
                    </CInputGroup>
                    <div
                      className="text-danger mb-2"
                      style={{ fontSize: '0.875rem', minHeight: '1rem' }}
                    >
                      {passwordError}
                    </div>

                    <div className="mb-4 text-center">
                      <Link
                        to="/forgot-password"
                        className="text-decoration-none"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    <CButton color="primary" className="w-100" type="submit">
                      Login
                    </CButton>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Login
