#!/usr/bin/env python3
"""
Test only the size limit functionality
"""

import requests
import base64
import io
from PIL import Image

BASE_URL = "https://dreamboard-moodly.preview.emergentagent.com/api"

def create_large_image():
    """Create a large image >5MB"""
    width, height = 8000, 8000
    print(f"Creating {width}x{height} image...")
    
    img = Image.new('RGB', (width, height), color='red')
    
    # Add variation to prevent compression
    for i in range(0, width, 100):
        for j in range(0, height, 100):
            color = (i % 255, j % 255, (i + j) % 255)
            for x in range(i, min(i + 50, width)):
                for y in range(j, min(j + 50, height)):
                    img.putpixel((x, y), color)
    
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='JPEG', quality=100)
    img_bytes.seek(0)
    data = img_bytes.getvalue()
    
    size_mb = len(data) / (1024 * 1024)
    print(f"Created image of size: {size_mb:.2f} MB")
    
    return data

def test_base64_size_limit():
    """Test base64 upload size limit"""
    print("\n🧪 Testing Base64 Size Limit")
    
    large_data = create_large_image()
    base64_data = base64.b64encode(large_data).decode('utf-8')
    
    payload = {
        "imageData": f"data:image/jpeg;base64,{base64_data}",
        "filename": "large_test.jpg"
    }
    
    print("Sending request...")
    response = requests.post(
        f"{BASE_URL}/upload-image-base64",
        json=payload,
        headers={"Content-Type": "application/json"}
    )
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    return response.status_code == 400 and "5MB" in response.text

def test_multipart_size_limit():
    """Test multipart upload size limit"""
    print("\n🧪 Testing Multipart Size Limit")
    
    large_data = create_large_image()
    
    files = {
        'file': ('large_test.jpg', large_data, 'image/jpeg')
    }
    
    print("Sending request...")
    response = requests.post(f"{BASE_URL}/upload-image", files=files)
    
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    return response.status_code == 400 and "5MB" in response.text

if __name__ == "__main__":
    print("🧪 SIZE LIMIT TESTING")
    print("=" * 40)
    
    base64_result = test_base64_size_limit()
    multipart_result = test_multipart_size_limit()
    
    print("\n" + "=" * 40)
    print("RESULTS:")
    print(f"Base64 Size Limit: {'✅ PASS' if base64_result else '❌ FAIL'}")
    print(f"Multipart Size Limit: {'✅ PASS' if multipart_result else '❌ FAIL'}")