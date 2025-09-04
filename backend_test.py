#!/usr/bin/env python3
"""
WishLoop Backend API Test Suite
Tests the core backend functionality including authentication, wishlists, and database connectivity.
"""

import requests
import json
import sys
from datetime import datetime

# Configuration
BASE_URL = "https://wishloop-1.preview.emergentagent.com/api"
TEST_USER_DATA = {
    "email": "test@wishloop.com",
    "username": "testuser",
    "full_name": "Test User",
    "password": "testpass123",
    "language": "en",
    "theme": "yellow"
}

class WishLoopAPITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.access_token = None
        self.user_data = None
        self.test_results = []
        
    def log_result(self, test_name, success, message, details=None):
        """Log test result"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        if details and not success:
            print(f"   Details: {details}")
    
    def test_health_check(self):
        """Test the health check endpoint"""
        try:
            response = requests.get(f"{self.base_url}/health", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get("status") == "healthy":
                    self.log_result("Health Check", True, "API is healthy and responding")
                    return True
                else:
                    self.log_result("Health Check", False, "Unexpected health status", data)
                    return False
            else:
                self.log_result("Health Check", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("Health Check", False, "Connection failed", str(e))
            return False
    
    def test_user_registration(self):
        """Test user registration"""
        try:
            response = requests.post(
                f"{self.base_url}/auth/register",
                json=TEST_USER_DATA,
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if "access_token" in data and "user" in data:
                    self.access_token = data["access_token"]
                    self.user_data = data["user"]
                    self.log_result("User Registration", True, "User registered successfully")
                    return True
                else:
                    self.log_result("User Registration", False, "Missing token or user data", data)
                    return False
            elif response.status_code == 400:
                # User might already exist, try to login instead
                self.log_result("User Registration", True, "User already exists (expected)", response.json())
                return self.test_user_login()
            else:
                self.log_result("User Registration", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("User Registration", False, "Request failed", str(e))
            return False
    
    def test_user_login(self):
        """Test user login"""
        try:
            login_data = {
                "email": TEST_USER_DATA["email"],
                "password": TEST_USER_DATA["password"]
            }
            
            response = requests.post(
                f"{self.base_url}/auth/login",
                json=login_data,
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if "access_token" in data and "user" in data:
                    self.access_token = data["access_token"]
                    self.user_data = data["user"]
                    self.log_result("User Login", True, "Login successful")
                    return True
                else:
                    self.log_result("User Login", False, "Missing token or user data", data)
                    return False
            else:
                self.log_result("User Login", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("User Login", False, "Request failed", str(e))
            return False
    
    def test_authentication(self):
        """Test JWT authentication with /auth/me endpoint"""
        if not self.access_token:
            self.log_result("Authentication", False, "No access token available")
            return False
        
        try:
            headers = {"Authorization": f"Bearer {self.access_token}"}
            response = requests.get(
                f"{self.base_url}/auth/me",
                headers=headers,
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("email") == TEST_USER_DATA["email"]:
                    self.log_result("Authentication", True, "JWT authentication working")
                    return True
                else:
                    self.log_result("Authentication", False, "User data mismatch", data)
                    return False
            else:
                self.log_result("Authentication", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("Authentication", False, "Request failed", str(e))
            return False
    
    def test_wishlist_creation(self):
        """Test creating a wishlist"""
        if not self.access_token:
            self.log_result("Wishlist Creation", False, "No access token available")
            return False
        
        try:
            headers = {"Authorization": f"Bearer {self.access_token}"}
            wishlist_data = {
                "title": "Test Wishlist",
                "description": "A test wishlist for API testing",
                "category": "birthday",
                "privacy": "private"
            }
            
            response = requests.post(
                f"{self.base_url}/wishlists",
                json=wishlist_data,
                headers=headers,
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("title") == wishlist_data["title"] and data.get("user_id"):
                    self.log_result("Wishlist Creation", True, "Wishlist created successfully")
                    return True
                else:
                    self.log_result("Wishlist Creation", False, "Invalid wishlist data", data)
                    return False
            else:
                self.log_result("Wishlist Creation", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("Wishlist Creation", False, "Request failed", str(e))
            return False
    
    def test_database_connectivity(self):
        """Test database connectivity by fetching user wishlists"""
        if not self.access_token:
            self.log_result("Database Connectivity", False, "No access token available")
            return False
        
        try:
            headers = {"Authorization": f"Bearer {self.access_token}"}
            response = requests.get(
                f"{self.base_url}/wishlists",
                headers=headers,
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_result("Database Connectivity", True, f"Database connected, found {len(data)} wishlists")
                    return True
                else:
                    self.log_result("Database Connectivity", False, "Invalid response format", data)
                    return False
            else:
                self.log_result("Database Connectivity", False, f"HTTP {response.status_code}", response.text)
                return False
        except Exception as e:
            self.log_result("Database Connectivity", False, "Request failed", str(e))
            return False
    
    def run_all_tests(self):
        """Run all tests in sequence"""
        print(f"🚀 Starting WishLoop Backend API Tests")
        print(f"📍 Base URL: {self.base_url}")
        print(f"👤 Test User: {TEST_USER_DATA['email']}")
        print("=" * 60)
        
        # Run tests in order
        tests = [
            ("Health Check", self.test_health_check),
            ("User Registration", self.test_user_registration),
            ("User Login", self.test_user_login),
            ("Authentication", self.test_authentication),
            ("Wishlist Creation", self.test_wishlist_creation),
            ("Database Connectivity", self.test_database_connectivity)
        ]
        
        passed = 0
        total = len(tests)
        
        for test_name, test_func in tests:
            if test_func():
                passed += 1
        
        print("=" * 60)
        print(f"📊 Test Results: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 All tests passed! Backend API is working correctly.")
            return True
        else:
            print("⚠️  Some tests failed. Check the details above.")
            return False
    
    def get_summary(self):
        """Get a summary of test results"""
        passed = sum(1 for result in self.test_results if result["success"])
        total = len(self.test_results)
        
        summary = {
            "total_tests": total,
            "passed": passed,
            "failed": total - passed,
            "success_rate": (passed / total * 100) if total > 0 else 0,
            "results": self.test_results
        }
        
        return summary

def main():
    """Main test execution"""
    tester = WishLoopAPITester()
    success = tester.run_all_tests()
    
    # Print detailed summary
    summary = tester.get_summary()
    print(f"\n📋 Detailed Summary:")
    print(f"   Success Rate: {summary['success_rate']:.1f}%")
    print(f"   Passed: {summary['passed']}")
    print(f"   Failed: {summary['failed']}")
    
    # Exit with appropriate code
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()