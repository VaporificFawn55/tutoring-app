title: if, elif, else
group: Making Choices
summary: Make your program choose what to do.
---
# What you will learn
• write if, elif, and else
• use spaces to group code
• put an if inside another if

# How to use if
An if statement runs some code only when a condition is True.
1. Type if.
2. Type the condition.
3. End the line with a colon :
4. On the next line, press Tab or type 4 spaces. Then write your code.

```python run
age = 13
if age >= 12:
    print("You may ride!")
print("Have a nice day.")
```

## What each part does
• if starts the choice.
• age >= 12 is the condition. Python checks if it is True.
• : says "the choice code comes next."
• The line with spaces runs only when the condition is True.
• The last line has no spaces, so it always runs.

Change age to 9 and run it again.

# What is indentation?
The spaces at the start of a line are called indentation. Python uses them to group code. All lines in one group must have the same number of spaces.

# How to use else
else runs when the if condition is False. It has no condition of its own.

```python run
age = 9
if age >= 12:
    print("You may ride!")
else:
    print("Sorry, not yet.")
```

## What each part does
• else: lines up with if. It also ends with a colon.
• Only one of the two messages will show. It is never both.

# Break it on purpose: no colon

```python run
# This code has a mistake on purpose.
age = 13
if age >= 12
    print("You may ride!")
```

Python shows a SyntaxError and asks for the missing : sign. Add it and run again.

# Break it on purpose: no spaces

```python run
# This code has a mistake on purpose.
age = 13
if age >= 12:
print("You may ride!")
```

Python shows an IndentationError. Add 4 spaces before print and run again.

# Plan first
Before you code a grade machine, write down the score ranges:
• 90 or more is an A
• 80 to 89 is a B
• 70 to 79 is a C
• 60 to 69 is a D
• below 60 is an F

# How to use elif
elif is short for "else if." It checks another condition when the ones above were False.
• Start with if.
• Add as many elif lines as you need.
• End with else for everything left over.

```python run
score = 84

if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
elif score >= 60:
    print("D")
else:
    print("F")
```

## What each part does
• Python checks from top to bottom.
• 84 >= 90 is False, so Python moves down.
• 84 >= 80 is True, so it prints B.
• Then it skips all the rest. Only one branch runs.

## Order matters
If you put score >= 60 first, a score of 95 would get a D. Start with the highest number.

## Ask for the score
This grade machine asks the user for a number. Run it in the Playground and type a score, like 95, in the "Program input" box.

```python
score = int(input("What is the score? "))

if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
elif score >= 60:
    print("D")
else:
    print("F")
```

# Using and, or in an if

```python run
temp = 75
is_sunny = True

if temp > 70 and is_sunny:
    print("Go to the park.")
elif temp > 70 or is_sunny:
    print("A short walk sounds good.")
else:
    print("Stay in and code.")
```

## What each part does
• The first line needs both parts to be True.
• The elif line needs only one part to be True.

# An if inside an if
This is called a nested if. The inside choice is checked only when the outside one is True. It needs more spaces.

```python run
has_key = True
door = "red"

if has_key:
    if door == "red":
        print("The key opens the red door!")
    else:
        print("The key does not fit.")
else:
    print("You need a key.")
```

## What each part does
• if has_key: is the outside choice.
• if door == "red": is the inside choice. It is indented 4 spaces.
• Each else lines up with the if it belongs to.

# A quiz that reacts

```python
answer = input("What color do you get from blue and yellow? ")

if answer == "green":
    print("Correct!")
elif answer == "Green":
    print("Correct, with a capital G!")
else:
    print("Not quite. It is green.")
```

# Your project 1: the door guard
Ask for the user's age. Say if they can come in.

```python
age = int(input("How old are you? "))

if age >= 12:
    print("Come on in!")
else:
    years = 12 - age
    print(f"Come back in {years} years.")
```

# Your project 2: the password check
Ask for a password. Let the user in only if it matches.

```python
password = input("Password: ")

if password == "tiger42":
    print("Access granted.")
else:
    print("Access denied.")
```

## What each part does
• password saves what the user typed.
• == checks if it matches "tiger42" exactly.

## How to run these
Copy a project into the Playground tab. Type your answer in the "Program input" box, then press Run.

# Try it yourself
• Change the secret password.
• Make the door guard print two lines when the user gets in. Both lines need spaces.

# Challenge
Add an A+ grade to the grade machine.

# Words to know
• if statement: code that runs only when a condition is True
• indentation: the spaces at the start of a line
• branch: one path your program can take
• nested if: an if inside another if

# Learn more on W3Schools
• if: https://www.w3schools.com/python/python_conditions.asp
• elif: https://www.w3schools.com/python/python_if_elif.asp
• else: https://www.w3schools.com/python/python_if_else.asp
• Nested if: https://www.w3schools.com/python/python_if_nested_if.asp

```cheatsheet
if x > 5: | check a condition
elif x > 2: | check another
else: | everything left over
Tab key | indent the lines inside
```
