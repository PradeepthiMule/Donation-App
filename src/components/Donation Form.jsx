import React from 'react'
import { useState } from 'react'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import { v4 as uuidv4 } from 'uuid'

export default function DonationForm({ onSubmit }) {
  const [item, setItem] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!item) return
    onSubmit({ id: 'don-' + uuidv4(), item, quantity: Number(quantity), notes, delivered: false, date: new Date().toISOString() })
    setItem('')
    setQuantity(1)
    setNotes('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField label="Item" value={item} onChange={e => setItem(e.target.value)} required />
        <TextField label="Quantity" type="number" value={quantity} onChange={e => setQuantity(e.target.value)} inputProps={{ min: 1 }} />
        <TextField label="Notes" value={notes} onChange={e => setNotes(e.target.value)} multiline rows={2} />
        <Button variant="contained" type="submit">Donate</Button>
      </Stack>
    </form>
  )
}
