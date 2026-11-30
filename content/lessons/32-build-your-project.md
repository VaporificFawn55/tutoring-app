title: Build Your Project
group: Projects
summary: Build the main parts and test each one.
---
# What you will learn
• build the main functions from your plan
• test each piece right after you write it

# Your goal
Get the main loop working. The main loop is the loop that keeps your program going.

# How to build
1. Read your plan again.
2. Pick one function.
3. Write it.
4. Test it.
5. Fix it, then pick the next one.

The examples below use the pet simulator. Use the same steps for your own idea.

# Build one function and test it

```python run
def feed(pet):
    pet["food"] += 10
    print(f"{pet['name']} enjoyed the snack.")

pet = {"name": "Pip", "food": 50, "fun": 50}
feed(pet)
print(pet["food"])
```

## What each part does
• pet["food"] += 10 adds 10 to the pet's food.
• The last three lines are a test. You expect to see 60.
• A function can change a dictionary you send in, so you do not need return here.

# Add the next ones

```python run
def play(pet):
    pet["fun"] += 15
    pet["food"] -= 5

def show(pet):
    for key, value in pet.items():
        print(f"{key}: {value}")

pet = {"name": "Pip", "food": 50, "fun": 50}
play(pet)
show(pet)
```

# Connect them with the main loop

```python
def feed(pet):
    pet["food"] += 10
    print(f"{pet['name']} enjoyed the snack.")

def play(pet):
    pet["fun"] += 15
    pet["food"] -= 5

def show(pet):
    for key, value in pet.items():
        print(f"{key}: {value}")

def main():
    pet = {"name": "Pip", "food": 50, "fun": 50}
    choice = ""
    while choice != "quit":
        choice = input("feed, play, show, or quit? ")
        if choice == "feed":
            feed(pet)
        elif choice == "play":
            play(pet)
        elif choice == "show":
            show(pet)
    print("Bye!")

main()
```

Sample answers for the Playground, one per line:

    feed
    play
    show
    quit

# When something is wrong
Ask: "What does this variable hold right now?" Add a print() to see it. Take it out when the bug is fixed.

# Save a working copy
When your program works, save a copy, like pet_v1.py. Do this before any big change. If the new version breaks, you can go back.

# Challenge
Try new ideas on a COPY of your project. Do not break the working version.

# Words to know
• main loop: the loop that keeps the program going
• test: run code to check that it works

# Learn more on W3Schools
• Functions: https://www.w3schools.com/python/python_functions.asp
• Dictionaries: https://www.w3schools.com/python/python_dictionaries.asp
• while loops: https://www.w3schools.com/python/python_while_loops.asp
