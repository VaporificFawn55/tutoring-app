title: while Loops
group: Loops
summary: Repeat code until something changes.
---
# What you will learn
• repeat code with while
• spot and stop a loop that never ends
• keep asking until the answer is good

# What is a loop?
A loop runs the same code again and again.

# How to use while
1. Make a variable before the loop.
2. Type while, then a condition, then a colon :
3. Indent the code you want to repeat.
4. Change the variable inside the loop so the loop can end.

```python run
count = 5
while count > 0:
    print(count)
    count = count - 1
print("Blast off!")
```

## What each part does
• count = 5 sets the starting number.
• while count > 0: keeps going while this is True.
• print(count) shows the number.
• count = count - 1 takes away 1 each time.
• "Blast off!" has no indent, so it runs once, after the loop ends.

# A short way to change a number
• count -= 1 means count = count - 1
• count += 1 means count = count + 1

# A loop that never ends
This is called an infinite loop. Look, but do not run it.

```python
count = 5
while count > 0:
    print(count)
```

## What is wrong
count never changes, so count > 0 stays True forever.

## How to stop one
• On this website, press the Stop button. A run also stops by itself after 10 seconds.
• In Thonny or VS Code, click in the output area and press Ctrl + C.

# Keep asking until the answer is good

```python
answer = ""

while answer != "yes":
    answer = input("Type yes to start: ")

print("Starting!")
```

## What each part does
• answer = "" makes an empty string to begin with.
• The loop repeats while the answer is not "yes".
• Once the user types yes, the loop ends.

# Try it yourself
• Count down from 10.
• Count up from 1 to 5.

# Words to know
• loop: code that repeats
• infinite loop: a loop that never ends

# Learn more on W3Schools
• while loops: https://www.w3schools.com/python/python_while_loops.asp

```cheatsheet
while x > 0: | repeat while True
x -= 1 | take away 1
x += 1 | add 1
```
