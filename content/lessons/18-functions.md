title: Functions
group: Functions
summary: Name a block of code and run it whenever you want.
---
# What you will learn
• make a function with def
• call a function
• split a program into small jobs

# What is a function?
A function is a named block of code. It is like a recipe. You write it once. Then you can follow it any time.

# How to make a function
1. Type def.
2. Type a name.
3. Add ( ) and a colon :
4. Indent the code that belongs to it.

```python run
def greet():
    print("Hello!")
    print("Welcome to the game.")

greet()
```

## What each part does
• def means "define." It makes a new function.
• greet is the name.
• ( ) goes after the name. It stays empty for now.
• The indented lines are the function body.
• greet() with no indent calls the function. To call means to run it.

# Two steps: define, then call
Defining a function does not run it. Run this code. Nothing shows up.

```python run
def cheer():
    print("Go team!")
```

Now add a new line at the bottom with no indent: cheer()

Define a function above the line that calls it.

# Why use functions?
Look at this code. It repeats the same lines.

```python run
print("**********")
print("Level 1")
print("**********")
print("**********")
print("Level 2")
print("**********")
```

A function can hold the part that repeats. This is called "Don't Repeat Yourself."

```python run
def line():
    print("**********")

line()
print("Level 1")
line()
line()
print("Level 2")
line()
```

Change the stars inside line(). Every line changes at once.

# One job for each function
Give each function one clear job. Pick a name that says what it does.

```python run
def show_title():
    print("THE LOST CAVE")

def show_rules():
    print("Find the gold. Avoid the bats.")

def show_goodbye():
    print("Thanks for playing!")

show_title()
show_rules()
show_goodbye()
```

# Your project: clean up an old program
Take your adventure or quiz. Move each part into its own function. Here is a quiz in two jobs.

```python
def question_one():
    answer = input("What is 6 + 6? ")
    if answer == "12":
        print("Correct!")
    else:
        print("The answer is 12.")

def question_two():
    answer = input("What word starts a loop that counts? ")
    if answer == "for":
        print("Correct!")
    else:
        print("The answer is for.")

question_one()
question_two()
```

## How to run it
Copy it into the Playground. Type one answer per line in the "Program input" box.

## Watch out
• Do not forget the ( ) when you call. greet() runs the function. greet alone does nothing.
• Keep the body indented.

# Try it yourself
• Add a question_three function.
• Add a function that prints a welcome message.

# Words to know
• define: to make a function
• call: to run a function

# Learn more on W3Schools
• Functions: https://www.w3schools.com/python/python_functions.asp

```cheatsheet
def greet(): | make a function
greet() | call it
```
