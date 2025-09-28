from Command_Categories import match_command_to_category

# Initialize an empty dictionary to store user commands
user_commands = {}

def add_command(command, category):
    """Add a new command to the user_commands dictionary."""
    if category not in user_commands:
        user_commands[category] = []
    if command not in user_commands[category]:
        user_commands[category].append(command)
        print(f"Added command: '{command}' to category '{category}'")
    else:
        print(f"Command '{command}' already exists in category '{category}'")

def delete_command(command, category):
    """Delete a command from the user_commands dictionary."""
    if category in user_commands and command in user_commands[category]:
        user_commands[category].remove(command)
        print(f"Deleted command: '{command}' from category '{category}'")
    else:
        print(f"Command '{command}' not found in category '{category}'")

def clear_all_commands():
    """Clear all commands from user_commands."""
    user_commands.clear()
    print("All commands have been deleted.")

def match_command(command):
    """Match a command to its category based on the variations."""
    category = match_command_to_category(command)
    if category:
        print(f"Command '{command}' matched to category '{category}'")
        return category
    else:
        print(f"Command '{command}' not recognized.")
        return None