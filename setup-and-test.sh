#!/bin/bash

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║     GUIDER CODING PRACTICE - COMPLETE SETUP & TEST            ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Configuration
BACKEND_PORT=5000
FRONTEND_PORT=3000
MONGO_URL="mongodb://127.0.0.1:27017/guider"

# Function to print status
status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

# Function to print success
success() {
    echo -e "${GREEN}[✓]${NC} $1"
}

# Function to print error
error() {
    echo -e "${RED}[✗]${NC} $1"
}

# Function to print warning
warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

# Check if we're in the right directory
status "Checking directory structure..."
if [ ! -f "server/package.json" ]; then
    error "package.json not found in server/"
    error "Run this script from the root Guider directory"
    exit 1
fi
success "Found Guider project structure"

# Check dependencies
status "Checking for required tools..."

# Check Node
if ! command -v node &> /dev/null; then
    error "Node.js not found. Please install Node.js"
    exit 1
fi
NODE_VERSION=$(node -v)
success "Node.js found: $NODE_VERSION"

# Check npm
if ! command -v npm &> /dev/null; then
    error "npm not found"
    exit 1
fi
NPM_VERSION=$(npm -v)
success "npm found: $NPM_VERSION"

# Check MongoDB
status "Checking MongoDB connection..."
if command -v mongosh &> /dev/null; then
    if mongosh --eval "db.version();" > /dev/null 2>&1; then
        success "MongoDB is running"
    else
        warning "MongoDB is installed but not running"
        warning "Start MongoDB with: mongod"
    fi
elif command -v mongo &> /dev/null; then
    warning "Found mongo CLI (legacy) instead of mongosh"
else
    warning "MongoDB CLI tools not found in PATH"
    warning "But MongoDB might still be running"
fi

# Step 1: Install dependencies
echo ""
status "Step 1: Installing dependencies..."
cd server
if [ ! -d "node_modules" ]; then
    npm install > /dev/null 2>&1
    success "Backend dependencies installed"
else
    success "Backend dependencies already installed"
fi

# Step 2: Seed problems
echo ""
status "Step 2: Seeding test problems..."
if node seed-test-problems.js; then
    success "Test problems seeded successfully!"
else
    error "Failed to seed problems"
    warning "Make sure MongoDB is running"
    exit 1
fi

# Step 3: Check if backend can start
echo ""
status "Step 3: Checking backend configuration..."
if [ -f ".env" ] || [ -f "../.env" ]; then
    success "Environment file found"
elif [ -f "example.env" ]; then
    warning "No .env found, but example.env exists"
    warning "Copy it: cp example.env .env"
fi

# Step 4: Frontend setup
echo ""
status "Step 4: Checking frontend setup..."
cd ../client
if [ ! -d "node_modules" ]; then
    npm install > /dev/null 2>&1
    success "Frontend dependencies installed"
else
    success "Frontend dependencies already installed"
fi

# Display next steps
echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║              ✓ SETUP COMPLETE - NEXT STEPS                     ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════════════════════╝${NC}"

echo ""
echo -e "${BLUE}Step 1: Start Backend${NC} (Terminal 1)"
echo "  cd server"
echo "  npm run dev"
echo "  Wait for: 'Server running on port 5000'"
echo ""

echo -e "${BLUE}Step 2: Start Frontend${NC} (Terminal 2)"
echo "  cd client"
echo "  npm start"
echo "  Browser will open automatically"
echo ""

echo -e "${BLUE}Step 3: Test the Module${NC} (Browser)"
echo "  1. Login to the application"
echo "  2. Go to: /learning-dashboard/practice"
echo "  3. You should see 8 test problems"
echo ""

echo -e "${BLUE}Step 4: Test a Problem${NC}"
echo "  1. Select 'Two Sum' problem (Easy)"
echo "  2. Read the description"
echo "  3. Write some code in the editor"
echo "  4. Click 'Run Code' to test"
echo "  5. Click 'Submit' when ready"
echo ""

# API Testing
echo -e "${BLUE}Step 5: Test Backend API${NC} (Optional - Terminal 3)"
echo ""
echo "  # Get all problems:"
echo "  curl 'http://localhost:5000/api/coding-practice/problems?limit=5'"
echo ""
echo "  # Get a specific problem (replace PROBLEM_ID):"
echo "  curl 'http://localhost:5000/api/coding-practice/problems/PROBLEM_ID'"
echo ""

# Features
echo ""
echo -e "${GREEN}✓ Available Features:${NC}"
echo "  ✓ 8 test problems (Easy & Medium)"
echo "  ✓ Code editor with 6 languages"
echo "  ✓ Test execution engine"
echo "  ✓ Real-time feedback"
echo "  ✓ Problem filtering"
echo "  ✓ Progress tracking"
echo "  ✓ Leaderboard"
echo ""

# Troubleshooting
echo -e "${YELLOW}⚠ Troubleshooting:${NC}"
echo "  If problems don't show:"
echo "    1. Check MongoDB is running: mongosh"
echo "    2. Re-seed: node server/seed-test-problems.js"
echo "    3. Backend logs for errors"
echo ""
echo "  If editor doesn't work:"
echo "    1. Hard refresh: Ctrl+Shift+R (Cmd+Shift+R on Mac)"
echo "    2. Check browser console for errors (F12)"
echo "    3. Check Network tab for failed requests"
echo ""
echo "  If port is already in use:"
echo "    1. Find process: lsof -i :5000"
echo "    2. Kill it: kill -9 [PID]"
echo ""

# Documentation
echo ""
echo -e "${BLUE}📚 Documentation:${NC}"
echo "  - Setup Guide: CODING_PRACTICE_IMPLEMENTATION_GUIDE.md"
echo "  - Testing Guide: CODING_PRACTICE_TESTING_GUIDE.md"
echo "  - Troubleshooting: EDITOR_TROUBLESHOOTING.md"
echo ""

echo -e "${GREEN}✓ Setup complete! Follow the steps above to start.${NC}"
echo ""
