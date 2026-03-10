#!/bin/bash

# Simple test script for recruiter registration fix
# Run: bash test-recruiter-fix.sh

echo "======================================"
echo "Testing Recruiter Role Independence"
echo "======================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# Change to server directory
cd "$(dirname "$0")/server" || exit 1

echo "✅ Running test..."
echo ""

node test-recruiter-registration.js

if [ $? -eq 0 ]; then
  echo ""
  echo -e "${GREEN}✅ SUCCESS: Recruiter role fix is working!${NC}"
  echo ""
  echo "Next step: Start server and test via API"
  echo "  npm run dev"
  echo ""
  echo "Then register a recruiter via curl or frontend"
else
  echo ""
  echo -e "${RED}❌ FAILED: Check error messages above${NC}"
  exit 1
fi
