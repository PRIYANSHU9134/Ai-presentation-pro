import pyttsx3

class Engine:
    def __init__(self):
        self.text_to_speech = pyttsx3.init()

    def output(self, input_string, mode):
        if mode == 1:
            self.text_to_speech.say(input_string)
            self.text_to_speech.runAndWait()
        elif mode == 0:
            print(input_string)