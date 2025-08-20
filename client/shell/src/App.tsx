import * as React from 'react'
import { ThemeProvider, createTheme, CssBaseline, Container, Box, Typography, Grid, Card, CardContent, Button, Fab } from '@mui/material'
import ChatIcon from '@mui/icons-material/Chat'
const ChatWidget = React.lazy(() => import('../../chat-mfe/src/ChatWidget'))

const theme = createTheme({
  shape: { borderRadius: 16 },
  palette: { mode: 'light', primary: { main: '#1976d2' } },
})

export default function App() {
  const [chatOpen, setChatOpen] = React.useState(false)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Landing Page */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h3" gutterBottom fontWeight="bold">
            Welcome to GenAI Chat streamming
          </Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            A microfrontend powered React + FastAPI + ChatGPT
          </Typography>
          <Button variant="contained" size="large" sx={{ mt: 3 }}>
            Streamming LLM response....
          </Button>
        </Box>

        {/* Example feature cards */}
        <Grid container direction="column" spacing={2}>
          {[
            { title: 'Configuire Hyper Parameters', desc: 'Setup your preferred LLM params like temparature.' },
            { title: 'Setup Guardrails', desc: 'Setup Guard rails' },
            { title: 'Select LLM Provider', desc: 'Choose your LLM provider/Model etc' },
          ].map((item, i) => (
            <Grid item key={i}>
              <Card sx={{ boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>{item.title}</Typography>
            <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
          </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Floating Chat Toggle Button */}
      <Fab
        color="primary"
        sx={{ position: 'fixed', bottom: 24, right: 24 }}
        onClick={() => setChatOpen(!chatOpen)}
      >
        <ChatIcon />
      </Fab>

      {/* Chat Widget (Bottom-right overlay) */}
      {chatOpen && (
        <Box
          sx={{
            position: 'fixed',
            bottom: 90,
            right: 24,
            width: 360,
            maxHeight: 500,
            zIndex: 1300,
          }}
        >
          <React.Suspense fallback={<Box>Loading chat…</Box>}>
            <ChatWidget />
          </React.Suspense>
        </Box>
      )}
    </ThemeProvider>
  )
}
