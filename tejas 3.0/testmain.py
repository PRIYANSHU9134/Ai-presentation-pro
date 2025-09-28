import speech_recognition as sr
from PPT_Highlighters import PPTHighlighter
from PPT_Controls import PPTControl
from PPTReaderSimplified import PPTReaderSimplified  # Import the simplified reader class
from Accessing_Project import Engine  # Assuming you have this Engine class to handle output
from Noise_Cancellation import reduce_noise  # Importing noise cancellation
from Command_Categories import match_command_to_category  # Import command categorization

def main():
    ppt_control = PPTControl()  # Initialize PPTControl to manage PowerPoint
    ppt_highlighter = PPTHighlighter(ppt_control)  # Initialize PPT highlighter
    ppt_reader = PPTReaderSimplified(ppt_control)  # Initialize the PPTReaderSimplified to read slides
    engine = Engine()  # Assuming this class handles output and interaction
    Mode = 1  # Set initial mode (1 for active mode)
    recognizer = sr.Recognizer()

    while True:
        with sr.Microphone() as source:
            engine.output("Listening for a command...", Mode)  # Output to engine for listening status
            audio = recognizer.listen(source)

            try:
                # Reduce noise and recognize the command
                cleaned_audio = reduce_noise(audio.get_wav_data())
                command = recognizer.recognize_google(sr.AudioData(cleaned_audio, source.SAMPLE_RATE, source.SAMPLE_WIDTH)).lower()
                engine.output(f"Command received: {command}", Mode)
            except sr.UnknownValueError:
                continue
            except sr.RequestError:
                continue

            # Exit the program if the command is "exit"
            if "exit" in command:
                engine.output("Exiting the voice assistant. Goodbye!", Mode)
                break

            # Match the command to its category
            command_action = match_command_to_category(command)
            if command_action:
                if command_action == "open_ppt":
                    filepath = "C:\\Users\\pk913\\OneDrive\\Desktop\\PPT VOICE ASSISTANT1.pptx"  # Update this path
                    engine.output("Opening PowerPoint presentation...", Mode)
                    ppt_control.open_ppt(filepath)

                elif command_action == "close_ppt":
                    engine.output("Closing PowerPoint presentation...", Mode)
                    ppt_control.close_ppt()

                elif command_action == "start_presentation":
                    engine.output("Starting the presentation.", Mode)
                    ppt_control.start_presentation()

                elif command_action == "end_presentation":
                    engine.output("Ending the presentation.", Mode)
                    ppt_control.close_presentation()

                elif command_action == "next_slide":
                    engine.output("Moving to the next slide.", Mode)
                    ppt_control.next_slide()

                elif command_action == "previous_slide":
                    engine.output("Returning to the previous slide.", Mode)
                    ppt_control.previous_slide()

                elif command_action == "go_to_slide":
                    try:
                        slide_number = int(command.split()[-1])
                        engine.output(f"Going to slide {slide_number}.", Mode)
                        ppt_control.go_to_slide(slide_number)
                    except ValueError:
                        engine.output("Invalid slide number. Please provide a valid number.", Mode)

                elif command_action == "highlight_title":
                    engine.output("Highlighting the title of the current slide...", Mode)
                    ppt_highlighter.highlight_title()

                elif command_action == "highlight_lines":
                    parts = command.split("highlight line ")
                    if len(parts) > 1:
                        try:
                            line_number = int(parts[1])
                            engine.output(f"Highlighting line {line_number}...", Mode)
                            ppt_highlighter.highlight_lines(line_number)
                        except ValueError:
                            engine.output("Invalid line number. Please provide a valid number.", Mode)

                elif command_action == "highlight_word":
                    parts = command.split("highlight word ")
                    if len(parts) > 1:
                        word = parts[1].strip()
                        engine.output(f"Highlighting occurrences of the word '{word}'...", Mode)
                        ppt_highlighter.highlight_word(word)

                elif command_action == "read_title":
                    engine.output("Reading slide title.", Mode)
                    title = ppt_reader.read_slide_title()
                    engine.output(f"Title: {title}", Mode)

                elif command_action == "read_slide":
                    engine.output("Reading slide content.", Mode)
                    content = ppt_reader.read_slide_content()
                    engine.output(f"Slide content: {content}", Mode)

                elif command_action == "active_mode":
                    Mode = 1
                    engine.output("Switching to active mode.", Mode)

                elif command_action == "silent_mode":
                    Mode = 0
                    engine.output("Switching to silent mode.", Mode)

                else:
                    engine.output(f"Command '{command}' not recognized.", Mode)

if __name__ == "__main__":
    main()
