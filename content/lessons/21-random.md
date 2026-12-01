title: Random
group: Errors, Files, and Random
summary: Let your program pick by chance.
---
# What you will learn
• pick a random number
• pick a random item

# How to pick a random number
Python has extra tool kits called modules. The random module picks things by chance.

```python run
import random

number = random.randint(1, 10)
print(number)
```

## What each part does
• import random brings in the tool kit. Put it at the top.
• random.randint(1, 10) picks a whole number from 1 to 10. Both 1 and 10 can be picked.

Run it a few times. The number changes.

# How the computer chooses
random.choice() picks one item from a group. The words inside [ ] are a list. The Lists tab explains them.

```python run
import random

computer = random.choice(["rock", "paper", "scissors"])
print(computer)
```

# Try it yourself
• Pick a random number from 1 to 6, like a die.
• Make a random joke picker.

# Words to know
• module: a tool kit you can import

# Learn more on W3Schools
• random: https://www.w3schools.com/python/module_random.asp

```cheatsheet
import random | get the tool kit
random.randint(1, 10) | number from 1 to 10
random.choice(pets) | pick one item
```
