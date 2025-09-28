import win32com.client  # Requires pywin32

class PPTReaderSimplified:
    def __init__(self, ppt_control):
        """Initialize the PPTReader with an already opened PowerPoint presentation through PPTControl."""
        self.ppt_control = ppt_control

    def read_slide_title(self):
        """Reads out the title of the currently active slide."""
        try:
            slide_show_view = self.ppt_control.application.SlideShowWindows(1).View
            slide = slide_show_view.Slide

            # Read title if available
            title = slide.Shapes.Title.TextFrame.TextRange.Text if slide.Shapes.Title else "No title found."
            return title
        except Exception as e:
            return f"Error reading slide title: {e}"

    def read_slide_content(self):
        """Reads out the content of the currently active slide."""
        try:
            slide_show_view = self.ppt_control.application.SlideShowWindows(1).View
            slide = slide_show_view.Slide

            content = []
            for shape in slide.Shapes:
                if shape.HasTextFrame and shape.TextFrame.HasText:
                    text = shape.TextFrame.TextRange.Text.strip()
                    if text:
                        content.append(text)
            if not content:
                return "No additional content found on this slide."
            return content
        except Exception as e:
            return f"Error reading slide content: {e}"