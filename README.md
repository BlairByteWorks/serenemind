# SereneMind

**An AI-Powered Therapy Platform**

## Overview
Mental health support is increasingly vital in today's fast-paced world, yet accessibility, cost, and privacy concerns often prevent individuals from seeking help. **SereneMind** is a responsive, web-based digital sanctuary designed to provide secure, empathetic, and evidence-based AI-guided conversations. 

The platform offers users a judgment-free zone to articulate their thoughts, prioritizing extreme privacy by requiring no identifiable sign-ups.

## Features

- **Anonymous and Secure:** No demographic data or sign-ups required. Complete privacy for all users.
- **AI-Guided Conversations:** A distraction-free chat interface where an AI companion listens reflectively, utilizing cognitive-behavioral principles.
- **Responsive Design:** A beautiful, calming user interface featuring dynamic greetings, real-time typing indicators, and a responsive layout that works seamlessly across devices.

## Technology Stack

### Frontend (Current Implementation)
- **React.js (Vite)**
- **Tailwind CSS** for styling
- **React Router DOM** for navigation

### Backend (Planned Architecture)
- **Node.js & Express.js:** To serve as a secure RESTful API.
- **Server-Sent Events (SSE):** For real-time, word-by-word AI response streaming.
- **MongoDB:** A flexible, NoSQL database for storing encrypted sessions and messages.

## Getting Started

Currently, the frontend (presentation layer) is developed. Follow these steps to run the client application locally.

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/serenemind.git
   cd serenemind
   ```

2. Navigate to the client directory:
   ```bash
   cd client
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Architecture Overview

SereneMind adopts a modern Client-Server architecture to ensure absolute privacy and robust scalability:
- **Presentation Layer:** The React application managing the user interface.
- **Application Logic Layer (Backend):** A Node.js intermediary ensuring API keys for the AI are never exposed to the client.
- **Data Persistence Layer:** MongoDB for storing anonymous user sessions and encrypted chat history. 

All message content is designed to be encrypted at the application level (AES-256) before insertion into the database, with Time-To-Live (TTL) indexes supporting "Ephemeral Chats."
