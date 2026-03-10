#!/bin/bash

echo "🔍 ATS 403 Error Diagnostic"
echo "==================================="
echo ""

# Check mongo connection
echo "1️⃣  Checking MongoDB connection..."
mongostat --count=1 > /dev/null 2>&1
if [ $? -eq 0 ]; then
  echo "   ✅ MongoDB is running"
else
  echo "   ❌ MongoDB is NOT running"
  echo "     Start MongoDB with: mongod"
  exit 1
fi

echo ""
echo "2️⃣  Checking server status..."

# Try to hit the health endpoint
HEALTH=$(curl -s http://localhost:5000/health)
if [[ $HEALTH == *"Server is running"* ]]; then
  echo "   ✅ Server is running on http://localhost:5000"
else
  echo "   ❌ Server is NOT running"
  echo "     Start server with: npm run dev"
  exit 1
fi

echo ""
echo "3️⃣  Next steps to fix 403 error:"
echo ""
echo "   a) Get your token from browser:"
echo "      • Open DevTools (F12)"
echo "      • Go to Console tab"
echo "      • Run: localStorage.getItem('token')"
echo "      • Copy the token"
echo ""
echo "   b) Debug the token:"
echo "      cd /Users/xom/Documents/Projects/Guider/server"
echo "      node debug-auth.js 'YOUR_COPIED_TOKEN_HERE'"
echo ""
echo "   c) If role is 'jobseeker', update it:"
echo "      node fix-recruiter-role.js"
echo ""
echo "   d) Test the fix:"
echo "      • Log out (or clear localStorage)"
echo "      • Log back in"
echo "      • Try accessing ATS again"
echo ""
echo "4️⃣  Test endpoint (requires valid token):"
echo "      curl -H 'Authorization: Bearer TOKEN' http://localhost:5000/api/ats/test-auth"
echo ""
echo "5️⃣  Check server logs for detailed errors:"
echo "      Look at the terminal running 'npm run dev'"
echo ""
