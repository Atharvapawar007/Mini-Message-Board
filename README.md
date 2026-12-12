# Mini Message Board

A small message board built with **Node.js**, **Express 5**, and **EJS**. It has a dark-themed inbox, a page for posting new messages, and server-rendered navigation.

## Features

- View all messages on the home page (`/`).
- Open an individual message on its own details page (`/messages/:messageId`).
- Open the new-message form (`/new`).
- Submit a message with a name and message body.
- Validate required fields and enforce input length limits.
- Redirect to the home page after a successful post (Post/Redirect/Get).
- Responsive dark UI and an active state for the current navigation link.
- A custom 404 page.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

1. Open a terminal in the project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Or start it normally:

   ```bash
   npm start
   ```

4. Visit <http://localhost:5000>.

You can change the port with the `PORT` environment variable.

## Project structure

```text
Mini Message Board/
├── app.js
├── controllers/
│   └── newMessageController.js
├── models/
│   └── messages.js
├── public/
│   ├── form.css
│   └── styles.css
├── routes/
│   ├── indexRouter.js
│   └── newMessageRouter.js
├── views/
│   ├── 404.ejs
│   ├── form.ejs
│   └── message.ejs
│   └── index.ejs
├── package.json
└── README.md
```

## Note about storage

Messages are currently stored in an in-memory JavaScript array in `models/messages.js`. New messages appear immediately, but they are lost when the server restarts. Add a database (such as PostgreSQL or SQLite) if you want persistent storage.
