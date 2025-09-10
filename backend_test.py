#!/usr/bin/env python3
"""
Backend API Testing for Collaborative Dreams Feature
Tests all collaborative dreams endpoints with realistic data
"""

import requests
import json
import uuid
from datetime import datetime
import base64
import io
from PIL import Image
import os

# Backend URL from frontend/.env
BASE_URL = "https://wishful-moon.preview.emergentagent.com/api"

class CollaborativeDreamsAPITester:
    def __init__(self):
        self.session = requests.Session()
        self.test_data = {}
        self.results = []
        
    def log_result(self, test_name, success, message, response_data=None):
        """Log test result"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        self.results.append({
            "test": test_name,
            "success": success,
            "message": message,
            "response_data": response_data
        })
        
    def test_health_check(self):
        """Test GET /api/ endpoint"""
        try:
            response = self.session.get(f"{BASE_URL}/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Collaborative Dreams" in data["message"]:
                    self.log_result("Health Check", True, f"Server is running: {data['message']}")
                    return True
                else:
                    self.log_result("Health Check", False, f"Unexpected response: {data}")
                    return False
            else:
                self.log_result("Health Check", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Health Check", False, f"Connection error: {str(e)}")
            return False
    
    def test_create_collaborative_dream(self):
        """Test POST /api/collaborative-dreams"""
        dream_data = {
            "title": "Подорож до Карпат",
            "description": "Планування нашої мрійної подорожі до українських Карпат",
            "category": "travel",
            "isPublic": True,
            "creatorUserId": "ukraine_user123",
            "creatorUsername": "ukrainian_dreamer",
            "items": [
                {
                    "name": "Автобусні квитки",
                    "description": "Квитки на автобус до Карпат для 4 осіб",
                    "price": 800.0,
                    "image": "https://example.com/bus-tickets.jpg",
                    "priority": "high"
                },
                {
                    "name": "Готель у горах",
                    "description": "3-денне проживання в готелі з видом на гори",
                    "price": 1200.0,
                    "image": "https://example.com/mountain-hotel.jpg",
                    "priority": "high"
                }
            ]
        }
        
        try:
            response = self.session.post(
                f"{BASE_URL}/collaborative-dreams",
                json=dream_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if "id" in data and data["title"] == dream_data["title"]:
                    self.test_data["dream_id"] = data["id"]
                    self.test_data["dream_data"] = data
                    self.log_result("Create Collaborative Dream", True, 
                                  f"Dream created with ID: {data['id']}, Total Value: ${data['totalValue']}")
                    return True
                else:
                    self.log_result("Create Collaborative Dream", False, f"Invalid response structure: {data}")
                    return False
            else:
                self.log_result("Create Collaborative Dream", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Create Collaborative Dream", False, f"Error: {str(e)}")
            return False
    
    def test_get_all_dreams(self):
        """Test GET /api/collaborative-dreams"""
        try:
            response = self.session.get(f"{BASE_URL}/collaborative-dreams")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    found_dream = any(dream.get("id") == self.test_data.get("dream_id") for dream in data)
                    if found_dream:
                        self.log_result("Get All Dreams", True, f"Found {len(data)} dreams including our test dream")
                        return True
                    else:
                        self.log_result("Get All Dreams", False, "Test dream not found in list")
                        return False
                else:
                    self.log_result("Get All Dreams", False, f"Expected list, got: {type(data)}")
                    return False
            else:
                self.log_result("Get All Dreams", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Get All Dreams", False, f"Error: {str(e)}")
            return False
    
    def test_get_specific_dream(self):
        """Test GET /api/collaborative-dreams/{id}"""
        if not self.test_data.get("dream_id"):
            self.log_result("Get Specific Dream", False, "No dream ID available from previous test")
            return False
            
        try:
            response = self.session.get(f"{BASE_URL}/collaborative-dreams/{self.test_data['dream_id']}")
            
            if response.status_code == 200:
                data = response.json()
                if data.get("id") == self.test_data["dream_id"]:
                    self.log_result("Get Specific Dream", True, 
                                  f"Retrieved dream: {data['title']} with {len(data.get('participants', []))} participants")
                    return True
                else:
                    self.log_result("Get Specific Dream", False, "Dream ID mismatch")
                    return False
            elif response.status_code == 404:
                self.log_result("Get Specific Dream", False, "Dream not found (404)")
                return False
            else:
                self.log_result("Get Specific Dream", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Get Specific Dream", False, f"Error: {str(e)}")
            return False
    
    def test_send_invitation(self):
        """Test POST /api/collaborative-dreams/{id}/invite"""
        if not self.test_data.get("dream_id"):
            self.log_result("Send Invitation", False, "No dream ID available")
            return False
            
        invitation_data = {
            "dreamId": self.test_data["dream_id"],
            "inviterUserId": "ukraine_user123",
            "inviterUsername": "ukrainian_dreamer",
            "inviteeEmail": "friend@ukraine.com",
            "inviteeUsername": "ukrainian_friend",
            "message": "Приєднуйся до нашого фонду подорожі до Карпат!"
        }
        
        try:
            response = self.session.post(
                f"{BASE_URL}/collaborative-dreams/{self.test_data['dream_id']}/invite",
                json=invitation_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if "invitationId" in data:
                    self.test_data["invitation_id"] = data["invitationId"]
                    self.log_result("Send Invitation", True, f"Invitation sent with ID: {data['invitationId']}")
                    return True
                else:
                    self.log_result("Send Invitation", False, f"No invitation ID in response: {data}")
                    return False
            else:
                self.log_result("Send Invitation", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Send Invitation", False, f"Error: {str(e)}")
            return False
    
    def test_get_user_invitations(self):
        """Test GET /api/invitations/{user_id}"""
        try:
            # Test with email as user_id
            response = self.session.get(f"{BASE_URL}/invitations/friend@ukraine.com")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    found_invitation = any(inv.get("id") == self.test_data.get("invitation_id") for inv in data)
                    if found_invitation:
                        self.log_result("Get User Invitations", True, f"Found {len(data)} invitations including our test invitation")
                        return True
                    else:
                        self.log_result("Get User Invitations", False, "Test invitation not found in user's invitations")
                        return False
                else:
                    self.log_result("Get User Invitations", False, f"Expected list, got: {type(data)}")
                    return False
            else:
                self.log_result("Get User Invitations", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Get User Invitations", False, f"Error: {str(e)}")
            return False
    
    def test_respond_to_invitation(self):
        """Test POST /api/invitations/{id}/respond"""
        if not self.test_data.get("invitation_id"):
            self.log_result("Respond to Invitation", False, "No invitation ID available")
            return False
            
        try:
            # Accept the invitation
            response = self.session.post(
                f"{BASE_URL}/invitations/{self.test_data['invitation_id']}/respond?accept=true"
            )
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data:
                    self.log_result("Respond to Invitation", True, f"Invitation accepted: {data['message']}")
                    return True
                else:
                    self.log_result("Respond to Invitation", False, f"Unexpected response: {data}")
                    return False
            else:
                self.log_result("Respond to Invitation", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Respond to Invitation", False, f"Error: {str(e)}")
            return False
    
    def test_contribute_to_dream(self):
        """Test POST /api/collaborative-dreams/{id}/contribute"""
        if not self.test_data.get("dream_id"):
            self.log_result("Contribute to Dream", False, "No dream ID available")
            return False
            
        contribution_data = {
            "dreamId": self.test_data["dream_id"],
            "userId": "ukraine_user123",
            "username": "ukrainian_dreamer",
            "amount": 500.0,
            "message": "Ось мій внесок до нашої подорожі в Карпати!"
        }
        
        try:
            response = self.session.post(
                f"{BASE_URL}/collaborative-dreams/{self.test_data['dream_id']}/contribute",
                json=contribution_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if "newTotal" in data:
                    self.log_result("Contribute to Dream", True, 
                                  f"Contribution added successfully. New total: ${data['newTotal']}")
                    return True
                else:
                    self.log_result("Contribute to Dream", False, f"Unexpected response: {data}")
                    return False
            else:
                self.log_result("Contribute to Dream", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Contribute to Dream", False, f"Error: {str(e)}")
            return False
    
    def test_error_handling(self):
        """Test error handling for non-existent resources"""
        fake_id = str(uuid.uuid4())
        
        # Test 404 for non-existent dream
        try:
            response = self.session.get(f"{BASE_URL}/collaborative-dreams/{fake_id}")
            if response.status_code == 404:
                self.log_result("Error Handling - Dream 404", True, "Correctly returned 404 for non-existent dream")
            else:
                self.log_result("Error Handling - Dream 404", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Error Handling - Dream 404", False, f"Error: {str(e)}")
        
        # Test 404 for non-existent invitation
        try:
            response = self.session.post(f"{BASE_URL}/invitations/{fake_id}/respond?accept=true")
            if response.status_code == 404:
                self.log_result("Error Handling - Invitation 404", True, "Correctly returned 404 for non-existent invitation")
            else:
                self.log_result("Error Handling - Invitation 404", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Error Handling - Invitation 404", False, f"Error: {str(e)}")
    
    def run_all_tests(self):
        """Run all tests in sequence"""
        print("🚀 Starting Collaborative Dreams Backend API Tests")
        print(f"Testing against: {BASE_URL}")
        print("=" * 60)
        
        # Run tests in logical order
        tests = [
            self.test_health_check,
            self.test_create_collaborative_dream,
            self.test_get_all_dreams,
            self.test_get_specific_dream,
            self.test_send_invitation,
            self.test_get_user_invitations,
            self.test_respond_to_invitation,
            self.test_contribute_to_dream,
            self.test_error_handling
        ]
        
        for test in tests:
            test()
            print()  # Add spacing between tests
        
        # Summary
        passed = sum(1 for result in self.results if result["success"])
        total = len(self.results)
        
        print("=" * 60)
        print(f"📊 TEST SUMMARY: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 ALL TESTS PASSED! Collaborative Dreams backend is working correctly.")
        else:
            print("⚠️  Some tests failed. Check the details above.")
            failed_tests = [r for r in self.results if not r["success"]]
            print("\nFailed tests:")
            for test in failed_tests:
                print(f"  - {test['test']}: {test['message']}")
        
        return passed == total

if __name__ == "__main__":
    tester = CollaborativeDreamsAPITester()
    success = tester.run_all_tests()
    exit(0 if success else 1)