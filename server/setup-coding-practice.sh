#!/bin/bash

# Guider Coding Practice Setup & Testing

echo "🚀 Guider Coding Practice Setup"
echo "================================"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this from the server directory"
    exit 1
fi

# Install dependencies if needed
echo "📦 Checking dependencies..."
npm list mongoose > /dev/null 2>&1 || npm install

echo ""
echo "🌱 Seeding test problems into database..."
node seed-test-problems.js

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully seeded problems!"
    echo ""
    echo "📝 Next steps:"
    echo "1. Start the server: npm run dev"
    echo "2. Start the frontend: cd ../client && npm start"
    echo "3. Navigate to /learning-dashboard/practice"
    echo "4. You should see 8+ test problems ready to solve"
    echo ""
    echo "🎯 Test these features:"
    echo "   - Filter problems by difficulty"
    echo "   - Filter by category"
    echo "   - Select a problem and view details"
    echo "   - Write code in the editor"
    echo "   - Run tests to validate solution"
    echo "   - Submit solution"
    echo ""
else
    echo "❌ Failed to seed problems"
    exit 1
fi
