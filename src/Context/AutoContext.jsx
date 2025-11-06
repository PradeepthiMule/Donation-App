import React, { createContext, useContext, useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [stored, setStored] = useLocalStorage('dp_user', null)
  const [user, setUser] = useState(stored)

  useEffect(() => {
    setStored(user)
  }, [user])

  function login(role, name = '') {
    const u = { name: name || role, role }
    setUser(u)
  }
  function logout() {
    setUser(null)
  }
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
