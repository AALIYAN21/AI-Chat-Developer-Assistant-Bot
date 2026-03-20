# Node.js Gemini Developer Chatbot

A developer-focused dark-theme chat UI that uses Google Gemini API (via `@google/genai`) to provide code help and natural language developer support. 

## Features

- Express web server for fast local hosting
- UI styled for developers, dark mode aesthetics
- Gemini `gemini-2.5-flash` model through `@google/genai`
- History-based conversation flow with local client message buffering
- Maximum output token support (up to 8192 tokens)

## Quick start

1. Clone or download this repository.
2. Install dependencies:

```bash
npm install
```

3. Add API key in `.env`:

```env
GEMINI_API_KEY=your-gemini-api-key
```

4. Start server:

```bash
npm start
```

5. Open in browser:

```
http://localhost:3000
```

## Project structure

- `index.js` - Express server + Gemini API endpoint (`/api/chat`)
- `public/index.html` - Web chat UI
- `public/styles.css` - Dark developer theme styles
- `public/app.js` - Browser-side send/post handling and message rendering
- `.env` - Store `GEMINI_API_KEY`

## Usage

- Type a developer question in input and press Send.
- Uses `POST /api/chat` to send `messages` to Gemini and show response.
- Supports casual chat and code-related prompts.

## API

### `POST /api/chat`

Request body:

```json
{
  "messages": [
    { "role": "user", "text": "Tell me about Node.js streams." }
  ]
}
```

Success response:

```json
{
  "reply": "...",
  "model": "gemini-2.5-flash"
}
```

## Tips

- Keep `.env` secret, never check it into git.
- For heavy usage, verify Gemini API quota and billing.
- Change the model name in `index.js` to any available Gemini variant (`gemini-2.0-flash`, `gemini-2.1-mini`, etc.)

## License

MIT
