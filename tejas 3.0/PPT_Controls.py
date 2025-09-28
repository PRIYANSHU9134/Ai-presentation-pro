import os
import win32com.client  # type: ignore

class PPTControl:
    def __init__(self):
        self.application = None
        self.presentation = None

    def open_ppt(self, filepath):  # ok
        if not os.path.exists(filepath):
            raise FileNotFoundError("Specified file does not exist.")
        
        # Convert to absolute path and normalize separators
        abs_filepath = os.path.abspath(filepath)
        print(f"Opening PowerPoint file: {abs_filepath}")
        
        try:
            self.application = win32com.client.Dispatch("PowerPoint.Application")
            self.application.Visible = True
            
            # Try to open the presentation
            self.presentation = self.application.Presentations.Open(abs_filepath, ReadOnly=False, Untitled=False, WithWindow=True)
            print("PowerPoint file opened successfully")
            
        except Exception as e:
            print(f"Error opening PowerPoint file: {e}")
            # Clean up if there was an error
            if self.application:
                try:
                    self.application.Quit()
                except:
                    pass
                self.application = None
            raise

    def close_ppt(self):  # ok
        try:
            if self.presentation:
                self.presentation.Close()
                self.presentation = None
                print("PowerPoint presentation closed")
        except Exception as e:
            print(f"Error closing presentation: {e}")
            self.presentation = None
        
        try:
            if self.application:
                self.application.Quit()
                self.application = None
                print("PowerPoint application closed")
        except Exception as e:
            print(f"Error closing PowerPoint application: {e}")
            self.application = None

    def start_presentation(self):  # ok
        if self.presentation:
            self.presentation.SlideShowSettings.Run()

    def close_presentation(self):  # ok
        if self.application and self.presentation:
            slide_show = self.application.SlideShowWindows(1)
            slide_show.View.Exit()

    def next_slide(self):  # ok
        if self.application:
            self.application.SlideShowWindows(1).View.Next()

    def previous_slide(self):  # ok
        if self.application:
            self.application.SlideShowWindows(1).View.Previous()

    def go_to_slide(self, slide_number):  # ok
        if self.application:
            self.application.SlideShowWindows(1).View.GotoSlide(slide_number)

    def get_active_slide(self):
        """Retrieve the currently active slide during the presentation."""
        if self.application and self.presentation:
            slide_show = self.application.SlideShowWindows(1)
            return slide_show.View.Slide
        return None