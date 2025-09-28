#!/usr/bin/env python3
"""
Test script to verify upload functionality
"""
import requests
import json
import os
import sys
from pathlib import Path

def test_backend_connection():
    """Test if backend is running"""
    try:
        response = requests.get("http://localhost:8001/", timeout=5)
        if response.status_code == 200:
            print("✅ Backend is running:", response.json().get("message", ""))
            return True
        else:
            print(f"❌ Backend returned status code: {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ Cannot connect to backend: {e}")
        return False

def test_upload_endpoint():
    """Test upload endpoint with a dummy file"""
    print("\n📤 Testing upload functionality...")
    
    # Create a dummy PowerPoint file for testing
    dummy_content = b"dummy pptx content for testing"
    
    try:
        files = {'file': ('test.pptx', dummy_content, 'application/vnd.openxmlformats-officedocument.presentationml.presentation')}
        response = requests.post("http://localhost:8001/upload", files=files, timeout=10)
        
        if response.status_code == 200:
            result = response.json()
            print("✅ Upload successful!")
            print(f"   File ID: {result.get('file_id')}")
            print(f"   Filename: {result.get('filename')}")
            print(f"   File Path: {result.get('file_path')}")
            return True
        else:
            print(f"❌ Upload failed with status code: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Upload request failed: {e}")
        return False

def check_uploads_directory():
    """Check uploads directory"""
    uploads_dir = Path("uploads")
    print(f"\n📁 Checking uploads directory: {uploads_dir.absolute()}")
    
    if uploads_dir.exists():
        print("✅ Uploads directory exists")
        files = list(uploads_dir.glob("*.pptx"))
        print(f"   Found {len(files)} PowerPoint files:")
        for file in files[-5:]:  # Show last 5 files
            print(f"     - {file.name} ({file.stat().st_size} bytes)")
        return True
    else:
        print("❌ Uploads directory does not exist")
        try:
            uploads_dir.mkdir(exist_ok=True)
            print("✅ Created uploads directory")
            return True
        except Exception as e:
            print(f"❌ Failed to create uploads directory: {e}")
            return False

def main():
    print("🔍 PPT Voice Assistant Upload Test")
    print("=" * 40)
    
    # Test 1: Backend connection
    if not test_backend_connection():
        print("\n💡 To fix:")
        print("   1. Make sure backend is running: python backend_server.py")
        print("   2. Check if port 8001 is available")
        return False
    
    # Test 2: Uploads directory
    if not check_uploads_directory():
        return False
    
    # Test 3: Upload functionality
    if not test_upload_endpoint():
        print("\n💡 To fix:")
        print("   1. Check backend server logs for errors")
        print("   2. Verify file upload permissions")
        return False
    
    print("\n🎉 All tests passed! Upload functionality is working.")
    print("\n📱 If frontend upload is still not working:")
    print("   1. Check browser developer console for JavaScript errors")
    print("   2. Verify frontend is connecting to http://localhost:8001")
    print("   3. Check for CORS issues in browser network tab")
    
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)