import React from 'react'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Users = React.lazy(() => import('./views/users/Users'))
const Roles = React.lazy(() => import('./views/roles/Roles'))
const Permissions = React.lazy(() => import('./views/permission/Permission'))
const Paths = React.lazy(() => import('./views/paths/Paths'))
const AccessRole = React.lazy(() => import('./views/accessRole/AccessRole'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/users', name: 'Users', element: Users },
  { path: '/roles', name: 'Roles', element: Roles },
  { path: '/permission', name: 'Permission', element: Permissions },
  { path: '/paths', name: 'Paths', element: Paths },
  { path: '/accessRole', name: 'AccessRole', element: AccessRole },
]

export default routes
