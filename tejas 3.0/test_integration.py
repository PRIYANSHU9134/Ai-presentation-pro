#!/usr/bin/env python3
"""
Test script to verify PPT Voice Assistant integration
"""
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

def test_imports():
    """Test if all required modules can be imported"""
    print("Testing module imports...")
    
    try:
        from PPT_Controls import PPTControl
        print("✓ PPT_Controls imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import PPT_Controls: {e}")
        return False
    
    try:
        from PPT_Highlighters import PPTHighlighter
        print("✓ PPT_Highlighters imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import PPT_Highlighters: {e}")
        return False
    
    try:
        from PPTReaderSimplified import PPTReaderSimplified
        print("✓ PPTReaderSimplified imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import PPTReaderSimplified: {e}")
        return False
    
    try:
        from Command_Manager import match_command
        print("✓ Command_Manager imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import Command_Manager: {e}")
        return False
    
    try:
        from Command_Categories import match_command_to_category
        print("✓ Command_Categories imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import Command_Categories: {e}")
        return False
    
    try:
        from Accessing_Project import Engine
        print("✓ Accessing_Project imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import Accessing_Project: {e}")
        return False
    
    try:
        import fastapi
        print("✓ FastAPI imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import FastAPI: {e}")
        print("Install with: pip install fastapi")
        return False
    
    try:
        import uvicorn
        print("✓ Uvicorn imported successfully")
    except ImportError as e:
        print(f"✗ Failed to import Uvicorn: {e}")
        print("Install with: pip install uvicorn")
        return False
    
    return True

def test_command_recognition():
    """Test enhanced command recognition"""
    print("\nTesting command recognition...")
    
    from Command_Categories import match_command_to_category
    
    test_commands = [
        ("next slide", "next_slide"),
        ("exit slideshow", "end_presentation"), 
        ("highlight word hello", "highlight_word"),
        ("read title", "read_title"),
        ("active mode", "active_mode"),
        ("silent mode", "silent_mode"),
        ("what's the title", "read_title"),
        ("voice on", "active_mode"),
        ("stop slideshow", "end_presentation")
    ]
    
    all_passed = True
    for command, expected in test_commands:
        result = match_command_to_category(command)
        if result == expected:
            print(f"✓ '{command}' -> '{result}'")
        else:
            print(f"✗ '{command}' -> '{result}' (expected '{expected}')")
            all_passed = False
    
    return all_passed

def test_backend_components():
    """Test backend component initialization"""
    print("\nTesting backend component initialization...")
    
    try:
        from backend_server import VoiceAssistantManager
        manager = VoiceAssistantManager()
        print("✓ VoiceAssistantManager created successfully")
        
        # Test basic properties
        assert hasattr(manager, 'is_running'), "Manager should have is_running attribute"
        assert hasattr(manager, 'voice_mode'), "Manager should have voice_mode attribute"
        assert manager.voice_mode == 1, "Default voice mode should be 1 (active)"
        print("✓ Manager has correct default properties")
        
        return True
        
    except Exception as e:
        print(f"✗ Failed to test backend components: {e}")
        return False

def main():
    """Run all tests"""
    print("PPT Voice Assistant Integration Test")
    print("=" * 50)
    
    tests_passed = 0
    total_tests = 3
    
    if test_imports():
        tests_passed += 1
        print("\n✓ All imports successful")
    else:
        print("\n✗ Some imports failed")
    
    if test_command_recognition():
        tests_passed += 1
        print("\n✓ Command recognition working")
    else:
        print("\n✗ Command recognition issues found")
    
    if test_backend_components():
        tests_passed += 1
        print("\n✓ Backend components working")
    else:
        print("\n✗ Backend component issues found")
    
    print("\n" + "=" * 50)
    print(f"Test Results: {tests_passed}/{total_tests} passed")
    
    if tests_passed == total_tests:
        print("🎉 All tests passed! Your integration is ready.")
        print("\nNext steps:")
        print("1. Start the backend server: python backend_server.py")
        print("2. Start the frontend: cd voice-magic-present-main && npm run dev")
        print("3. Open http://localhost:5173 in your browser")
    else:
        print("❌ Some tests failed. Please check the issues above.")
        print("Make sure all dependencies are installed:")
        print("pip install -r requirements.txt")
    
    return tests_passed == total_tests

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)