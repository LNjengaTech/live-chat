#!/bin/bash

# Chatx Quick Setup Script
# Run this script from the root directory of your project

echo "🚀 Setting up Chatx Chat Application..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Check if directories exist
if [ ! -d "server" ] || [ ! -d "client" ]; then
    print_error "Please run this script from the root directory containing server/ and client/ folders"
    exit 1
fi

# server Setup
print_info "Setting up server..."
cd server

# Install server dependencies
print_info "Installing server dependencies..."
npm install

# Add multer if not present
print_info "Ensuring multer is installed..."
npm install multer --save

# Create uploads directory
if [ ! -d "uploads" ]; then
    print_info "Creating uploads directory..."
    mkdir uploads
    print_success "uploads/ directory created"
else
    print_success "uploads/ directory already exists"
fi

# Check for .env file
if [ ! -f ".env" ]; then
    print_error ".env file not found in server/"
    print_info "Please create server/.env with the following variables:"
    echo ""
    echo "MONGO_URI=your_mongodb_connection_string"
    echo "JWT_SECRET=your_super_secret_jwt_key"
    echo "PORT=5000"
    echo "NODE_ENV=development"
    echo "CLIENT_URL=http://localhost:5173"
    echo ""
else
    print_success "server .env file found"
fi

cd ..

# Frontend Setup
print_info "Setting up frontend..."
cd client

# Install frontend dependencies
print_info "Installing frontend dependencies..."
npm install

# Check for .env file
if [ ! -f ".env" ]; then
    print_info "Creating frontend .env file..."
    echo "VITE_API_URL=http://localhost:5000" > .env
    print_success "Frontend .env file created"
else
    print_success "Frontend .env file already exists"
fi

cd ..

# Final instructions
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
print_success "Setup complete!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
print_info "To start the application:"
echo ""
echo "  1. Start server (Terminal 1):"
echo "     cd server"
echo "     npm run dev"
echo ""
echo "  2. Start Frontend (Terminal 2):"
echo "     cd client"
echo "     npm run dev"
echo ""
print_info "Important: Make sure MongoDB is running!"
echo ""
print_info "Access the application at: http://localhost:5173"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ============================================================================
# FILE CHECKLIST - Copy this section to a separate file: FILE_CHECKLIST.md
# ============================================================================

cat > FILE_CHECKLIST.md << 'EOL'
# 📋 Complete File Checklist

## server Files

### Root Level
- [x] `server.js` - Main server file (UPDATED)
- [x] `.env` - Environment variables
- [x] `package.json` - Dependencies (add multer)
- [x] `uploads/` - Directory for profile pictures (NEW)

### /controllers
- [x] `auth.controller.js` - Authentication logic
- [x] `message.controller.js` - Message CRUD + DELETE (UPDATED)
- [x] `user.controller.js` - User operations + profile update (UPDATED)

### /models
- [x] `userModel.js` - User schema
- [x] `messageModel.js` - Message schema
- [x] `conversationModel.js` - Conversation schema

### /routes
- [x] `auth.routes.js` - Auth endpoints
- [x] `message.routes.js` - Message endpoints + DELETE (UPDATED)
- [x] `user.routes.js` - User endpoints + multer (UPDATED)

### /socket
- [x] `socket.js` - Socket.IO configuration

### /middleware
- [x] `protectRoute.js` - JWT verification

### /config
- [x] `db.js` - MongoDB connection

---

## Frontend Files

### Root Level
- [x] `index.html`
- [x] `vite.config.js`
- [x] `tailwind.config.js`
- [x] `.env` - Environment variables
- [x] `package.json` - Dependencies

### /src
- [x] `main.jsx` - Entry point
- [x] `App.jsx` - Main app component (UPDATED)
- [x] `index.css` - Global styles (ENHANCED)

### /src/components/messages
- [x] `MessageBubble.jsx` - Individual message (UPDATED - delete feature)
- [x] `MessageContainer.jsx` - Chat window (UPDATED)
- [x] `MessageInput.jsx` - Input field (UPDATED)
- [x] `Messages.jsx` - Message list (UPDATED)

### /src/components/sidebar
- [x] `Conversation.jsx` - Single conversation item (UPDATED)
- [x] `Conversations.jsx` - Conversation list (UPDATED)
- [x] `SearchInput.jsx` - Search functionality (UPDATED)
- [x] `Sidebar.jsx` - Main sidebar (UPDATED - logout button)

### /src/components (NEW)
- [x] `ProfileModal.jsx` - Profile picture upload modal (NEW)

### /src/context
- [x] `SocketContext.jsx` - Socket.IO context (UPDATED)

### /src/hooks
- [x] `useGetConversations.js` - Fetch users (UPDATED)
- [x] `useGetMessages.js` - Fetch messages (UPDATED - fixed refresh issue)
- [x] `useListenMessages.js` - Socket listeners (UPDATED - fixed read receipts)
- [x] `useLogin.js` - Login logic (UPDATED)
- [x] `useLogout.js` - Logout logic (NEW)
- [x] `useSendMessage.js` - Send message (UPDATED)
- [x] `useSignup.js` - Signup logic (UPDATED)
- [x] `useTheme.js` - Theme toggle
- [x] `useDeleteMessage.js` - Delete message (NEW)
- [x] `useUpdateProfile.js` - Profile update (NEW)

### /src/pages
- [x] `Home.jsx` - Main chat page (UPDATED)
- [x] `Login.jsx` - Login page (UPDATED)
- [x] `SignUp.jsx` - Signup page (UPDATED)

### /src/store
- [x] `useAuthStore.js` - Auth state (UPDATED)
- [x] `useConversation.js` - Conversation state (UPDATED)

### /src/utils (NEW)
- [x] `api.js` - API configuration utility (NEW)

### /src/assets
- [x] `avatar.png` - Default avatar (if you have one)

---

## Key Updates Summary

### Files with Major Changes ⚠️
1. `utils/api.js` - NEW centralized API handler
2. `hooks/useGetMessages.js` - Fixed refresh issue
3. `hooks/useListenMessages.js` - Fixed read receipts
4. `store/useAuthStore.js` - Added profile update
5. `store/useConversation.js` - Better state management
6. `components/messages/MessageBubble.jsx` - Delete functionality
7. `components/sidebar/Sidebar.jsx` - Settings & logout
8. `controllers/message.controller.js` - Delete endpoint
9. `controllers/user.controller.js` - Profile upload
10. `routes/user.routes.js` - Multer middleware

### New Files ✨
1. `components/ProfileModal.jsx`
2. `hooks/useDeleteMessage.js`
3. `hooks/useLogout.js`
4. `hooks/useUpdateProfile.js`
5. `utils/api.js`
6. `server/uploads/` directory

### Files with Minor Changes 🔧
- All component files: Better error handling, loading states
- All hook files: Using new API utility
- All page files: Enhanced UI/UX
- `index.css`: Better dark mode support

---

## Verification Steps

### server
```bash
cd server
npm install
# Check if multer is in package.json
cat package.json | grep multer
# Check if uploads directory exists
ls -la | grep uploads
# Check .env file
cat .env
```

### Frontend
```bash
cd client
npm install
# Check .env file
cat .env
# Verify all components exist
ls src/components/
ls src/hooks/
ls src/store/
ls src/utils/
```

---

## Missing Files?

If any files are missing, refer to the artifacts provided:
1. `zustand_stores` - Store files
2. `api_config` - API utility
3. `updated_hooks` - All hooks
4. `updated_socket_context` - Socket context
5. `message_components` - Message components
6. `sidebar_components` - Sidebar components
7. `profile_modal` - Profile modal
8. `auth_pages` - Login/Signup pages
9. `server_updates` - server changes
10. `updated_app_and_styles` - App.jsx and styles

---

**Last Updated**: December 18, 2024
EOL

print_success "FILE_CHECKLIST.md created!"
echo ""
print_info "Check FILE_CHECKLIST.md for a complete list of all files and changes"