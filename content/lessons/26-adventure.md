title: Adventure Story
group: Projects
summary: Make a story where the player chooses the path.
---
# What you will learn
• use if, elif, and else in a story
• give the player real choices

# Your project: choose your own adventure
Pick any theme you like: space, a castle, the ocean. Give the player 2 or 3 choices.

```python
print("You are on a space ship. An alarm rings!")
choice = input("Go to the engine or the bridge? ")

if choice == "engine":
    tool = input("Take the wrench or the tape? ")
    if tool == "wrench":
        print("You fix the engine. You win!")
    else:
        print("The tape does not hold. You drift away.")
elif choice == "bridge":
    print("The captain gives you a medal. You win!")
else:
    print("You hide in a closet. The end.")
```

## How to run it
Copy it into the Playground tab. In the "Program input" box, type one choice per line, like this:

    engine
    wrench

# Challenge
Add one more branch or ending to your adventure.

# Learn more on W3Schools
• if: https://www.w3schools.com/python/python_conditions.asp
• Nested if: https://www.w3schools.com/python/python_if_nested_if.asp
