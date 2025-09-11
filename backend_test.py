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
BASE_URL = "https://dreamboard-moodly.preview.emergentagent.com/api"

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

class ImageUploadAPITester:
    def __init__(self):
        self.session = requests.Session()
        self.results = []
        self.uploaded_files = []  # Track uploaded files for cleanup
        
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
    
    def create_test_image(self, width=100, height=100, format='JPEG'):
        """Create a small test image in memory"""
        img = Image.new('RGB', (width, height), color='red')
        img_bytes = io.BytesIO()
        img.save(img_bytes, format=format)
        img_bytes.seek(0)
        return img_bytes.getvalue()
    
    def create_large_test_image(self):
        """Create a large test image (>5MB) for size limit testing"""
        # Create a very large image that will definitely exceed 5MB when saved
        # 4000x4000 pixels with high quality should be well over 5MB
        img = Image.new('RGB', (4000, 4000), color='blue')
        
        # Add lots of complexity to make it larger
        from PIL import ImageDraw
        draw = ImageDraw.Draw(img)
        
        # Draw many complex shapes to increase file size
        for i in range(0, 4000, 50):
            for j in range(0, 4000, 50):
                # Add random colored rectangles
                color = (i % 255, j % 255, (i + j) % 255)
                draw.rectangle([i, j, i+40, j+40], fill=color, outline=(255-color[0], 255-color[1], 255-color[2]), width=2)
                
                # Add some circles too
                if (i + j) % 100 == 0:
                    draw.ellipse([i+10, j+10, i+30, j+30], fill=(255-color[0], 255-color[1], 255-color[2]))
        
        img_bytes = io.BytesIO()
        img.save(img_bytes, format='JPEG', quality=100)  # Maximum quality to ensure large size
        img_bytes.seek(0)
        data = img_bytes.getvalue()
        
        # Verify the size is actually > 5MB
        size_mb = len(data) / (1024 * 1024)
        print(f"Created test image of size: {size_mb:.2f} MB")
        
        # If still not large enough, create an even bigger one
        if size_mb < 5.0:
            print("Image still too small, creating an even larger one...")
            # Create a massive image with random noise
            import random
            img = Image.new('RGB', (6000, 6000), color='white')
            pixels = img.load()
            
            # Fill with random pixels to maximize file size
            for i in range(0, 6000, 2):  # Skip some pixels for performance
                for j in range(0, 6000, 2):
                    pixels[i, j] = (random.randint(0, 255), random.randint(0, 255), random.randint(0, 255))
            
            img_bytes = io.BytesIO()
            img.save(img_bytes, format='PNG')  # PNG for maximum size with random data
            img_bytes.seek(0)
            data = img_bytes.getvalue()
            
            size_mb = len(data) / (1024 * 1024)
            print(f"Created larger test image of size: {size_mb:.2f} MB")
        
        return data
    
    def test_upload_image_base64_valid(self):
        """Test POST /api/upload-image-base64 with valid base64 image"""
        try:
            # Create test image
            image_data = self.create_test_image()
            base64_data = base64.b64encode(image_data).decode('utf-8')
            
            payload = {
                "imageData": f"data:image/jpeg;base64,{base64_data}",
                "filename": "test_image.jpg"
            }
            
            response = self.session.post(
                f"{BASE_URL}/upload-image-base64",
                json=payload,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if "imageUrl" in data and "filename" in data:
                    self.uploaded_files.append(data["filename"])
                    self.log_result("Upload Base64 Image - Valid", True, 
                                  f"Image uploaded successfully: {data['imageUrl']}, filename: {data['filename']}")
                    return True, data
                else:
                    self.log_result("Upload Base64 Image - Valid", False, f"Missing required fields in response: {data}")
                    return False, None
            else:
                self.log_result("Upload Base64 Image - Valid", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return False, None
        except Exception as e:
            self.log_result("Upload Base64 Image - Valid", False, f"Error: {str(e)}")
            return False, None
    
    def test_upload_image_base64_invalid_data(self):
        """Test POST /api/upload-image-base64 with invalid data"""
        try:
            # Test with no image data
            payload = {"filename": "test.jpg"}
            
            response = self.session.post(
                f"{BASE_URL}/upload-image-base64",
                json=payload,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 400:
                self.log_result("Upload Base64 Image - Invalid Data", True, 
                              "Correctly rejected request with no image data (400)")
                return True
            else:
                self.log_result("Upload Base64 Image - Invalid Data", False, 
                              f"Expected 400, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Upload Base64 Image - Invalid Data", False, f"Error: {str(e)}")
            return False
    
    def test_upload_image_base64_size_limit(self):
        """Test POST /api/upload-image-base64 with file >5MB"""
        try:
            # Create large image
            large_image_data = self.create_large_test_image()
            base64_data = base64.b64encode(large_image_data).decode('utf-8')
            
            payload = {
                "imageData": f"data:image/jpeg;base64,{base64_data}",
                "filename": "large_test_image.jpg"
            }
            
            response = self.session.post(
                f"{BASE_URL}/upload-image-base64",
                json=payload,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 400 and "5MB" in response.text:
                self.log_result("Upload Base64 Image - Size Limit", True, 
                              "Correctly rejected large file (>5MB)")
                return True
            else:
                self.log_result("Upload Base64 Image - Size Limit", False, 
                              f"Expected 400 with size limit error, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Upload Base64 Image - Size Limit", False, f"Error: {str(e)}")
            return False
    
    def test_upload_image_multipart_valid(self):
        """Test POST /api/upload-image with valid multipart file"""
        try:
            # Create test image
            image_data = self.create_test_image()
            
            files = {
                'file': ('test_upload.jpg', image_data, 'image/jpeg')
            }
            
            response = self.session.post(
                f"{BASE_URL}/upload-image",
                files=files
            )
            
            if response.status_code == 200:
                data = response.json()
                if "imageUrl" in data and "filename" in data:
                    self.uploaded_files.append(data["filename"])
                    self.log_result("Upload Multipart Image - Valid", True, 
                                  f"Image uploaded successfully: {data['imageUrl']}, filename: {data['filename']}")
                    return True, data
                else:
                    self.log_result("Upload Multipart Image - Valid", False, f"Missing required fields in response: {data}")
                    return False, None
            else:
                self.log_result("Upload Multipart Image - Valid", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return False, None
        except Exception as e:
            self.log_result("Upload Multipart Image - Valid", False, f"Error: {str(e)}")
            return False, None
    
    def test_upload_image_multipart_invalid_type(self):
        """Test POST /api/upload-image with non-image file"""
        try:
            # Create a text file instead of image
            text_data = b"This is not an image file"
            
            files = {
                'file': ('test.txt', text_data, 'text/plain')
            }
            
            response = self.session.post(
                f"{BASE_URL}/upload-image",
                files=files
            )
            
            if response.status_code == 400 and "image" in response.text.lower():
                self.log_result("Upload Multipart Image - Invalid Type", True, 
                              "Correctly rejected non-image file")
                return True
            else:
                self.log_result("Upload Multipart Image - Invalid Type", False, 
                              f"Expected 400 with image type error, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Upload Multipart Image - Invalid Type", False, f"Error: {str(e)}")
            return False
    
    def test_upload_image_multipart_size_limit(self):
        """Test POST /api/upload-image with file >5MB"""
        try:
            # Create large image
            large_image_data = self.create_large_test_image()
            
            files = {
                'file': ('large_test.jpg', large_image_data, 'image/jpeg')
            }
            
            response = self.session.post(
                f"{BASE_URL}/upload-image",
                files=files
            )
            
            if response.status_code == 400 and "5MB" in response.text:
                self.log_result("Upload Multipart Image - Size Limit", True, 
                              "Correctly rejected large file (>5MB)")
                return True
            else:
                self.log_result("Upload Multipart Image - Size Limit", False, 
                              f"Expected 400 with size limit error, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Upload Multipart Image - Size Limit", False, f"Error: {str(e)}")
            return False
    
    def test_static_file_access(self):
        """Test access to uploaded files via /uploads/ static route"""
        # First upload an image to test static access
        success, upload_data = self.test_upload_image_base64_valid()
        if not success or not upload_data:
            self.log_result("Static File Access", False, "Could not upload test image for static access test")
            return False
        
        try:
            # Try to access the uploaded file
            image_url = upload_data["imageUrl"]
            full_url = f"https://dreamboard-moodly.preview.emergentagent.com{image_url}"
            
            response = self.session.get(full_url)
            
            if response.status_code == 200:
                # Check if it's actually an image by checking content type
                content_type = response.headers.get('content-type', '')
                if content_type.startswith('image/'):
                    self.log_result("Static File Access", True, 
                                  f"Successfully accessed uploaded image at {image_url}")
                    return True
                else:
                    self.log_result("Static File Access", False, 
                                  f"File accessible but wrong content type: {content_type}")
                    return False
            else:
                self.log_result("Static File Access", False, 
                              f"Could not access uploaded file: HTTP {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Static File Access", False, f"Error accessing static file: {str(e)}")
            return False
    
    def test_uploads_directory_creation(self):
        """Test that uploads directory is created and accessible"""
        try:
            # This is more of a backend verification - we'll test by uploading and checking
            success, upload_data = self.test_upload_image_multipart_valid()
            if success and upload_data:
                self.log_result("Uploads Directory Creation", True, 
                              "Uploads directory working correctly (file uploaded successfully)")
                return True
            else:
                self.log_result("Uploads Directory Creation", False, 
                              "Could not verify uploads directory (upload failed)")
                return False
        except Exception as e:
            self.log_result("Uploads Directory Creation", False, f"Error: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all image upload tests"""
        print("🖼️  Starting Image Upload API Tests")
        print(f"Testing against: {BASE_URL}")
        print("=" * 60)
        
        # Run tests in logical order
        tests = [
            self.test_upload_image_base64_valid,
            self.test_upload_image_base64_invalid_data,
            self.test_upload_image_base64_size_limit,
            self.test_upload_image_multipart_valid,
            self.test_upload_image_multipart_invalid_type,
            self.test_upload_image_multipart_size_limit,
            self.test_static_file_access,
            self.test_uploads_directory_creation
        ]
        
        for test in tests:
            if test.__name__ == 'test_upload_image_base64_valid' or test.__name__ == 'test_upload_image_multipart_valid':
                # These tests return data, handle differently
                test()
            else:
                test()
            print()  # Add spacing between tests
        
        # Summary
        passed = sum(1 for result in self.results if result["success"])
        total = len(self.results)
        
        print("=" * 60)
        print(f"📊 IMAGE UPLOAD TEST SUMMARY: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 ALL IMAGE UPLOAD TESTS PASSED! Image upload functionality is working correctly.")
        else:
            print("⚠️  Some image upload tests failed. Check the details above.")
            failed_tests = [r for r in self.results if not r["success"]]
            print("\nFailed tests:")
            for test in failed_tests:
                print(f"  - {test['test']}: {test['message']}")
        
        return passed == total


class MoodboardAPITester:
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
    
    def create_test_image_base64(self):
        """Create a small test image and return as base64"""
        img = Image.new('RGB', (100, 100), color='purple')
        img_bytes = io.BytesIO()
        img.save(img_bytes, format='JPEG')
        img_bytes.seek(0)
        return base64.b64encode(img_bytes.getvalue()).decode('utf-8')
    
    def test_create_moodboard(self):
        """Test POST /api/moodboards"""
        moodboard_data = {
            "title": "Мій перший мудборд",
            "description": "Колекція ідей для дизайну кімнати в українському стилі",
            "template": "minimalist",
            "background": "#f0f8ff",
            "created_by": "ukrainian_designer_123"
        }
        
        try:
            response = self.session.post(
                f"{BASE_URL}/moodboards",
                json=moodboard_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if "id" in data and data["title"] == moodboard_data["title"]:
                    self.test_data["moodboard_id"] = data["id"]
                    self.test_data["moodboard_data"] = data
                    self.log_result("Create Moodboard", True, 
                                  f"Moodboard created with ID: {data['id']}, Title: {data['title']}")
                    return True
                else:
                    self.log_result("Create Moodboard", False, f"Invalid response structure: {data}")
                    return False
            else:
                self.log_result("Create Moodboard", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Create Moodboard", False, f"Error: {str(e)}")
            return False
    
    def test_get_all_moodboards(self):
        """Test GET /api/moodboards"""
        try:
            response = self.session.get(f"{BASE_URL}/moodboards")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    found_moodboard = any(mb.get("id") == self.test_data.get("moodboard_id") for mb in data)
                    if found_moodboard:
                        self.log_result("Get All Moodboards", True, f"Found {len(data)} moodboards including our test moodboard")
                        return True
                    else:
                        self.log_result("Get All Moodboards", False, "Test moodboard not found in list")
                        return False
                else:
                    self.log_result("Get All Moodboards", False, f"Expected list, got: {type(data)}")
                    return False
            else:
                self.log_result("Get All Moodboards", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Get All Moodboards", False, f"Error: {str(e)}")
            return False
    
    def test_get_moodboards_by_user(self):
        """Test GET /api/moodboards with user filter"""
        try:
            response = self.session.get(f"{BASE_URL}/moodboards?user_id=ukrainian_designer_123")
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    # Should find our test moodboard
                    found_moodboard = any(mb.get("id") == self.test_data.get("moodboard_id") for mb in data)
                    if found_moodboard:
                        self.log_result("Get Moodboards by User", True, f"Found user's moodboards: {len(data)}")
                        return True
                    else:
                        self.log_result("Get Moodboards by User", False, "User's moodboard not found")
                        return False
                else:
                    self.log_result("Get Moodboards by User", False, f"Expected list, got: {type(data)}")
                    return False
            else:
                self.log_result("Get Moodboards by User", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Get Moodboards by User", False, f"Error: {str(e)}")
            return False
    
    def test_get_specific_moodboard(self):
        """Test GET /api/moodboards/{id} with view increment"""
        if not self.test_data.get("moodboard_id"):
            self.log_result("Get Specific Moodboard", False, "No moodboard ID available from previous test")
            return False
            
        try:
            # Get initial view count
            response1 = self.session.get(f"{BASE_URL}/moodboards/{self.test_data['moodboard_id']}")
            
            if response1.status_code == 200:
                data1 = response1.json()
                initial_views = data1.get("views", 0)
                
                # Get again to test view increment
                response2 = self.session.get(f"{BASE_URL}/moodboards/{self.test_data['moodboard_id']}")
                
                if response2.status_code == 200:
                    data2 = response2.json()
                    new_views = data2.get("views", 0)
                    
                    if data2.get("id") == self.test_data["moodboard_id"] and new_views > initial_views:
                        self.log_result("Get Specific Moodboard", True, 
                                      f"Retrieved moodboard: {data2['title']}, Views incremented: {initial_views} → {new_views}")
                        return True
                    else:
                        self.log_result("Get Specific Moodboard", False, "Moodboard ID mismatch or views not incremented")
                        return False
                else:
                    self.log_result("Get Specific Moodboard", False, f"Second request failed: HTTP {response2.status_code}")
                    return False
            elif response1.status_code == 404:
                self.log_result("Get Specific Moodboard", False, "Moodboard not found (404)")
                return False
            else:
                self.log_result("Get Specific Moodboard", False, f"HTTP {response1.status_code}: {response1.text}")
                return False
        except Exception as e:
            self.log_result("Get Specific Moodboard", False, f"Error: {str(e)}")
            return False
    
    def test_update_moodboard(self):
        """Test PUT /api/moodboards/{id}"""
        if not self.test_data.get("moodboard_id"):
            self.log_result("Update Moodboard", False, "No moodboard ID available")
            return False
            
        update_data = {
            "title": "Оновлений український мудборд",
            "description": "Оновлений опис з новими ідеями для дизайну",
            "background": "#e6f3ff",
            "elements": [
                {
                    "type": "text",
                    "content": "Український текст на мудборді",
                    "position": {"x": 0.1, "y": 0.2},
                    "size": {"width": 0.3, "height": 0.1},
                    "style": {"color": "#0057b7", "fontSize": "18px"}
                },
                {
                    "type": "color",
                    "content": "#ffd700",
                    "position": {"x": 0.5, "y": 0.3},
                    "size": {"width": 0.2, "height": 0.2}
                }
            ]
        }
        
        try:
            response = self.session.put(
                f"{BASE_URL}/moodboards/{self.test_data['moodboard_id']}",
                json=update_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 200:
                data = response.json()
                if data.get("title") == update_data["title"] and len(data.get("elements", [])) == 2:
                    self.log_result("Update Moodboard", True, 
                                  f"Moodboard updated successfully: {data['title']}, Elements: {len(data['elements'])}")
                    return True
                else:
                    self.log_result("Update Moodboard", False, f"Update not reflected properly: {data}")
                    return False
            elif response.status_code == 404:
                self.log_result("Update Moodboard", False, "Moodboard not found (404)")
                return False
            else:
                self.log_result("Update Moodboard", False, f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Update Moodboard", False, f"Error: {str(e)}")
            return False
    
    def test_delete_moodboard(self):
        """Test DELETE /api/moodboards/{id}"""
        # Create a separate moodboard for deletion test
        delete_test_data = {
            "title": "Тестовий мудборд для видалення",
            "description": "Цей мудборд буде видалено",
            "created_by": "test_user_delete"
        }
        
        try:
            # First create a moodboard to delete
            create_response = self.session.post(
                f"{BASE_URL}/moodboards",
                json=delete_test_data,
                headers={"Content-Type": "application/json"}
            )
            
            if create_response.status_code != 200:
                self.log_result("Delete Moodboard", False, "Could not create moodboard for deletion test")
                return False
            
            delete_id = create_response.json()["id"]
            
            # Now delete it
            delete_response = self.session.delete(f"{BASE_URL}/moodboards/{delete_id}")
            
            if delete_response.status_code == 200:
                data = delete_response.json()
                if "message" in data and "deleted" in data["message"].lower():
                    # Verify it's actually deleted
                    verify_response = self.session.get(f"{BASE_URL}/moodboards/{delete_id}")
                    if verify_response.status_code == 404:
                        self.log_result("Delete Moodboard", True, "Moodboard deleted successfully and verified")
                        return True
                    else:
                        self.log_result("Delete Moodboard", False, "Moodboard still exists after deletion")
                        return False
                else:
                    self.log_result("Delete Moodboard", False, f"Unexpected delete response: {data}")
                    return False
            elif delete_response.status_code == 404:
                self.log_result("Delete Moodboard", False, "Moodboard not found for deletion (404)")
                return False
            else:
                self.log_result("Delete Moodboard", False, f"HTTP {delete_response.status_code}: {delete_response.text}")
                return False
        except Exception as e:
            self.log_result("Delete Moodboard", False, f"Error: {str(e)}")
            return False
    
    def test_moodboard_error_handling(self):
        """Test error handling for moodboard endpoints"""
        fake_id = str(uuid.uuid4())
        
        # Test 404 for non-existent moodboard
        try:
            response = self.session.get(f"{BASE_URL}/moodboards/{fake_id}")
            if response.status_code == 404:
                self.log_result("Moodboard Error Handling - 404", True, "Correctly returned 404 for non-existent moodboard")
            else:
                self.log_result("Moodboard Error Handling - 404", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Moodboard Error Handling - 404", False, f"Error: {str(e)}")
        
        # Test update on non-existent moodboard
        try:
            response = self.session.put(
                f"{BASE_URL}/moodboards/{fake_id}",
                json={"title": "Test"},
                headers={"Content-Type": "application/json"}
            )
            if response.status_code == 404:
                self.log_result("Moodboard Error Handling - Update 404", True, "Correctly returned 404 for update on non-existent moodboard")
            else:
                self.log_result("Moodboard Error Handling - Update 404", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Moodboard Error Handling - Update 404", False, f"Error: {str(e)}")
        
        # Test delete on non-existent moodboard
        try:
            response = self.session.delete(f"{BASE_URL}/moodboards/{fake_id}")
            if response.status_code == 404:
                self.log_result("Moodboard Error Handling - Delete 404", True, "Correctly returned 404 for delete on non-existent moodboard")
            else:
                self.log_result("Moodboard Error Handling - Delete 404", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Moodboard Error Handling - Delete 404", False, f"Error: {str(e)}")
    
    def run_all_tests(self):
        """Run all moodboard tests"""
        print("🎨 Starting Moodboard API Tests")
        print(f"Testing against: {BASE_URL}")
        print("=" * 60)
        
        tests = [
            self.test_create_moodboard,
            self.test_get_all_moodboards,
            self.test_get_moodboards_by_user,
            self.test_get_specific_moodboard,
            self.test_update_moodboard,
            self.test_delete_moodboard,
            self.test_moodboard_error_handling
        ]
        
        for test in tests:
            test()
            print()
        
        # Summary
        passed = sum(1 for result in self.results if result["success"])
        total = len(self.results)
        
        print("=" * 60)
        print(f"📊 MOODBOARD TEST SUMMARY: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 ALL MOODBOARD TESTS PASSED!")
        else:
            print("⚠️  Some moodboard tests failed. Check the details above.")
            failed_tests = [r for r in self.results if not r["success"]]
            print("\nFailed tests:")
            for test in failed_tests:
                print(f"  - {test['test']}: {test['message']}")
        
        return passed == total


class GoogleVisionAPITester:
    def __init__(self):
        self.session = requests.Session()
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
    
    def create_test_image_with_objects(self):
        """Create a test image with recognizable objects"""
        # Create a more complex image with shapes that might be detected as objects
        img = Image.new('RGB', (400, 300), color='white')
        
        # Draw some basic shapes that could be detected as objects
        from PIL import ImageDraw
        draw = ImageDraw.Draw(img)
        
        # Draw a red circle (could be detected as a ball or circle)
        draw.ellipse([50, 50, 150, 150], fill='red', outline='darkred', width=3)
        
        # Draw a blue rectangle (could be detected as a box)
        draw.rectangle([200, 80, 320, 180], fill='blue', outline='darkblue', width=3)
        
        # Draw a green triangle (approximate with polygon)
        draw.polygon([(100, 200), (150, 250), (50, 250)], fill='green', outline='darkgreen')
        
        # Convert to base64
        img_bytes = io.BytesIO()
        img.save(img_bytes, format='JPEG')
        img_bytes.seek(0)
        return base64.b64encode(img_bytes.getvalue()).decode('utf-8')
    
    def test_vision_detect_objects_valid(self):
        """Test POST /api/vision/detect-objects with valid image"""
        try:
            # Create test image
            image_base64 = self.create_test_image_with_objects()
            
            request_data = {
                "image_data": f"data:image/jpeg;base64,{image_base64}",
                "confidence_threshold": 0.3
            }
            
            response = self.session.post(
                f"{BASE_URL}/vision/detect-objects",
                json=request_data,
                headers={"Content-Type": "application/json"},
                timeout=30  # Vision API might take longer
            )
            
            if response.status_code == 200:
                data = response.json()
                if "objects" in data and "original_image_url" in data:
                    objects = data["objects"]
                    self.log_result("Vision Object Detection - Valid", True, 
                                  f"Successfully detected {len(objects)} objects. Image saved at: {data['original_image_url']}")
                    
                    # Log detected objects for debugging
                    if objects:
                        print(f"    Detected objects:")
                        for obj in objects:
                            print(f"      - {obj.get('name', 'Unknown')}: {obj.get('confidence', 0):.2f} confidence")
                    
                    return True
                else:
                    self.log_result("Vision Object Detection - Valid", False, f"Missing required fields in response: {data}")
                    return False
            else:
                self.log_result("Vision Object Detection - Valid", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Vision Object Detection - Valid", False, f"Error: {str(e)}")
            return False
    
    def test_vision_detect_objects_invalid_data(self):
        """Test POST /api/vision/detect-objects with invalid data"""
        try:
            # Test with no image data
            request_data = {
                "confidence_threshold": 0.5
            }
            
            response = self.session.post(
                f"{BASE_URL}/vision/detect-objects",
                json=request_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 422:  # Pydantic validation error
                self.log_result("Vision Object Detection - Invalid Data", True, 
                              "Correctly rejected request with missing image_data (422)")
                return True
            elif response.status_code == 400:
                self.log_result("Vision Object Detection - Invalid Data", True, 
                              "Correctly rejected request with missing image_data (400)")
                return True
            else:
                self.log_result("Vision Object Detection - Invalid Data", False, 
                              f"Expected 400/422, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Vision Object Detection - Invalid Data", False, f"Error: {str(e)}")
            return False
    
    def test_vision_detect_objects_invalid_base64(self):
        """Test POST /api/vision/detect-objects with invalid base64"""
        try:
            request_data = {
                "image_data": "invalid_base64_data_here",
                "confidence_threshold": 0.5
            }
            
            response = self.session.post(
                f"{BASE_URL}/vision/detect-objects",
                json=request_data,
                headers={"Content-Type": "application/json"}
            )
            
            if response.status_code == 400 or response.status_code == 500:
                self.log_result("Vision Object Detection - Invalid Base64", True, 
                              f"Correctly rejected invalid base64 data ({response.status_code})")
                return True
            else:
                self.log_result("Vision Object Detection - Invalid Base64", False, 
                              f"Expected 400/500, got {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Vision Object Detection - Invalid Base64", False, f"Error: {str(e)}")
            return False
    
    def test_vision_confidence_threshold(self):
        """Test confidence threshold filtering"""
        try:
            # Create test image
            image_base64 = self.create_test_image_with_objects()
            
            # Test with high confidence threshold
            request_data = {
                "image_data": f"data:image/jpeg;base64,{image_base64}",
                "confidence_threshold": 0.9  # Very high threshold
            }
            
            response = self.session.post(
                f"{BASE_URL}/vision/detect-objects",
                json=request_data,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                objects_high_threshold = data.get("objects", [])
                
                # Test with low confidence threshold
                request_data["confidence_threshold"] = 0.1
                
                response2 = self.session.post(
                    f"{BASE_URL}/vision/detect-objects",
                    json=request_data,
                    headers={"Content-Type": "application/json"},
                    timeout=30
                )
                
                if response2.status_code == 200:
                    data2 = response2.json()
                    objects_low_threshold = data2.get("objects", [])
                    
                    # Low threshold should return same or more objects
                    if len(objects_low_threshold) >= len(objects_high_threshold):
                        self.log_result("Vision Confidence Threshold", True, 
                                      f"Confidence filtering working: High threshold: {len(objects_high_threshold)}, Low threshold: {len(objects_low_threshold)}")
                        return True
                    else:
                        self.log_result("Vision Confidence Threshold", False, 
                                      f"Confidence filtering not working properly: High: {len(objects_high_threshold)}, Low: {len(objects_low_threshold)}")
                        return False
                else:
                    self.log_result("Vision Confidence Threshold", False, f"Second request failed: {response2.status_code}")
                    return False
            else:
                self.log_result("Vision Confidence Threshold", False, f"First request failed: {response.status_code}")
                return False
        except Exception as e:
            self.log_result("Vision Confidence Threshold", False, f"Error: {str(e)}")
            return False
    
    def test_vision_emergent_llm_integration(self):
        """Test that the Emergent LLM key is properly configured"""
        try:
            # This test will pass if the vision API works at all, indicating the key is configured
            image_base64 = self.create_test_image_with_objects()
            
            request_data = {
                "image_data": f"data:image/jpeg;base64,{image_base64}",
                "confidence_threshold": 0.5
            }
            
            response = self.session.post(
                f"{BASE_URL}/vision/detect-objects",
                json=request_data,
                headers={"Content-Type": "application/json"},
                timeout=30
            )
            
            if response.status_code == 200:
                self.log_result("Vision Emergent LLM Integration", True, 
                              "Emergent LLM key is properly configured and working")
                return True
            elif response.status_code == 500 and "key" in response.text.lower():
                self.log_result("Vision Emergent LLM Integration", False, 
                              "Emergent LLM key configuration issue")
                return False
            else:
                self.log_result("Vision Emergent LLM Integration", False, 
                              f"Unexpected response: {response.status_code}: {response.text}")
                return False
        except Exception as e:
            self.log_result("Vision Emergent LLM Integration", False, f"Error: {str(e)}")
            return False
    
    def run_all_tests(self):
        """Run all Google Vision API tests"""
        print("👁️  Starting Google Vision AI Object Detection Tests")
        print(f"Testing against: {BASE_URL}")
        print("=" * 60)
        
        tests = [
            self.test_vision_emergent_llm_integration,
            self.test_vision_detect_objects_valid,
            self.test_vision_detect_objects_invalid_data,
            self.test_vision_detect_objects_invalid_base64,
            self.test_vision_confidence_threshold
        ]
        
        for test in tests:
            test()
            print()
        
        # Summary
        passed = sum(1 for result in self.results if result["success"])
        total = len(self.results)
        
        print("=" * 60)
        print(f"📊 GOOGLE VISION TEST SUMMARY: {passed}/{total} tests passed")
        
        if passed == total:
            print("🎉 ALL GOOGLE VISION TESTS PASSED!")
        else:
            print("⚠️  Some Google Vision tests failed. Check the details above.")
            failed_tests = [r for r in self.results if not r["success"]]
            print("\nFailed tests:")
            for test in failed_tests:
                print(f"  - {test['test']}: {test['message']}")
        
        return passed == total


if __name__ == "__main__":
    print("🚀 COMPREHENSIVE BACKEND API TESTING")
    print("Testing Collaborative Dreams + Image Upload + Moodboard + Google Vision APIs")
    print("=" * 80)
    
    # Test Collaborative Dreams APIs
    collaborative_tester = CollaborativeDreamsAPITester()
    collaborative_success = collaborative_tester.run_all_tests()
    
    print("\n" + "=" * 80)
    
    # Test Image Upload APIs
    image_tester = ImageUploadAPITester()
    image_success = image_tester.run_all_tests()
    
    print("\n" + "=" * 80)
    
    # Test Moodboard APIs
    moodboard_tester = MoodboardAPITester()
    moodboard_success = moodboard_tester.run_all_tests()
    
    print("\n" + "=" * 80)
    
    # Test Google Vision APIs
    vision_tester = GoogleVisionAPITester()
    vision_success = vision_tester.run_all_tests()
    
    print("\n" + "=" * 80)
    print("🏁 FINAL SUMMARY")
    print(f"Collaborative Dreams Tests: {'✅ PASSED' if collaborative_success else '❌ FAILED'}")
    print(f"Image Upload Tests: {'✅ PASSED' if image_success else '❌ FAILED'}")
    print(f"Moodboard Tests: {'✅ PASSED' if moodboard_success else '❌ FAILED'}")
    print(f"Google Vision Tests: {'✅ PASSED' if vision_success else '❌ FAILED'}")
    
    overall_success = collaborative_success and image_success and moodboard_success and vision_success
    print(f"Overall Result: {'🎉 ALL TESTS PASSED!' if overall_success else '⚠️ SOME TESTS FAILED'}")
    
    exit(0 if overall_success else 1)