#!/bin/bash
# Quick Start Script for Guider Job Portal v2.0

echo "🚀 Guider Job Portal - Quick Start"
echo "=================================="
echo ""

# Check if Node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Check if MongoDB is running
echo "Checking MongoDB connection..."
if ! command -v mongosh &> /dev/null && ! command -v mongo &> /dev/null; then
    echo "⚠️  MongoDB CLI not found. Make sure MongoDB is running on localhost:27017"
else
    echo "✅ MongoDB tools found"
fi

echo ""
echo "📦 Installing Dependencies..."
echo ""

# Install server dependencies
echo "Installing server dependencies..."
cd server
npm install
if [ $? -eq 0 ]; then
    echo "✅ Server dependencies installed"
else
    echo "❌ Failed to install server dependencies"
    exit 1
fi

echo ""

# Install client dependencies
echo "Installing client dependencies..."
cd ../client
npm install
if [ $? -eq 0 ]; then
    echo "✅ Client dependencies installed"
else
    echo "❌ Failed to install client dependencies"
    exit 1
fi

echo ""
echo "🌱 Generating Test Data..."
echo ""

cd ../server
npm run seed

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Test data generated successfully!"
    echo ""
    echo "🎉 Setup Complete!"
    echo ""
    echo "📝 Next Steps:"
    echo "============="
    echo ""
    echo "1. Start Backend (Terminal 1):"
    echo "   cd server"
    echo "   npm start"
    echo ""
    echo "2. Start Frontend (Terminal 2):"
    echo "   cd client"
    echo "   npm start"
    echo ""
    echo "3. Login Credentials:"
    echo "   -------------------"
    echo ""
    echo "   Recruiter:"
    echo "   📧 Email: sarah.recruiter@techcorp.example.com"
    echo "   🔐 Password: Password123"
    echo ""
    echo "   Candidate:"
    echo "   📧 Email: candidate1@example.com"
    echo "   🔐 Password: Password123"
    echo ""
    echo "4. Test Features:"
    echo "   ✨ Login as recruiter → /search-candidates → Find & rate candidates"
    echo "   ✨ Login as candidate → /job-tracker → Track your applications"
    echo ""
    echo "📚 Documentation:"
    echo "  - FEATURES_UPDATE.md - Complete feature documentation"
    echo "  - QUICK_TEST_GUIDE.md - Testing scenarios"
    echo "  - IMPLEMENTATION_SUMMARY.md - Overview of changes"
    echo ""
    echo "🌐 Access:"
    echo "  Frontend: http://localhost:3000"
    echo "  Backend:  http://localhost:5000"
    echo ""
else
    echo "❌ Failed to generate test data"
    exit 1
fi
