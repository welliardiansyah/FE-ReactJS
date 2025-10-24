import React, { createContext, useContext, useState, useEffect, useRef } from 'react'
import { CAlert } from '@coreui/react'

const AlertContext = createContext()

export const useAlert = () => useContext(AlertContext)

export const AlertProvider = ({ children }) => {
  const [alert, setAlert] = useState({ show: false, message: '', color: 'info' })
  const timeoutRef = useRef(null)

  const showAlert = (message, color = 'info') => {
    setAlert({ show: true, message, color })

    // Clear previous timeout kalau ada
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Set auto close 10 detik
    timeoutRef.current = setTimeout(() => {
      setAlert({ show: false, message: '', color: 'info' })
      timeoutRef.current = null
    }, 10000) // 10000 ms = 10 detik
  }

  // Clear timeout saat komponen unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      {alert.show && (
        <div style={{ position: 'fixed', top: 10, right: 10, zIndex: 9999, minWidth: 250 }}>
          <CAlert
            color={alert.color}
            closeButton
            onClose={() => {
              setAlert({ show: false, message: '', color: 'info' })
              if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
                timeoutRef.current = null
              }
            }}
          >
            {alert.message}
          </CAlert>
        </div>
      )}
    </AlertContext.Provider>
  )
}
