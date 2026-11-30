title: Plan Your Project
group: Projects
summary: Pick your own project and write a plan.
---
# What you will learn
• choose your final project
• break it into features and functions
• write pseudocode

The final project is called a capstone. It uses many things you have learned.

# Step 1: brainstorm
Write down every idea you have. Do not judge them yet. Then pick one small enough to finish soon. Good choices:
• a text game
• a quiz
• a tracker, like for books or chores
• a simulator, like a pet you take care of

A small finished project is better than a big unfinished one.

# Step 2: list the features
A feature is one thing your program can do. Sort them into two groups. Here is an example for a pet simulator.

Must have:
• feed the pet
• play with the pet
• show how the pet is doing
• quit

Nice to have:
• save the pet to a file
• random events

Build the "must have" list first.

# Step 3: match features to functions and data
• Data: a dictionary for the pet, with name, food, and fun
• feed(pet): adds to food
• play(pet): adds to fun
• show(pet): prints the numbers
• main(): runs the menu

# Step 4: write pseudocode
Pseudocode is a plan written in plain words. It looks a bit like code, but Python cannot run it.

    make the pet
    repeat until the user quits:
        ask what to do
        if feed: add food
        if play: add fun
        if show: print the pet
    say goodbye

# How to turn a plan into a skeleton
A skeleton has the function names but not the code yet.
1. Write a comment that says what each part does.
2. Write the def line.
3. Write pass inside.

```python run
# Pet simulator

# Add to the pet's food.
def feed(pet):
    pass

# Add to the pet's fun.
def play(pet):
    pass

# Print how the pet is doing.
def show(pet):
    pass

# Run the menu.
def main():
    print("The skeleton runs!")

main()
```

## What each part does
• Each # comment explains one function.
• pass means "do nothing for now." A function cannot be empty, and a comment alone does not count.
• main() proves the file runs with no errors.

# Your job
• Write your feature list.
• Write your pseudocode.
• Make your skeleton and run it.

# Words to know
• capstone: your big final project
• feature: one thing a program can do
• pseudocode: a plan in plain words
• skeleton: the empty frame of a program

# Learn more on W3Schools
• Functions: https://www.w3schools.com/python/python_functions.asp
• pass: https://www.w3schools.com/python/python_if_pass.asp
• Comments: https://www.w3schools.com/python/python_comments.asp
