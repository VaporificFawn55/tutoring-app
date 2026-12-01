title: f-strings
group: Basics
summary: Build sentences that hold your variables.
---
# What you will learn
• put variables inside a sentence
• do math inside { }
• show 2 digits after the dot

# How to use an f-string
1. Type the letter f right before the first quote.
2. Write your sentence.
3. Put a variable inside { } where you want its value to go.

```python run
name = "Ava"
score = 90
print(f"{name} got {score} points")
```

## What each part does
• f tells Python to look for { } in this string.
• {name} is swapped for Ava.
• {score} is swapped for 90. You do not need str().

## Watch out
If you forget the f, Python shows the { } just as you typed them.

```python run
name = "Ava"
print("Hi {name}")
print(f"Hi {name}")
```

# Math inside { }
You can do math inside the braces. You can also set how many digits show after the dot.

```python run
score = 90
price = 4.5
print(f"With a bonus: {score + 5}")
print(f"Cost: ${price:.2f}")
```

## What each part does
• {score + 5} does the math first, then shows 95.
• $ is just a normal symbol here. It shows on the screen.
• :.2f means "show 2 digits after the dot." It shows 4.50.

# Your practice: a game status line
Show a game hero's stats in one f-string.

```python run
# My game hero
hero = "Zed"
level = 4
health = 87.5

print(f"{hero} | Level {level} | Health {health}")
```

# Try it yourself
• Change the hero to your own idea.
• Add a coins variable to the status line.
• Add a comment above each variable.

# Words to know
• f-string: a string with f in front that can hold variables in { }

# Learn more on W3Schools
• f-strings: https://www.w3schools.com/python/python_string_formatting.asp

```cheatsheet
f"Hi {name}" | put a variable in text
f"{x + 1}" | math inside text
f"{price:.2f}" | 2 digits after the dot
```
