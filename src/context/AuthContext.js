import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [userPermissions, setUserPermissions] = useState([])

  return (
    <AuthContext.Provider value={{ userPermissions, setUserPermissions }}>
      {children}
    </AuthContext.Provider>
  )
}
