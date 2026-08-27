#!/bin/bash

echo "========================================="
echo "CommunityHub API Test Suite"
echo "========================================="

BASE_URL="http://localhost:3000/api"
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Test 1: Health Check
echo -e "\n${YELLOW}1. Health Check${NC}"
curl -s $BASE_URL/health | jq '.'

# Test 2: API Info
echo -e "\n${YELLOW}2. API Info${NC}"
curl -s $BASE_URL | jq '.'

# Test 3: Register User
echo -e "\n${YELLOW}3. Register User${NC}"
REGISTER_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123","firstName":"Test","lastName":"User"}')

echo $REGISTER_RESPONSE | jq '.'

# Extract token
TOKEN=$(echo $REGISTER_RESPONSE | jq -r '.token')

if [ "$TOKEN" != "null" ] && [ "$TOKEN" != "" ]; then
    echo -e "${GREEN}✅ Token received${NC}"
else
    echo -e "${RED}❌ No token received${NC}"
    # Try login instead
    echo -e "\n${YELLOW}Trying login...${NC}"
    LOGIN_RESPONSE=$(curl -s -X POST $BASE_URL/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"test@example.com","password":"password123"}')
    
    TOKEN=$(echo $LOGIN_RESPONSE | jq -r '.token')
    echo $LOGIN_RESPONSE | jq '.'
fi

# Test 4: Get Current User
if [ "$TOKEN" != "null" ] && [ "$TOKEN" != "" ]; then
    echo -e "\n${YELLOW}4. Get Current User${NC}"
    curl -s -X GET $BASE_URL/auth/me \
      -H "Authorization: Bearer $TOKEN" | jq '.'
    
    # Test 5: Create Post
    echo -e "\n${YELLOW}5. Create Post${NC}"
    POST_RESPONSE=$(curl -s -X POST $BASE_URL/posts \
      -H "Content-Type: application/json" \
      -H "Authorization: Bearer $TOKEN" \
      -d '{"title":"Test Post","content":"This is a test post","tags":["test","api"]}')
    
    echo $POST_RESPONSE | jq '.'
    
    # Extract post ID
    POST_ID=$(echo $POST_RESPONSE | jq -r '.post._id')
    
    # Test 6: Get All Posts
    echo -e "\n${YELLOW}6. Get All Posts${NC}"
    curl -s $BASE_URL/posts | jq '.count'
    
    # Test 7: Like Post
    if [ "$POST_ID" != "null" ] && [ "$POST_ID" != "" ]; then
        echo -e "\n${YELLOW}7. Like Post${NC}"
        curl -s -X PATCH $BASE_URL/posts/$POST_ID/like \
          -H "Authorization: Bearer $TOKEN" | jq '.'
        
        echo -e "\n${YELLOW}8. Get Single Post${NC}"
        curl -s $BASE_URL/posts/$POST_ID | jq '.post.title'
    fi
else
    echo -e "${RED}❌ Authentication failed. Skipping protected tests.${NC}"
fi

echo -e "\n${GREEN}✅ API Test Complete!${NC}"
