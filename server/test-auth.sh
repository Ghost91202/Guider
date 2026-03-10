#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Testing Guider Authentication & APIs ===${NC}\n"

# Test 1: Login as Candidate
echo -e "${BLUE}1. Candidate Login${NC}"
CANDIDATE_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"emailOrPhone": "karansharma8543@gmail.com", "password": "123456789"}')

CANDIDATE_TOKEN=$(echo "$CANDIDATE_RESPONSE" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
if [ -n "$CANDIDATE_TOKEN" ]; then
  echo -e "${GREEN}✅ Candidate login successful${NC}"
  echo "   Token: ${CANDIDATE_TOKEN:0:50}..."
else
  echo -e "${RED}❌ Candidate login failed${NC}"
  echo "$CANDIDATE_RESPONSE"
fi

# Test 2: Login as Recruiter
echo -e "\n${BLUE}2. Recruiter Login${NC}"
RECRUITER_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"emailOrPhone": "karan.recruiter@example.com", "password": "123456789"}')

RECRUITER_TOKEN=$(echo "$RECRUITER_RESPONSE" | grep -o '"token":"[^"]*"' | cut -d'"' -f4)
if [ -n "$RECRUITER_TOKEN" ]; then
  echo -e "${GREEN}✅ Recruiter login successful${NC}"
  echo "   Token: ${RECRUITER_TOKEN:0:50}..."
else
  echo -e "${RED}❌ Recruiter login failed${NC}"
  echo "$RECRUITER_RESPONSE"
fi

# Test 3: Candidate accessing learning progress
echo -e "\n${BLUE}3. Candidate - Get Learning Progress${NC}"
PROGRESS_RESPONSE=$(curl -s -X GET http://localhost:5000/api/learning/progress \
  -H "Authorization: Bearer $CANDIDATE_TOKEN" \
  -H "Content-Type: application/json")

if echo "$PROGRESS_RESPONSE" | grep -q "Unauthorized\|Invalid"; then
  echo -e "${RED}❌ Learning progress access failed${NC}"
  echo "$PROGRESS_RESPONSE"
else
  echo -e "${GREEN}✅ Learning progress accessible${NC}"
  echo "$PROGRESS_RESPONSE" | head -c 100
  echo "..."
fi

# Test 4: Recruiter accessing jobs
echo -e "\n${BLUE}4. Recruiter - Get My Jobs${NC}"
JOBS_RESPONSE=$(curl -s -X GET http://localhost:5000/api/ats/recruiter/jobs \
  -H "Authorization: Bearer $RECRUITER_TOKEN" \
  -H "Content-Type: application/json")

if echo "$JOBS_RESPONSE" | grep -q "Unauthorized\|Invalid\|Forbidden"; then
  echo -e "${RED}❌ ATS jobs access failed${NC}"
  echo "$JOBS_RESPONSE"
else
  echo -e "${GREEN}✅ ATS jobs accessible${NC}"
  echo "$JOBS_RESPONSE" | head -c 100
  echo "..."
fi

echo -e "\n${GREEN}=== Test Complete ===${NC}"
