import React, { useState, useEffect } from 'react'
import { CButton, CFormSelect, CSpinner } from '@coreui/react'
import api from '../../api/axios'
import { useAlert } from '../../components/AlertContext'
import ConfirmDeleteModal from './ConfirmDeleteModal'

const AccessRoleDetails = ({ accessRole = {}, fetchAccessRoles, userPermissions = [] }) => {
  const { showAlert } = useAlert()
  const [routePaths, setRoutePaths] = useState([])
  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  // Normalisasi data supaya bisa handle camelCase/snake_case/PascalCase
  const normalized = {
    id: accessRole.ID || accessRole.id || '',
    route_path: accessRole.RoutePath || accessRole.route_path || '',
    http_method: accessRole.HTTPMethod || accessRole.http_method || '',
    role_name: accessRole.RoleName || accessRole.role_name || '',
    permission_name: accessRole.PermissionName || accessRole.permission_name || '',
  }

  const [formData, setFormData] = useState({ ...normalized })

  const permissionOptions = ['create', 'read', 'update', 'delete', 'export', 'import']

  // Fetch dropdown data saat edit mode aktif
  useEffect(() => {
    if (editing) {
      fetchRoutePaths()
      fetchRoles()
    }
  }, [editing])

  const fetchRoutePaths = async () => {
    try {
      const { data } = await api.get('/path-route', { params: { page: 1, limit: 100 } })
      if (data?.success && Array.isArray(data.data)) setRoutePaths(data.data)
      else if (Array.isArray(data)) setRoutePaths(data)
    } catch (err) {
      console.error(err)
      showAlert('Gagal memuat route path', 'danger')
    }
  }

  const fetchRoles = async () => {
    try {
      const { data } = await api.get('/roles/get/all/role')
      if (data?.success && Array.isArray(data.data)) setRoles(data.data)
      else if (Array.isArray(data)) setRoles(data)
    } catch (err) {
      console.error(err)
      showAlert('Gagal memuat roles', 'danger')
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = async () => {
    const { route_path, http_method, role_name, permission_name } = formData
    if (!route_path || !http_method || !role_name || !permission_name) {
      showAlert('Harap isi semua field terlebih dahulu', 'danger')
      return
    }
    setLoading(true)
    try {
      const { data } = await api.put(`/route-access/update/${normalized.id}`, formData)
      if (data?.success) {
        showAlert('Access role berhasil diperbarui', 'success')
        fetchAccessRoles()
        setEditing(false)
      } else {
        showAlert(data?.message || 'Gagal memperbarui access role', 'danger')
      }
    } catch (err) {
      console.error(err)
      showAlert(err.response?.data?.message || err.message, 'danger')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!userPermissions.includes('delete')) {
      showAlert('Anda tidak memiliki izin untuk menghapus', 'danger')
      setShowDeleteModal(false)
      return
    }
    setLoading(true)
    try {
      const { data } = await api.delete(`/route-access/delete/${normalized.id}`)
      if (data?.success) {
        showAlert('Access role berhasil dihapus', 'success')
        fetchAccessRoles()
      } else {
        showAlert('Gagal menghapus access role', 'danger')
      }
    } catch (err) {
      showAlert(err.response?.data?.message || err.message, 'danger')
    } finally {
      setLoading(false)
      setShowDeleteModal(false)
    }
  }

  return (
    <div className="p-3 rounded border bg-light">
      {editing ? (
        <>
          <div className="row g-2">
            <div className="col-md-6">
              <CFormSelect
                label="Route Path"
                name="route_path"
                value={formData.route_path}
                onChange={handleInputChange}
              >
                <option value="">Pilih Route Path</option>
                {routePaths.map((r) => (
                  <option key={r.id || r.ID} value={r.path || r.Path}>
                    {r.path || r.Path}
                  </option>
                ))}
              </CFormSelect>
            </div>
            <div className="col-md-6">
              <CFormSelect
                label="HTTP Method"
                name="http_method"
                value={formData.http_method}
                onChange={handleInputChange}
              >
                <option value="">Pilih HTTP Method</option>
                {['GET', 'POST', 'PUT', 'DELETE'].map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </CFormSelect>
            </div>

            <div className="col-md-6">
              <CFormSelect
                label="Permission"
                name="permission_name"
                value={formData.permission_name}
                onChange={handleInputChange}
              >
                <option value="">Pilih Permission</option>
                {permissionOptions.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </CFormSelect>
            </div>

            <div className="col-md-6">
              <CFormSelect
                label="Role"
                name="role_name"
                value={formData.role_name}
                onChange={handleInputChange}
              >
                <option value="">Pilih Role</option>
                {roles.map((r) => (
                  <option key={r.ID || r.id} value={r.Name || r.name}>
                    {r.Name || r.name}
                  </option>
                ))}
              </CFormSelect>
            </div>
          </div>

          <div className="mt-3">
            <CButton color="success" size="sm" onClick={handleSave} disabled={loading}>
              {loading ? <CSpinner size="sm" /> : 'Simpan'}
            </CButton>
            <CButton color="secondary" size="sm" className="ms-2" onClick={() => setEditing(false)}>
              Batal
            </CButton>
          </div>
        </>
      ) : (
        <>
          <div className="row">
            <div className="col-md-6">
              <p><strong>Route Path:</strong> {normalized.route_path || '-'}</p>
              <p><strong>HTTP Method:</strong> {normalized.http_method || '-'}</p>
            </div>
            <div className="col-md-6">
              <p><strong>Role:</strong> {normalized.role_name || '-'}</p>
              <p><strong>Permission:</strong> {normalized.permission_name || '-'}</p>
            </div>
          </div>

          <div className="mt-2">
            {userPermissions.includes('update') && (
              <CButton color="info" size="sm" onClick={() => setEditing(true)}>Edit</CButton>
            )}
            {userPermissions.includes('delete') && (
              <CButton color="danger" size="sm" className="ms-2" onClick={() => setShowDeleteModal(true)}>
                Delete
              </CButton>
            )}
          </div>
        </>
      )}

      <ConfirmDeleteModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDelete}
        message={`Apakah Anda yakin ingin menghapus access role "${normalized.route_path}"?`}
      />
    </div>
  )
}

export default AccessRoleDetails
