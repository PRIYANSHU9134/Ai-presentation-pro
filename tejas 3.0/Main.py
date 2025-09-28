import speech_recognition as sr
from PPT_Highlighters import PPTHighlighter
from PPT_Controls import PPTControl
from PPTReaderSimplified import PPTReaderSimplified  # Import the simplified reader class8
from Command_Manager import add_command, delete_command, clear_all_commands, match_command
from Accessing_Project import Engine  # Assuming you have this Engine class to handle output
from Noise_Cancellation import reduce_noise  # Importing noise cancellation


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
            except sr.RequestError as e:
                continue

            # Exit the program if the command is "exit"
            if "exit" in command:
                engine.output("Exiting the voice assistant. Goodbye!", Mode)
                break

            # Manage user commands (add, delete, clear)
            if "add command" in command:
                parts = command.split("add command ")
                if len(parts) > 1:
                    command_to_add = parts[1]
                    category = match_command(command_to_add)
                    if category:
                        add_command(command_to_add, category)
                    else:
                        engine.output(f"Command '{command_to_add}' not recognized.", Mode)
 
            elif "delete command" in command:
                parts = command.split("delete command ")
                if len(parts) > 1:
                    command_to_delete = parts[1]
                    category = match_command(command_to_delete)
                    if category:
                        delete_command(command_to_delete, category)
                    else:
                        engine.output(f"Command '{command_to_delete}' not recognized.", Mode)

            elif "clear all commands" in command:
                clear_all_commands()

            # Match the command to its category and perform corresponding action
            command_action = None
            if "read title" in command:
                command_action = "read_title"
            elif "read slide" in command:
                command_action = "read_slide"
            else:
                command_action = match_command(command)

            if command_action:
                if command_action == "open_ppt":
                    filepath = "C:\\Users\\pk913\\OneDrive\\Desktop\\PPT VOICE ASSISTANT1.pptx" # Update this path to your file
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
                    try:
                        ppt_control.close_presentation()
                    except Exception as e:
                        engine.output("Presentation ended or already closed.", Mode)

                elif command_action == "next_slide":
                    engine.output("Moving to the next slide.", Mode)
                    try:
                        ppt_control.next_slide()
                    except Exception as e:
                        engine.output("Cannot move to next slide. Make sure presentation is running.", Mode)

                elif command_action == "previous_slide":
                    engine.output("Returning to the previous slide.", Mode)
                    try:
                        ppt_control.previous_slide()
                    except Exception as e:
                        engine.output("Cannot move to previous slide. Make sure presentation is running.", Mode)

                elif command_action == "go_to_slide":
                    try:
                        slide_number = int(command.split()[-1])
                        engine.output(f"Going to slide {slide_number}.", Mode)
                        ppt_control.go_to_slide(slide_number)
                    except ValueError:
                        engine.output("Invalid slide number. Please provide a valid number.", Mode)
                    except Exception as e:
                        engine.output("Cannot navigate to slide. Make sure presentation is running.", Mode)

                elif "highlight title" in command:
                    engine.output("Highlighting the title of the current slide...", Mode)
                    try:
                        ppt_highlighter.highlight_title()
                    except Exception as e:
                        engine.output(f"Error: {e}", Mode)

                elif "highlight line" in command:
                    parts = command.split("highlight line ")
                    if len(parts) > 1:
                        try:
                            line_number = int(parts[1])
                            engine.output(f"Highlighting line {line_number}...", Mode)
                            ppt_highlighter.highlight_lines(line_number)
                        except ValueError:
                            engine.output("Invalid line number. Please provide a valid number.", Mode)
                        except Exception as e:
                            engine.output(f"Error: {e}", Mode)
                    else:
                        engine.output("Please specify a line number to highlight.", Mode)

                elif "highlight word" in command:
                    parts = command.split("highlight word ")
                    if len(parts) > 1:
                        word = parts[1].strip()
                        engine.output(f"Highlighting occurrences of the word '{word}'...", Mode)
                        try:
                            ppt_highlighter.highlight_word(word)
                        except Exception as e:
                            engine.output(f"Error: {e}", Mode)
                    else:
                        engine.output("Please specify a word to highlight.", Mode)

                elif command_action == "read_title":
                    engine.output("Reading slide title.", Mode)
                    try:
                        title = ppt_reader.read_slide_title()
                        if title and title != "No title found.":
                            engine.output(f"Title: {title}", Mode)
                        else:
                            engine.output("No title found on current slide.", Mode)
                    except Exception as e:
                        engine.output("Cannot read title. Make sure presentation is running in slideshow mode.", Mode)

                elif command_action == "read_slide":
                    engine.output("Reading slide content.", Mode)
                    try:
                        content = ppt_reader.read_slide_content()
                        if isinstance(content, list) and content:
                            engine.output(f"Slide content: {' '.join(content)}", Mode)
                        elif isinstance(content, str) and content != "No additional content found on this slide.":
                            engine.output(f"Slide content: {content}", Mode)
                        else:
                            engine.output("No content found on current slide.", Mode)
                    except Exception as e:
                        engine.output("Cannot read slide content. Make sure presentation is running in slideshow mode.", Mode)

                elif command_action == "active_mode":
                    Mode = 1
                    engine.output("Switching to active mode. Voice feedback is now enabled.", Mode)

                elif command_action == "silent_mode":
                    Mode = 0
                    engine.output("Switching to silent mode. Voice feedback is now disabled.", Mode)

                else:
                    engine.output(f"Command '{command}' not recognized.", Mode)


if __name__ == "__main__":
    main()
