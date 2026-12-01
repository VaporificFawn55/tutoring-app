title: Errors and Debugging
group: Errors, Files, and Random
summary: Read error messages and fix bugs.
---
# What you will learn
• read an error message
• name common errors
• find the line with the problem

# What is debugging?
Debugging means finding and fixing bugs.

# How to read an error
A bug is a mistake in code. When Python finds one, it shows an error message. This is normal. Every coder sees errors.
1. Read the last line first. It names the error and says why.
2. Look just above it for File "<exec>" and a line number. That is the line with the problem.
3. Fix that line and run it again.

On this website, an error has many extra lines. You can skip the ones that say _pyodide.

# Error 1: SyntaxError
Python cannot read the line. A quote, a ( ), or a : may be missing.

```python run
# This code has a mistake on purpose.
print("Game start"
```

# Error 2: NameError
Python does not know a name. Check the spelling and the capital letters.

```python run
# This code has a mistake on purpose.
score = 10
print(Score)
```

# Error 3: IndentationError
The spaces at the start of a line are wrong.

```python run
# This code has a mistake on purpose.
for i in range(3):
print(i)
```

# Other errors you may see
• TypeError: you mixed types, like text plus a number
• ValueError: a value cannot be changed, like int("cat")
• IndexError: a list has no item with that number
• KeyError: a dictionary has no such key
• ZeroDivisionError: you divided by zero

# Bug hunt 1
Run this code. Then fix it.

```python run
# This code has a mistake on purpose.
pets = 2
print("I have " + pets + " pets")
```

## Hint
This is a TypeError. You cannot join text and a number with +. Use str(pets), or use an f-string.

# Bug hunt 2
Run this code. Then fix it.

```python run
# This code has a mistake on purpose.
print("Python is fun)
```

## Hint
This is a SyntaxError. That means Python cannot read the line. Look for a missing quote.

# Start a bug note
Write down the mistakes you make most. Write how you fixed each one.

# Words to know
• bug: a mistake in code
• debugging: finding and fixing bugs

# Learn more on W3Schools
• Error types: https://www.w3schools.com/python/python_ref_exceptions.asp

```cheatsheet
SyntaxError | Python cannot read it
NameError | unknown name
IndentationError | wrong spaces
TypeError | mixed types
ValueError | bad value
IndexError | no item at that number
KeyError | no such key
```
