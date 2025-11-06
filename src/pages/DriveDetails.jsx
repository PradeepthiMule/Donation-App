import React from 'react'
import { useParams } from 'react-router-dom'
import { useDonation } from '../contexts/DonationContext'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'

export default function DriveDetails() {
  const { id } = useParams()
  const { drives } = useDonation()
  const drive = drives.find(d => d.id === id)

  if (!drive) return <Typography>Drive not found</Typography>

  return (
    <div>
      <Typography variant="h4">{drive.title}</Typography>
      <Typography variant="body1">{drive.description}</Typography>
      <Paper sx={{ mt: 2, p: 2 }}>
        <Typography variant="h6">Donations</Typography>
        <List>
          {(drive.donations || []).map(d => (
            <ListItem key={d.id}>{d.item} x{d.quantity} {d.delivered ? '(Delivered)' : ''}</ListItem>
          ))}
        </List>
      </Paper>
    </div>
  )
}
