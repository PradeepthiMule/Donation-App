import React from 'react'
import Grid from '@mui/material/Grid'
import DonationCard from './DonationCard'

export default function DriveList({ drives }) {
  return (
    <Grid container spacing={2}>
      {drives.map(d => (
        <Grid item xs={12} sm={6} md={4} key={d.id}>
          <DonationCard drive={d} />
        </Grid>
      ))}
    </Grid>
  )
}