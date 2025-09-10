#!/usr/bin/env python3
"""
Test different approaches to create >5MB images
"""

import io
from PIL import Image
import random

def method1_huge_canvas():
    """Method 1: Huge canvas with maximum quality"""
    print("Method 1: Creating 6000x6000 image with max quality...")
    img = Image.new('RGB', (6000, 6000), color='white')
    
    # Add random noise to every pixel to maximize file size
    pixels = img.load()
    for i in range(6000):
        if i % 500 == 0:
            print(f"Processing row {i}/6000...")
        for j in range(6000):
            pixels[i, j] = (random.randint(0, 255), random.randint(0, 255), random.randint(0, 255))
    
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='JPEG', quality=100)
    img_bytes.seek(0)
    data = img_bytes.getvalue()
    
    size_mb = len(data) / (1024 * 1024)
    print(f"Method 1 result: {size_mb:.2f} MB")
    return data if size_mb > 5 else None

def method2_uncompressed():
    """Method 2: Use PNG format which is less compressed"""
    print("Method 2: Creating 4000x4000 PNG with complex patterns...")
    img = Image.new('RGB', (4000, 4000), color='white')
    
    # Create complex patterns
    pixels = img.load()
    for i in range(4000):
        if i % 400 == 0:
            print(f"Processing row {i}/4000...")
        for j in range(4000):
            # Create complex mathematical patterns
            r = int((i * j * 0.1) % 255)
            g = int((i + j * 0.5) % 255)
            b = int((i - j * 0.3) % 255)
            pixels[i, j] = (r, g, b)
    
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='PNG')  # PNG is less compressed
    img_bytes.seek(0)
    data = img_bytes.getvalue()
    
    size_mb = len(data) / (1024 * 1024)
    print(f"Method 2 result: {size_mb:.2f} MB")
    return data if size_mb > 5 else None

def method3_simple_large():
    """Method 3: Simple approach with very large dimensions"""
    print("Method 3: Creating 8000x8000 simple image...")
    img = Image.new('RGB', (8000, 8000), color='red')
    
    # Add some variation to prevent compression
    for i in range(0, 8000, 100):
        for j in range(0, 8000, 100):
            color = (i % 255, j % 255, (i + j) % 255)
            for x in range(i, min(i + 50, 8000)):
                for y in range(j, min(j + 50, 8000)):
                    img.putpixel((x, y), color)
    
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='JPEG', quality=100)
    img_bytes.seek(0)
    data = img_bytes.getvalue()
    
    size_mb = len(data) / (1024 * 1024)
    print(f"Method 3 result: {size_mb:.2f} MB")
    return data if size_mb > 5 else None

if __name__ == "__main__":
    print("🖼️ Testing Large Image Creation Methods")
    print("=" * 60)
    
    # Try method 3 first (simplest)
    large_data = method3_simple_large()
    
    if large_data:
        print("✅ SUCCESS: Found method to create >5MB image")
    else:
        print("❌ All methods failed to create >5MB image")
        print("This might be due to JPEG compression being very efficient")
        print("Let's try PNG format...")
        large_data = method2_uncompressed()
        
        if large_data:
            print("✅ SUCCESS: PNG method worked")
        else:
            print("❌ Even PNG method failed")