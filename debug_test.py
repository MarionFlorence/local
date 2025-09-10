#!/usr/bin/env python3
"""
Debug test to check what's happening with dream creation and retrieval
"""

import requests
import json

BASE_URL = "https://wishful-moon.preview.emergentagent.com/api"

# Create a dream
dream_data = {
    "title": "Debug Test Dream",
    "description": "Testing ID storage",
    "category": "test",
    "creatorUserId": "debug_user",
    "creatorUsername": "debuguser",
    "items": []
}

print("Creating dream...")
response = requests.post(f"{BASE_URL}/collaborative-dreams", json=dream_data)
print(f"Create response status: {response.status_code}")
if response.status_code == 200:
    dream = response.json()
    print(f"Created dream ID: {dream['id']}")
    print(f"Dream data: {json.dumps(dream, indent=2)}")
    
    # Try to get all dreams
    print("\nGetting all dreams...")
    response = requests.get(f"{BASE_URL}/collaborative-dreams")
    print(f"Get all response status: {response.status_code}")
    if response.status_code == 200:
        dreams = response.json()
        print(f"Found {len(dreams)} dreams")
        for d in dreams:
            print(f"  - ID: {d['id']}, Title: {d['title']}")
    
    # Try to get specific dream
    print(f"\nGetting specific dream with ID: {dream['id']}")
    response = requests.get(f"{BASE_URL}/collaborative-dreams/{dream['id']}")
    print(f"Get specific response status: {response.status_code}")
    if response.status_code != 200:
        print(f"Error: {response.text}")
else:
    print(f"Error creating dream: {response.text}")