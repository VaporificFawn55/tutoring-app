title: Silly Story
group: Projects
summary: Build a story that changes with your words.
---
# What you will learn
• save words in variables
• drop them into a story
• ask the user for the words

# How to build a story program
A story program saves silly words in variables. Then it drops them into a story.
1. Make a variable for each word.
2. Use f-strings to print the story.
3. Run it and read it out loud.

```python run
# My silly story
animal = "penguin"
food = "tacos"
place = "the moon"
count = 7

print(f"One day, a {animal} flew to {place}.")
print(f"It ate {count} plates of {food}.")
```

## What each part does
• animal, food, and place hold strings.
• count holds an int.
• Each { } is swapped for the value in that variable.

# How to add math to your story
You can do math with number variables.

```python run
age = 12
count = 7

print(f"In 5 years you will be {age + 5}.")
total = count * 3
print(f"After three days, the penguin ate {total} plates.")
```

## What each part does
• {age + 5} adds 5 to your age and shows the answer.
• total = count * 3 saves the answer in a new variable.
• The last line shows what is in total.

# Your project
Write your own story.
• Use at least 4 variables.
• Use at least 1 number.
• Do at least 1 math problem.
• Add a comment at the top.

# Explain your code
Say what each line does, out loud. If one line is hard to explain, ask about it. That is how you find what to practice.

# Your project: a story that asks for words
Change your story program so the user picks the words.

```python
animal = input("Name an animal: ")
place = input("Name a place: ")
food = input("Name a food: ")
count = int(input("Pick a number: "))

print(f"One day, a {animal} went to {place}.")
print(f"It ate {count} plates of {food}.")
print(f"The next day it ate {count * 2} plates!")
```

Sample answers for the "Program input" box:

    frog
    the library
    noodles
    4

## How to run it
This program asks questions. Copy it into the Playground tab. Type one answer per line in the "Program input" box. Then press Run.

# Try it yourself
• Add one more question.
• Let someone else play your story.

# Challenge
Add two more variables and one more math problem to your story. Make sure it still runs.

# Learn more on W3Schools
• f-strings: https://www.w3schools.com/python/python_string_formatting.asp
• User input: https://www.w3schools.com/python/python_user_input.asp
