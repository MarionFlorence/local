#!/usr/bin/env python3
"""
Test to create a truly large image >5MB
"""

import io
from PIL import Image
import base64

def create_massive_image():
    """Create a truly massive image >5MB"""
    # Create a very large image with high resolution
    width, height = 5000, 5000  # 25 megapixels
    
    print(f"Creating {width}x{height} image...")
    
    # Create base image
    img = Image.new('RGB', (width, height), color='red')
    
    # Add lots of detail to increase file size
    print("Adding detail patterns...")
    for i in range(0, width, 50):
        for j in range(0, height, 50):
            # Create complex patterns
            color = ((i * j) % 255, (i + j) % 255, (i - j) % 255)
            # Draw small rectangles with varying colors
            for x in range(i, min(i + 25, width)):
                for y in range(j, min(j + 25, height)):
                    img.putpixel((x, y), color)
    
    print("Saving to bytes...")
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='JPEG', quality=100)  # Maximum quality
    img_bytes.seek(0)
    data = img_bytes.getvalue()
    
    size_mb = len(data) / (1024 * 1024)
    print(f"Final image size: {size_mb:.2f} MB")
    
    return data

if __name__ == "__main__":
    print("🖼️ Creating Large Test Image")
    large_data = create_massive_image()
    
    # Test base64 encoding size
    base64_data = base64.b64encode(large_data)
    base64_size_mb = len(base64_data) / (1024 * 1024)
    print(f"Base64 encoded size: {base64_size_mb:.2f} MB")
    
    if len(large_data) > 5 * 1024 * 1024:
        print("✅ SUCCESS: Image is larger than 5MB")
    else:
        print("❌ FAILED: Image is still smaller than 5MB")