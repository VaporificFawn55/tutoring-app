title: Guess the Number
group: Projects
summary: Build a game with higher and lower hints.
---
# What you will learn
• use a while loop in a game
• pick a secret number

# Your project: guess the number

```python
import random

secret = random.randint(1, 20)
guess = 0

while guess != secret:
    guess = int(input("Guess a number from 1 to 20: "))
    if guess < secret:
        print("Higher!")
    elif guess > secret:
        print("Lower!")

print("You got it!")
```

## What each part does
• secret holds the hidden number.
• guess = 0 lets the loop start, since 0 is never the secret.
• Each time, the player guesses and gets a hint.
• The loop ends when guess matches secret.

## How to play
This game is best in Thonny, VS Code, or Replit, where you answer one question at a time. In the Playground, you must type many guesses first, one per line. Typing every number from 1 to 20 always finds it.

# Try it yourself
• Change the range to 1 to 100.
• Count the guesses. Make tries = 0 and add 1 inside the loop.

# Learn more on W3Schools
• while loops: https://www.w3schools.com/python/python_while_loops.asp
• random: https://www.w3schools.com/python/module_random.asp
