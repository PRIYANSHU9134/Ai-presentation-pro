command_categories = {
    "open_ppt": ["open ppt", "open presentation", "ppt open", "open", "launch presentation"],
    "close_ppt": ["close ppt", "close presentation", "shut down ppt", "quit presentation"],
    "start_presentation": ["begin presentation", "launch ppt", "start presentation", "start slideshow", "begin slideshow", "run presentation"],
    "end_presentation": ["end presentation", "stop presentation", "exit slideshow", "stop slideshow", "close slideshow", "quit slideshow", "end slideshow"],
    "next_slide": ["next slide", "next page", "move forward", "go forward", "forward slide"],
    "previous_slide": ["previous slide", "previous page", "move back", "go back", "back slide", "last slide"],
    "go_to_slide": ["go to slide", "jump to slide", "navigate to slide", "slide number"],
    "highlight_lines": ["highlight lines", "highlight line", "mark line", "select line"],
    "highlight_word": ["highlight word", "mark word", "select word", "emphasize word", "find and highlight"],
    "highlight_title": ["highlight title", "mark title", "select title", "emphasize title", "highlight heading"],
    "active_mode": ["active mode", "voice mode", "speaking mode", "audio mode", "sound on", "voice on"],
    "silent_mode": ["silent mode", "quiet mode", "mute mode", "text mode", "sound off", "voice off"],
    "read_slide": ["read slide", "speak slide", "read the slide", "read current slide", "narrate slide", "tell me the slide", "what's on the slide"],
    "read_title": ["read title", "read heading", "read topic", "what's the title", "tell me the title", "speak title", "narrate title"]
}

def match_command_to_category(command):
    """
    Match a command to its category based on predefined variations.
    """
    for category, variations in command_categories.items():
        for variation in variations:
            if variation in command.lower():
                return category
    return None
