import win32com.client


class PPTHighlighter:
    def __init__(self, ppt_control):
        self.ppt_control = ppt_control

    def highlight_lines(self, line_number):
      """Highlights a specific line on the current slide by line number."""
      slide = self._get_current_slide()

    # Check if the line number is valid
      if line_number < 1:
        raise ValueError("Line number must be 1 or greater.")

      current_line = 1  # To track visible line numbers across all text boxes

    # Loop through all shapes in the slide
      for shape in slide.Shapes:
           if shape.HasTextFrame and shape.TextFrame.HasText:
            text_frame = shape.TextFrame.TextRange
            paragraphs_count = text_frame.Paragraphs().Count  # Get the total number of paragraphs in this shape

            for i in range(1, paragraphs_count + 1):  # Paragraphs are 1-based
                if current_line == line_number:
                    paragraph = text_frame.Paragraphs(i)
                    paragraph.Font.Color.RGB = 0xFFFF00  # Yellow highlight
                    print(f"Line {line_number} highlighted successfully in text box '{shape.Name}'.")
                    return
                current_line += 1

    # If no valid line was found
      raise ValueError(f"Line number {line_number} is invalid or no text found across text boxes on this slide.")
 

    def highlight_word(self, word):
    
     slide = self._get_current_slide()
     highlighted_count = 0  # Keep track of the number of highlights

     for shape in slide.Shapes:
        if shape.HasTextFrame and shape.TextFrame.HasText:
            text_frame = shape.TextFrame.TextRange
            start_pos = 0
            while True:
                # Perform case-insensitive search
                start_pos = text_frame.Text.lower().find(word.lower(), start_pos)
                if start_pos == -1:
                    break
                end_pos = start_pos + len(word)
                # Highlight the word
                text_frame.Characters(start_pos + 1, end_pos - start_pos).Font.Color.RGB = 0xFFF000  # Yellow highlight
                highlighted_count += 1
                start_pos = end_pos  # Move past the current occurrence
        
     if highlighted_count > 0:
        print(f"Highlighted {highlighted_count} occurrences of '{word}' successfully.")
     else:
        print(f"No occurrences of '{word}' found on the current slide.")


    def highlight_title(self):
        """Highlights the title text of the current slide."""
        slide = self._get_current_slide()
        title_shape = slide.Shapes.Title
        if title_shape and title_shape.HasTextFrame:
            text_frame = title_shape.TextFrame.TextRange
            text_frame.Font.Color.RGB = 0xFFF000  # Yellow highlight
            text_frame.Font.Bold = True
            print("Title highlighted successfully.")
        else:
            print("No title found on the current slide.")

    def _get_current_slide(self):
        """Retrieve the currently viewed slide."""
        slide = self.ppt_control.get_active_slide()
        if slide:
            return slide
        else:
            raise RuntimeError("No active slide found. Ensure presentation is running in Slide Show mode.")


class PowerPointControl:
    def __init__(self, file_path):
        self.app = win32com.client.Dispatch("PowerPoint.Application")
        self.presentation = None
        if file_path:
            print(f"Opening PowerPoint file: {file_path}")
            self.presentation = self.app.Presentations.Open(file_path)
        elif self.app.ActivePresentation:
            print("Using the currently active PowerPoint presentation.")
            self.presentation = self.app.ActivePresentation
        else:
            raise RuntimeError("No PowerPoint file specified and no active presentation found.")

    def get_active_slide(self):
        """Retrieve the current slide in Slide Show mode."""
        try:
            slide_show_window = self.presentation.SlideShowWindow
            return slide_show_window.View.Slide
        except AttributeError:
            raise RuntimeError("No active slide show window found. Start the slide show and try again.")
