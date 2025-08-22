# 💬 Talkative - Realtime Chat Application

A **MERN Stack** based realtime chat application built with **Socket.io** for seamless frontend-backend communication. Perfect for learning real-time web technologies and WebSocket implementation.

---

## 🚀 Features

- **Real-time messaging** - Instant message delivery using WebSockets
- **Multi-user support** - Multiple users can chat simultaneously
- **Responsive design** - Works on desktop and mobile devices
- **Clean UI** - Modern and intuitive chat interface
- **Connection status** - Shows online/offline status
- **Message timestamps** - Track when messages were sent

---

## 🛠️ Tech Stack

### Frontend
- **React** - UI library for building interactive interfaces
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.io-client** - Real-time bidirectional event-based communication

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for data persistence
- **Socket.io** - Real-time communication library
- **CORS** - Cross-origin resource sharing

---

## 📂 Project Structure

```bash
Talkative/
├── backend/                # Express + MongoDB API
│   ├── config/             # Database & environment configs
│   ├── controllers/        # Business logic for routes
│   ├── models/             # MongoDB models (User, Chat, Message)
│   ├── routes/             # API endpoints
│   ├── server.js           # Express entry point
│   └── package.json        # Backend dependencies
│
├── frontend/               # React + Vite + Tailwind frontend
│   ├── public/             # Static assets
│   ├── src/                # Source code
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # App pages (Login, Signup, Chat)
│   │   ├── store/          # Zustand / Redux store
│   │   ├── App.jsx         # Root component
│   │   └── main.jsx        # React entry point
│   └── package.json        # Frontend dependencies
│
├── .gitignore
├── README.md
└── package.json            # (Optional root config)
```

---

## ⚡ Quick Start

### Prerequisites
- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sambit31/Talkative.git
   cd Talkative
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   npm start
   ```
   The server will start on `http://localhost:5000`

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   The React app will open at `http://localhost:3000`

4. **Start Chatting!**
   - Open multiple browser tabs to test real-time messaging
   - Messages appear instantly across all connected clients

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/talkative
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Create a `.env` file in the `frontend` directory:

```env
VITE_BACKEND_URL=http://localhost:5000
```

### Backend Configuration

The server can be configured in `backend/server.js`:

```javascript
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/talkative";
```

---

## 📱 Usage

### Basic Chat Functionality

1. **Register/Login** - Create an account or login to existing one
2. **Join chat rooms** - Browse available rooms or create new ones
3. **Send messages** - Type in the input field and press Enter or click Send
4. **View messages** - All messages appear in real-time for all connected users
5. **Connection status** - See when users connect and disconnect

### Testing Real-time Features

- Open the app in multiple browser tabs or devices
- Send messages from one tab and watch them appear instantly in others
- Test connection by refreshing pages or closing tabs

---

## 🔌 API & Socket Events

### REST API Endpoints

```bash
POST /api/auth/register     # User registration
POST /api/auth/login        # User login
GET  /api/chats            # Get user's chat rooms
POST /api/chats            # Create new chat room
GET  /api/messages/:chatId # Get chat messages
```

### Socket.io Events

#### Client to Server
- `join_room` - User joins a specific chat room
- `send_message` - Send a new chat message
- `typing` - User is typing indicator
- `stop_typing` - User stopped typing

#### Server to Client  
- `receive_message` - Receive a new chat message
- `user_joined` - New user joined the room
- `user_left` - User left the room
- `typing_indicator` - Show typing status

### Example Usage

```javascript
// Joining a room (Frontend)
socket.emit('join_room', { roomId: '12345', userId: 'user123' });

// Sending a message (Frontend)
socket.emit('send_message', {
  roomId: '12345',
  message: 'Hello everyone!',
  userId: 'user123',
  timestamp: new Date()
});

// Receiving messages (Frontend)
socket.on('receive_message', (data) => {
  setMessages(prev => [...prev, data]);
});
```

---

## 🎨 Features to Add

- **File sharing** - Image and document upload support
- **Emoji reactions** - React to messages with emojis
- **Voice messages** - Record and send audio messages
- **Video calls** - Integrate WebRTC for video communication
- **Message search** - Search through chat history
- **Dark/Light theme** - Toggle between themes
- **Message encryption** - End-to-end encryption
- **Push notifications** - Browser notifications for new messages

---

## 🐛 Troubleshooting

### Common Issues

**Connection refused errors:**
- Ensure backend server is running on the correct port
- Check MongoDB connection and database status
- Verify firewall settings and CORS configuration

**Messages not appearing:**
- Verify Socket.io client and server versions are compatible
- Check browser console for JavaScript errors
- Ensure user is properly authenticated

**Frontend not loading:**
- Confirm Vite development server is running
- Check for npm/yarn dependency issues
- Verify environment variables are set correctly

### Debug Mode

Enable Socket.io debugging:

```bash
# Backend
DEBUG=socket.io:* npm start

# Frontend (in browser console)
localStorage.debug = 'socket.io-client:socket';
```

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow existing code style and structure
- Add comments for complex logic
- Test new features thoroughly
- Update documentation as needed
- Use meaningful commit messages

---


## 🙏 Acknowledgments

- **Socket.io** team for excellent real-time communication library
- **React** and **Vite** communities for comprehensive documentation
- **MongoDB** for flexible NoSQL database solution
- **Tailwind CSS** for utility-first styling approach

---



**⭐ Star this repo if you found it helpful!**
