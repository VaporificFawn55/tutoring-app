title: Finish and Share
group: Projects
summary: Polish your project, show it off, and pick what is next.
---
# What you will learn
• finish and clean up your project
• let another person test it
• show it and explain it

# Step 1: check your list
Look at your "must have" list. What is left? If time is short, drop "nice to have" items.

# Step 2: use clear names
Compare these two. Both do the same thing.

```python run
def f(a, b):
    return a * b

x = f(3, 4)
print(x)
```

```python run
# Find the total cost of the tickets.
def total_cost(price, tickets):
    return price * tickets

cost = total_cost(3, 4)
print(cost)
```

## Why the second one is better
• total_cost says what the function does.
• price and tickets say what the numbers mean.
• The comment explains the goal.

# Step 3: add a friendly start
Tell the user what the program is and how to use it.

```python run
def show_intro():
    print("Welcome to Pet Pal!")
    print("Keep your pet fed and happy.")
    print("Type feed, play, show, or quit.")

show_intro()
```

# Step 4: handle wrong answers
Do not stay silent when the user types something odd. Add an else to your menu.

```python run
choice = "dance"

if choice == "feed":
    print("Feeding...")
elif choice == "play":
    print("Playing...")
else:
    print("I do not know that one. Try feed or play.")
```

You can also stop a crash when the user should type a number.

```python
try:
    amount = int(input("How much food? "))
    print(f"Adding {amount} food.")
except ValueError:
    print("Please type a number, like 5.")
```

## What each part does
• try: runs the risky line.
• except ValueError: runs if the user did not type a whole number.

# Step 5: user test
A user test means someone else tries your program.
• Ask your teacher or a family member to play it.
• Do not explain. Just watch.
• Write down where they get confused.
• Fix those spots.

## Test checklist
• Does the start message make sense?
• Does each menu choice work?
• What if the user types nothing?
• Can the user quit?

# How to show your project
1. Say what your program does.
2. Run it and show it off.
3. Open the code. Explain one or two functions.
4. Tell about the hardest part and how you fixed it.
5. Share what you are most proud of.

# How to explain code
Say what goes in, what happens, and what comes out.

```python run
def cheer(name, times):
    for i in range(times):
        print(f"Go, {name}!")

cheer("coder", 3)
```

## Sample explanation
• "cheer takes a name and a number."
• "The for loop repeats that many times."
• "Each time, it prints a cheer with the name."

# Look how far you came
This is the kind of code you wrote when you started.

```python run
score = 10
print(score)
```

Now you can use input, choices, loops, lists, dictionaries, functions, and files. Open your project next to those two lines.

# Make a portfolio
A portfolio is a collection of your work. Make one folder. Put your best programs in it, such as:
• your silly story
• your guessing game
• Rock-Paper-Scissors
• your data project
• your capstone

# Try something tiny
Make a small new program using only what you know. Ideas:
• a coin flip game
• a tip counter
• a random joke picker

Here is a start for a coin flip:

```python run
import random

coin = random.choice(["heads", "tails"])
print(f"The coin shows {coin}.")
```

# Where to go next
• Keep building. Add features to your project, or start a small new one each week.
• If you want to make games with pictures, try pygame or Pygame Zero.
• Practice for free with Code.org.
• Join a school coding club.
• Later, try a hackathon or a game jam. These are events where people build projects together.

# Challenge
Pick one idea from the list above. Start building it on your own.

# Words to know
• polish: small fixes that make a program nicer
• user test: watching someone use your program
• showcase: a time to show your work
• portfolio: a collection of your work

# Learn more on W3Schools
• Comments: https://www.w3schools.com/python/python_comments.asp
• try and except: https://www.w3schools.com/python/python_try_except.asp
