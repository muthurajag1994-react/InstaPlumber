"use client";
// src/theme/theme.js
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#0B84FF' },
    secondary: { main: '#0B3B5B' },
    background: { default: '#ffffff' },
    text: { primary: '#0b3b5b' }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", Arial, sans-serif',
    h1: { fontSize: '3.25rem', fontWeight: 800, lineHeight: 1.03 },
    h2: { fontSize: '2.25rem', fontWeight: 800 },
    h3: { fontSize: '1.25rem', fontWeight: 700 },
    body1: { fontSize: '1rem' }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', borderRadius: 8 }
      }
    }
  }
})

export default theme
