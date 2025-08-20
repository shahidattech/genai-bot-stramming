import * as React from 'react'
import ChatWidget from './ChatWidget'

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Chat MFE (Remote)</h2>
      <p>This is the remote app. Below is the ChatWidget being rendered directly.</p>
      <ChatWidget />
    </div>
  )
}
