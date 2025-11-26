"use client"
// src/components/Footer/Footer.jsx
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Container from '@mui/material/Container'

export default function Footer() {
  return (
    <Box sx={{ borderTop: '1px solid #e6eefb', mt: 6, py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          © {new Date().getFullYear()} InstaPlumbers. All rights reserved.
        </Typography>
      </Container>
    </Box>
  )
}
