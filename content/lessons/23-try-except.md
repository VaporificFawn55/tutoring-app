title: try and except
group: Errors, Files, and Random
summary: Stop a crash when something goes wrong.
---
# What you will learn
• stop a crash with try and except
• handle an answer that is not a number

# What are try and except?
Some code can fail. try runs that code. except says what to do if it fails.

# How to use them
1. Type try: and indent the risky code.
2. Type except, the error name, and a colon.
3. Indent what to do about it.

```python run
try:
    number = int("five")
    print(number)
except ValueError:
    print("That is not a number.")

print("The program keeps going.")
```

## What each part does
• try: starts the risky code.
• int("five") fails, so Python jumps to except.
• except ValueError: handles that one kind of error.
• The last line still runs.

# Naming the error
Name the error you expect. Other bugs will still show, so you can fix them.

```python run
try:
    print(10 / 0)
except ZeroDivisionError:
    print("You cannot divide by zero.")
```

# Keep asking until it is a number

```python
got_number = False

while not got_number:
    try:
        age = int(input("How old are you? "))
        got_number = True
    except ValueError:
        print("Digits only, please.")

print(f"You are {age}.")
```

## What each part does
• got_number stays False until int() works.
• A word like ten makes the loop ask again.

## How to run it
This program asks questions. Copy it into the Playground tab. Type one answer per line in the "Program input" box. Then press Run.

# Learn more on W3Schools
• try and except: https://www.w3schools.com/python/python_try_except.asp

```cheatsheet
try: | run risky code
except ValueError: | if a value is bad
except ZeroDivisionError: | if you divide by zero
```
