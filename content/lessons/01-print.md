title: print()
group: Basics
summary: Show words and numbers on the screen.
---
# What you will learn
• show things on the screen
• print many things at once
• choose how a line ends

Press Run under any code box to try it. You can change the code and run it again.

# How to use print()
print() shows something on the screen. Put what you want to show inside the ( ).

```python run
print("Hello!")
print(5)
```

## What each part does
• print is the name of the command. It means "show this."
• ( ) holds the thing you want to show.
• " " marks text. Python shows the words inside the quotes just as you typed them.

Some examples below use variables. A variable is a named box that holds a value. See the Variables tab.

# How to print many things
Put commas between the things you want to print.

```python run
name = "Ava"
score = 90
print("Name:", name)
print(name, "got", score, "points")
```

## What each part does
• The commas split up the things to print.
• print() adds a space between them for you.
• You can mix text and numbers when you use commas.

# Using + instead
The + sign can also join text. It adds no spaces, and it only joins strings.

```python run
name = "Ava"
score = 90
print(name + " got " + str(score) + " points")
```

## What each part does
• + glues the strings together.
• You must type the spaces inside the quotes.
• str(score) turns the number into text.

This works, but it is messy. The f-strings tab shows a cleaner way.

# How to end a line your way
print() starts a new line each time. Add end= to change that.

```python run
print("Hello", end=" ")
print("there!")
```

## What each part does
• end=" " means "put a space at the end, not a new line."
• The next print() keeps going on the same line.

# How to repeat text
Multiply a string to repeat it.

```python run
print("=" * 10)
print("ha" * 3)
```

## What each part does
• "=" * 10 shows ten = signs.
• "ha" * 3 shows hahaha.

# Try it yourself
• Print your name and your favorite food on one line.
• Draw a border with * 20.

# Learn more on W3Schools
• print(): https://www.w3schools.com/python/ref_func_print.asp

```cheatsheet
print("Hi") | show text
print(a, b) | show many things
print("Hi", end=" ") | stay on the line
"ha" * 3 | repeat text
```
