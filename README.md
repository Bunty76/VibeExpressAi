# VibeExpress AI ✨

A web app where users enter a message, and AI enhances or transforms it in different ways based on selected feature modes.

## 🧠 Core Concept

VibeExpress AI allows you to instantly change the tone and style of your messages using advanced AI models. Whether you want to sound more Gen Z, add a playful roast, or simply sprinkle in the perfect emojis, we've got you covered!

## 🛠️ Tech Stack

### 🎨 Frontend

- Next.js (SSR + Routing)
- Tailwind CSS (Modern UI styling)
- Framer Motion (Smooth animations)
- Lucide React (Icons)

### ⚙️ Backend

- Next.js API Routes

### 🤖 AI / NLP Layer

- open router AI Models
- Custom Prompt Engineering for distinct transformation modes

---

## 🚀 Features

### 💀🔥 1. Gen Z Mode

Converts text into Gen Z internet slang and tone.

- **Input:** "I am very tired today"
- **Output:** "bro i’m actually cooked 💀 today drained me fr 😭🔥"

### 😂 2. Roast Mode

Turns the message into a funny, playful roast without being offensive.

- **Input:** "I study every day"
- **Output:** "Studies every day but still forgets what was on the first page 😭📚"

### ✨ 3. Just Add Emoji Mode

Keeps your original message but enhances it with emojis based on an intensity slider (1 to 10).

### 📖 4. Message Decoder

Explains slang, abbreviations, and Gen Z internet language so you're never out of the loop.

- **Input:** "ngl this is fire 🔥 fr"
- **Decoder shows:**
  - ngl = not gonna lie
  - fire = very good / amazing
  - fr = for real

## 📋 Extra Tools

- **Copy Text:** Instantly copy your generated message.
- **Regenerate:** Didn't like the first output? Try again!
- **Mode Switching:** Easily switch between different AI transformation modes.

---

## 💻 Running Locally

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file with your Google Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.
