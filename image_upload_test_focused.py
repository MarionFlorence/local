#!/usr/bin/env python3
"""
Focused Image Upload API Testing
Tests specifically the new image upload endpoints
"""

import requests
import json
import uuid
import base64
import io
from PIL import Image

# Backend URL from frontend/.env
BASE_URL = "https://wishful-moon.preview.emergentagent.com/api"

def create_test_image(width=100, height=100, format='JPEG'):
    """Create a small test image in memory"""
    img = Image.new('RGB', (width, height), color='red')
    img_bytes = io.BytesIO()
    img.save(img_bytes, format=format)
    img_bytes.seek(0)
    return img_bytes.getvalue()

def create_large_test_image():
    """Create a large test image (>5MB) for size limit testing"""
    # Create a very large image that will definitely exceed 5MB when saved
    width, height = 5000, 5000  # 25 megapixels
    
    print(f"Creating {width}x{height} image for size test...")
    
    # Create base image
    img = Image.new('RGB', (width, height), color='red')
    
    # Add lots of detail to increase file size
    for i in range(0, width, 100):
        for j in range(0, height, 100):
            # Create complex patterns
            color = ((i * j) % 255, (i + j) % 255, (i - j) % 255)
            # Draw small rectangles with varying colors
            for x in range(i, min(i + 50, width)):
                for y in range(j, min(j + 50, height)):
                    img.putpixel((x, y), color)
    
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='JPEG', quality=100)  # Maximum quality
    img_bytes.seek(0)
    data = img_bytes.getvalue()
    
    # Verify the size
    size_mb = len(data) / (1024 * 1024)
    print(f"Created test image of size: {size_mb:.2f} MB")
    
    return data

def test_upload_base64_valid():
    """Test POST /api/upload-image-base64 with valid base64 image"""
    print("🧪 Testing Base64 Upload - Valid Image")
    
    image_data = create_test_image()
    base64_data = base64.b64encode(image_data).decode('utf-8')
    
    payload = {
        "imageData": f"data:image/jpeg;base64,{base64_data}",
        "filename": "test_image.jpg"
    }
    
    response = requests.post(
        f"{BASE_URL}/upload-image-base64",
        json=payload,
        headers={"Content-Type": "application/json"}
    )
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        print(f"✅ SUCCESS: Image uploaded to {data.get('imageUrl')}")
        return data
    else:
        print(f"❌ FAILED: {response.text}")
        return None

def test_upload_base64_size_limit():
    """Test POST /api/upload-image-base64 with file >5MB"""
    print("\n🧪 Testing Base64 Upload - Size Limit")
    
    large_image_data = create_large_test_image()
    base64_data = base64.b64encode(large_image_data).decode('utf-8')
    
    payload = {
        "imageData": f"data:image/jpeg;base64,{base64_data}",
        "filename": "large_test_image.jpg"
    }
    
    response = requests.post(
        f"{BASE_URL}/upload-image-base64",
        json=payload,
        headers={"Content-Type": "application/json"}
    )
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400 and "5MB" in response.text:
        print("✅ SUCCESS: Correctly rejected large file")
        return True
    else:
        print("❌ FAILED: Should have rejected large file")
        return False

def test_upload_multipart_valid():
    """Test POST /api/upload-image with valid multipart file"""
    print("\n🧪 Testing Multipart Upload - Valid Image")
    
    image_data = create_test_image()
    
    files = {
        'file': ('test_upload.jpg', image_data, 'image/jpeg')
    }
    
    response = requests.post(f"{BASE_URL}/upload-image", files=files)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        print(f"✅ SUCCESS: Image uploaded to {data.get('imageUrl')}")
        return data
    else:
        print(f"❌ FAILED: {response.text}")
        return None

def test_upload_multipart_size_limit():
    """Test POST /api/upload-image with file >5MB"""
    print("\n🧪 Testing Multipart Upload - Size Limit")
    
    large_image_data = create_large_test_image()
    
    files = {
        'file': ('large_test.jpg', large_image_data, 'image/jpeg')
    }
    
    response = requests.post(f"{BASE_URL}/upload-image", files=files)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400 and "5MB" in response.text:
        print("✅ SUCCESS: Correctly rejected large file")
        return True
    else:
        print("❌ FAILED: Should have rejected large file")
        return False

def test_upload_multipart_invalid_type():
    """Test POST /api/upload-image with non-image file"""
    print("\n🧪 Testing Multipart Upload - Invalid File Type")
    
    text_data = b"This is not an image file"
    
    files = {
        'file': ('test.txt', text_data, 'text/plain')
    }
    
    response = requests.post(f"{BASE_URL}/upload-image", files=files)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 400 and "image" in response.text.lower():
        print("✅ SUCCESS: Correctly rejected non-image file")
        return True
    else:
        print("❌ FAILED: Should have rejected non-image file")
        return False

def test_static_file_access(upload_data):
    """Test access to uploaded files via /uploads/ static route"""
    if not upload_data:
        print("\n🧪 Testing Static File Access - SKIPPED (no upload data)")
        return False
        
    print("\n🧪 Testing Static File Access")
    
    image_url = upload_data["imageUrl"]
    full_url = f"https://wishful-moon.preview.emergentagent.com{image_url}"
    
    print(f"Trying to access: {full_url}")
    
    response = requests.get(full_url)
    
    print(f"Status Code: {response.status_code}")
    print(f"Content-Type: {response.headers.get('content-type', 'Not set')}")
    print(f"Content-Length: {response.headers.get('content-length', 'Not set')}")
    
    if response.status_code == 200:
        content_type = response.headers.get('content-type', '')
        if content_type.startswith('image/'):
            print("✅ SUCCESS: Image accessible with correct content type")
            return True
        else:
            print(f"❌ FAILED: Wrong content type: {content_type}")
            print(f"Response preview: {response.text[:200]}...")
            return False
    else:
        print(f"❌ FAILED: HTTP {response.status_code}")
        return False

if __name__ == "__main__":
    print("🖼️ FOCUSED IMAGE UPLOAD API TESTING")
    print("=" * 60)
    
    # Test valid uploads first
    base64_result = test_upload_base64_valid()
    multipart_result = test_upload_multipart_valid()
    
    # Test size limits
    test_upload_base64_size_limit()
    test_upload_multipart_size_limit()
    
    # Test invalid file type
    test_upload_multipart_invalid_type()
    
    # Test static file access
    test_static_file_access(base64_result)
    
    print("\n" + "=" * 60)
    print("🏁 FOCUSED TESTING COMPLETE")