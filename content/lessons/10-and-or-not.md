title: and, or, not
group: Making Choices
summary: Join rules together.
---
# What you will learn
• join two rules with and and or
• flip an answer with not

# How to use and, or, not
• and is True only if both sides are True.
• or is True if at least one side is True.
• not flips the answer. True becomes False.

```python run
age = 12
height = 52
print(age >= 12 and height > 50)

has_ticket = False
has_pass = True
print(has_ticket or has_pass)

is_raining = False
print(not is_raining)
```

## What each part does
• The ride rule says you must be at least 12 and taller than 50. Both parts are True, so you can ride.
• has_ticket or has_pass is True because you have a pass.
• not is_raining turns False into True.

# Guess, then check
Say True or False for each line before you press Run.

```python run
print(5 > 3 and 2 > 4)
print(5 > 3 or 2 > 4)
print(not 10 == 10)
print(7 != 7)
print("cat" == "cat")
print(4 + 4 >= 8)
```

# Try it yourself
• Write a rule for a game: the player wins if score is at least 100 and lives is more than 0.
• Change the numbers until the rule shows False.

# Learn more on W3Schools
• and, or, not: https://www.w3schools.com/python/python_operators_logical.asp

```cheatsheet
a and b | both must be True
a or b | at least one is True
not a | flip the answer
```
