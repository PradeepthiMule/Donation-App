import React, { createContext, useContext, useState, useEffect } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import useFetch from '../hooks/useFetch'

const DonationContext = createContext()

export function DonationProvider({ children }) {
  // dark mode
  const [darkMode, setDarkMode] = useLocalStorage('dp_dark', false)

  // drives: useFetch to load public/drives.json on first load, then persist
  const { data: seedDrives, loading } = useFetch('/drives.json')
  const [drives, setDrives] = useLocalStorage('dp_drives', [])

  useEffect(() => {
    if (!loading && seedDrives && drives.length === 0) {
      setDrives(seedDrives)
    }
  }, [loading, seedDrives])

  function toggleDark() {
    setDarkMode(!darkMode)
  }

  function addDonation(driveId, donation) {
    setDrives(prev =>
      prev.map(d => (d.id === driveId ? { ...d, donations: [...(d.donations||[]), donation] } : d))
    )
  }

  function requestItem(driveId, request) {
    setDrives(prev => prev.map(d => (d.id === driveId ? { ...d, requests: [...(d.requests||[]), request] } : d)))
  }

  function markDelivered(driveId, itemId) {
    setDrives(prev => prev.map(d => {
      if (d.id !== driveId) return d
      return {
        ...d,
        donations: (d.donations || []).map(it => (it.id === itemId ? { ...it, delivered: true } : it)),
      }
    }))
  }

  return (
    <DonationContext.Provider value={{ darkMode, toggleDark, drives, addDonation, requestItem, markDelivered, loading }}>
      {children}
    </DonationContext.Provider>
  )
}

export function useDonation() {
  return useContext(DonationContext)
}

