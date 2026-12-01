title: Data Types
group: Basics
summary: Tell apart int, float, string, and bool.
---
# What you will learn
• know the four basic types
• check a type with type()

# Two types: int and string
Every value has a type. The type tells Python what kind of thing it is.
• An int is a whole number, like 7 or -3.
• A string is text inside quotes, like "cat" or "7".

```python run
age = 12
food = "pizza"
print(age + 1)
print(food + " party")
print("7" + "7")
print(7 + 7)
```

## What each part does
• age + 1 adds two numbers. It shows 13.
• food + " party" joins two strings. It shows pizza party.
• "7" + "7" joins text. It shows 77.
• 7 + 7 adds numbers. It shows 14.

# Two more types
You already know int (whole numbers) and string (text). Here are two more.
• A float is a number with a decimal point, like 3.5 or 0.25.
• A bool is True or False. It has no other choices.

```python run
price = 3.5
game_over = False
print(price)
print(game_over)
```

## What each part does
• price holds a float because 3.5 has a decimal point.
• game_over holds a bool.
• True and False start with a capital letter. They have no quotes.

# How to use type()
type() tells you what type a value is. Put the value or variable inside the ( ). Use print() to show the answer.

```python run
print(type(7))
print(type(7.0))
print(type("7"))
print(type(True))
```

## What each part does
• type(7) finds the type of 7.
• Python shows <class 'int'>. Here, "class" just means "type."
• str is the short name for string.
• Look closely: 7, 7.0, and "7" are three different types.

Before you run it, guess each answer. Then check.

# Challenge
1. Make four variables: one int, one float, one string, and one bool.
2. Print each one.
3. Print its type() beside it.

Here is how to print a value and its type on one line:

```python run
lives = 3
print(lives, type(lives))
```

# Words to know
• int: a whole number
• float: a number with a decimal point
• string: text inside quotes
• bool: True or False

# Learn more on W3Schools
• Data types: https://www.w3schools.com/python/python_datatypes.asp

```cheatsheet
int | whole number, like 7
float | decimal, like 7.5
str | text, like "7"
bool | True or False
type(x) | check the type
```
