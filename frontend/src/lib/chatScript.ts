// Simple canned-response script for local demo chatbot
export function getBotResponse(message: string): string {
  const m = message.trim().toLowerCase()

  if (!m) return "Hi — I'm your demo assistant. Ask me about resume tips or say 'help'."

  if (m.includes('hello') || m.includes('hi') || m.includes('hey')) {
    return 'Hello! I can help with resume tips, interview prep, or summarize your resume. What would you like to do?'
  }

  if (m.includes('resume')) {
    return "I can analyze your resume for grammar, impact, and keywords. Use the 'Analyze Resume' flow to upload a PDF, or ask me for tips (e.g. 'make my bullets more action-oriented')."
  }

  if (m.includes('interview')) {
    return 'For interview prep, tell me the job title and your experience. I can produce common questions and suggested answers.'
  }

  if (m.includes('help')) {
    return "Try asking: 'How can I improve my resume?', 'Give me 3 bullet suggestions for a software engineer resume', or 'Mock interview me for a frontend role'."
  }

  if (m.includes('thanks') || m.includes('thank')) {
    return 'You\'re welcome — happy to help!'
  }

  // small heuristics: if user asks for rewrites
  if (m.startsWith('rewrite') || m.includes('rewrite') || m.includes('improve')) {
    return "Sure — send me a bullet or sentence and I'll rewrite it to be more action-oriented and measurable. (Demo mode: I'll prefix with 'Rewritten:')"
  }

  // default fallback
  return "I'm a demo chatbot. I don't have live AI enabled here, but I can respond with canned tips. Ask 'help' for example prompts."
}
