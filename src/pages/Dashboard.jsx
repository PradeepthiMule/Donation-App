import React from 'react'
import Typography from '@mui/material/Typography'
import { useAuth } from '../contexts/AuthContext'
import { useDonation } from '../contexts/DonationContext'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import DonationForm from '../components/DonationForm'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'

export default function Dashboard() {
  const { user } = useAuth()
  const { drives, addDonation, requestItem, markDelivered } = useDonation()

  if (!user) return <Typography>Please login first.</Typography>

  if (user.role === 'Donor') {
    return (
      <div>
        <Typography variant="h5">Donor Dashboard</Typography>
        <Typography variant="body2">Make donations to active drives</Typography>
        <Stack spacing={2} sx={{ mt: 2 }}>
          {drives.map(d => (
            <Paper sx={{ p: 2 }} key={d.id}>
              <Typography variant="h6">{d.title}</Typography>
              <DonationForm onSubmit={don => addDonation(d.id, don)} />
            </Paper>
          ))}
        </Stack>
      </div>
    )
  }

  if (user.role === 'Recipient') {
    return (
      <div>
        <Typography variant="h5">Recipient Dashboard</Typography>
        <Typography variant="body2">Request items from drives</Typography>
        <Stack spacing={2} sx={{ mt: 2 }}>
          {drives.map(d => (
            <Paper sx={{ p: 2 }} key={d.id}>
              <Typography variant="h6">{d.title}</Typography>
              <Button variant="contained" onClick={() => requestItem(d.id, { id: 'req-' + Date.now(), content: 'Request', requester: user.name })}>Request Help</Button>
            </Paper>
          ))}
        </Stack>
      </div>
    )
  }

  if (user.role === 'Logistics') {
    return (
      <div>
        <Typography variant="h5">Logistics Dashboard</Typography>
        <Typography variant="body2">Manage deliveries and inventory</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Drive</TableCell>
              <TableCell>Donation</TableCell>
              <TableCell>Delivered</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {drives.flatMap(d => (d.donations || []).map(it => (
              <TableRow key={it.id}>
                <TableCell>{d.title}</TableCell>
                <TableCell>{it.item} x{it.quantity}</TableCell>
                <TableCell>{it.delivered ? 'Yes' : 'No'}</TableCell>
                <TableCell>
                  {!it.delivered && <Button onClick={() => markDelivered(d.id, it.id)}>Mark Delivered</Button>}
                </TableCell>
              </TableRow>
            )))}
          </TableBody>
        </Table>
      </div>
    )
  }

  if (user.role === 'Admin') {
    return (
      <div>
        <Typography variant="h5">Admin Dashboard</Typography>
        <Typography variant="body2">Overview of drives and stats</Typography>
        <Stack spacing={2} sx={{ mt: 2 }}>
          {drives.map(d => (
            <Paper sx={{ p: 2 }} key={d.id}>
              <Typography variant="h6">{d.title}</Typography>
              <Typography>Donations: { (d.donations || []).length }</Typography>
              <Typography>Requests: { (d.requests || []).length }</Typography>
            </Paper>
          ))}
        </Stack>
      </div>
    )
  }

  return <Typography>Unknown role</Typography>
}
