import * as React from 'react'
import {
  Box, Card, Typography, TextField,
  IconButton, List, ListItem, CircularProgress, Paper
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import { motion } from 'framer-motion'
import  { useState, useRef, useEffect } from "react";

type Msg = { id: string; role: 'user' | 'assistant'; text: string }

function uid() {
  return Math.random().toString(36).slice(2)
}

export default function ChatWidget() {
  const [messages, setMessages] = React.useState<Msg[]>([
    { id: uid(), role: 'assistant', text: '👋 Hi! I’m your GenAI assistant. How can I help today?' },
  ])
  const [input, setInput] = React.useState('')
  const [streaming, setStreaming] = React.useState(false)

  // Fake streaming until Socket.IO
  const fakeStreamReply = React.useCallback((full: string) => {
    setStreaming(true)
    const id = uid()
    setMessages(m => [...m, { id, role: 'assistant', text: '' }])
    const tokens = full.split(' ')
    let i = 0
    const timer = setInterval(() => {
      i++
      setMessages(m =>
        m.map(msg => msg.id === id ? { ...msg, text: tokens.slice(0, i).join(' ') } : msg)
      )
      if (i >= tokens.length) {
        clearInterval(timer)
        setStreaming(false)
      }
    }, 60)
  }, [])

  const send = () => {
    const trimmed = input.trim()
    if (!trimmed || streaming) return
    const userMsg: Msg = { id: uid(), role: 'user', text: trimmed }
    setMessages(m => [...m, userMsg])
    setInput('')
    fakeStreamReply("Thanks for your message! Soon this will be powered by live Socket.IO streaming.")
  }

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card sx={{
        width: '100%',
        maxHeight: 500,
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '20px',
        boxShadow: 6,
      }}>
        <Box sx={{
          px: 2, py: 1,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          borderTopLeftRadius: '20px',
          borderTopRightRadius: '20px'
        }}>
          <Typography variant="subtitle1" fontWeight="bold">
            💬 GenAI Chat
          </Typography>
        </Box>

        <Box sx={{
          flex: 1,
          overflowY: 'auto',
          p: 2,
          bgcolor: 'grey.50'
        }}>
          <List disablePadding>
            {messages.map((m) => (
              <ListItem
                key={m.id}
                sx={{
                  display: 'flex',
                  justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
                  mb: 1,
                }}
              >
                <Paper
                  elevation={1}
                  sx={{
                    px: 1.5, py: 1,
                    borderRadius: 3,
                    maxWidth: '75%',
                    bgcolor: m.role === 'user' ? 'primary.main' : 'grey.200',
                    color: m.role === 'user' ? 'primary.contrastText' : 'text.primary',
                  }}
                >
                  <Typography variant="body2">{m.text}</Typography>
                </Paper>
              </ListItem>
            ))}
             <div ref={messagesEndRef} />
          </List>
        </Box>

        <Box sx={{ display: 'flex', p: 1, borderTop: '1px solid', borderColor: 'divider' }}>
          <TextField
            size="small"
            fullWidth
            multiline
            maxRows={3}
            placeholder="Type a message..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <IconButton color="primary" onClick={send} disabled={streaming} sx={{ ml: 1 }}>
            {streaming ? <CircularProgress size={20} /> : <SendIcon />}
          </IconButton>
        </Box>
      </Card>
    </motion.div>
  )
}
