title: True and False
group: Making Choices
summary: Compare two values and get True or False.
---
# What you will learn
• use True and False
• compare two values
• tell = and == apart

# What is a bool?
A bool has only two values: True or False. Think of it as a yes or no answer.

# How to compare values
Put a comparison sign between two values. Python answers True or False.
• == means "is equal to"
• != means "is not equal to"
• < means "is less than"
• > means "is greater than"
• <= means "is less than or equal to"
• >= means "is greater than or equal to"

```python run
age = 12
print(age == 12)
print(age != 10)
print(age < 12)
print(age > 5)
print(age <= 12)
print(age >= 13)
```

## What each part does
• age == 12 asks, "Is age equal to 12?" It is True.
• age < 12 is False, because 12 is not less than 12.
• age <= 12 is True, because "or equal to" counts.

# The most common mix-up
• = is a command. It saves a value.
• == is a question. It checks if two values match.

```python run
score = 10
print(score == 10)
print(score == 99)
print(score)
```

## What each part does
• score = 10 saves 10.
• score == 99 only asks a question. It does not change score.

# Comparing strings
You can check if two strings match. Big and small letters must match too.

```python run
password = "dragon"
print(password == "dragon")
print(password == "Dragon")
```

# Challenge
1. Write 5 comparisons.
2. For each one, guess True or False.
3. Print them to check your guesses.

# Words to know
• comparison: a question about two values
• condition: something that is True or False

# Learn more on W3Schools
• Booleans: https://www.w3schools.com/python/python_booleans.asp
• Comparisons: https://www.w3schools.com/python/python_operators_comparison.asp

```cheatsheet
== | equal to
!= | not equal to
< | less than
> | greater than
<= | less than or equal
>= | greater than or equal
```
