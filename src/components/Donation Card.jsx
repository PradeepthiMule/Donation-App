import React from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import { Link as RouterLink } from 'react-router-dom'

export default function DonationCard({ drive }) {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">{drive.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {drive.description}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
          <Typography variant="caption">Location: {drive.location}</Typography>
          <Typography variant="caption">Date: {drive.date}</Typography>
        </Stack>
      </CardContent>
      <CardActions>
        <Button 
          size="small" 
          component={RouterLink} 
          to={`/drives/${drive.id}`}  // ✅ fixed template literal syntax
        >
          View
        </Button>
      </CardActions>
    </Card>
  )
}
