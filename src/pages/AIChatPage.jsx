import { useState, useEffect, useRef } from 'react'
import { Container, Title, Text, Paper, Textarea, Button, Group, Loader } from '@mantine/core'
import { HfInference } from '@huggingface/inference'
import './AIChatPage.css'

// Your key comes from the .env file on YOUR computer. The live site never has it.
const API_KEY = import.meta.env.VITE_HF_API_KEY
const hf = API_KEY ? new HfInference(API_KEY) : null

// The model that answers. Open (not "gated") and served by several providers.
const MODEL = 'openai/gpt-oss-20b'

// The five surfaces. Change ALL FIVE to fit your niche.
const PAGE_TITLE = 'JagTrack AI Chat'                       // 1. browser tab title
const HEADING = 'AI Chat Assistant'                          // 2. heading on the page
const PROMPT_TEMPLATE = 'Help me make a study plan for my next test.' // 3. suggested prompt
const WELCOME = 'Hi! Ask me anything about your classes.'    // 4. welcome message
const SYSTEM_PROMPT =                                        // 5. the most important one
  'You are a helpful AI assistant for students. Provide clear, accurate, and educational responses.'

function AIChatPage() {
  // Everything said so far, so the AI remembers the conversation
  const [history, setHistory] = useState([{ role: 'system', content: SYSTEM_PROMPT }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const displayRef = useRef(null)

  // Set the tab title while this page is showing, and put the old one back after
  useEffect(() => {
    const oldTitle = document.title
    document.title = PAGE_TITLE
    return () => { document.title = oldTitle }
  }, [])

  // Keep the newest message in view
  useEffect(() => {
    if (displayRef.current) displayRef.current.scrollTop = displayRef.current.scrollHeight
  }, [history, loading])

  async function sendMessage() {
    const text = input.trim()
    if (!text || loading || !hf) return

    const withUser = [...history, { role: 'user', content: text }]
    setHistory(withUser)
    setInput('')
    setError('')
    setLoading(true)

    try {
      let reply = ''
      const stream = hf.chatCompletionStream({ model: MODEL, messages: withUser, max_tokens: 500 })

      // The answer arrives a few words at a time, so show each piece as it lands
      for await (const chunk of stream) {
        const piece = chunk.choices?.[0]?.delta?.content
        if (piece) {
          reply += piece
          setHistory([...withUser, { role: 'assistant', content: reply }])
        }
      }
      if (!reply) setError('No answer came back. Try again.')
    } catch (err) {
      console.error('Error:', err)
      setError('Sorry, there was an error. Open the console (F12) to see what it says.')
    } finally {
      setLoading(false)
    }
  }

  // Don't show the system prompt as a chat bubble
  const messages = history.filter((m) => m.role !== 'system')

  return (
    <Container size="md" py="xl">
      <Title order={2} ta="center" mb="md">{HEADING}</Title>

      {!hf && (
        <Paper withBorder p="md" mb="md" radius="md">
          <Text>
            This chat runs on my own computer with my own Hugging Face key, so it is turned off
            on the live site. Ask me for a demo!
          </Text>
        </Paper>
      )}

      <Paper withBorder radius="md" p="md" className="chat-display" ref={displayRef}>
        {messages.length === 0 && <Text c="dimmed">{WELCOME}</Text>}
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.role === 'user' ? 'user-message' : 'ai-message'}`}>
            {m.content}
          </div>
        ))}
        {loading && (
          <Group gap="xs">
            <Loader size="xs" />
            <Text size="sm" c="dimmed">Thinking...</Text>
          </Group>
        )}
        {error && <Text c="red" size="sm">{error}</Text>}
      </Paper>

      <Button variant="subtle" mt="sm" onClick={() => setInput(PROMPT_TEMPLATE)} disabled={!hf}>
        {PROMPT_TEMPLATE}
      </Button>

      <Group mt="sm" align="flex-end">
        <Textarea
          style={{ flex: 1 }}
          value={input}
          onChange={(e) => setInput(e.currentTarget.value)}
          onKeyDown={(e) => {
            // Enter sends, Shift+Enter starts a new line
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              sendMessage()
            }
          }}
          placeholder="Type your message..."
          autosize
          minRows={1}
          maxRows={4}
          disabled={!hf}
        />
        <Button onClick={sendMessage} disabled={loading || !hf}>Send</Button>
      </Group>
    </Container>
  )
}

export default AIChatPage
