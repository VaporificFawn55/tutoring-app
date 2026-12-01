title: Nested Loops
group: Loops
summary: Put a loop inside a loop to draw grids and pyramids.
---
# What you will learn
• put one loop inside another
• follow the steps the computer takes
• draw patterns with text

# What is a nested loop?
A nested loop is a loop inside a loop. Think of a clock. For each 1 hour, the minute hand goes through 60 minutes.
• The outer loop is like the hours.
• The inner loop is like the minutes.

# How to write one
1. Write the outer for loop.
2. Indent, then write a second for loop with a new counter name.
3. Indent again for the inner code.

```python run
for hour in range(1, 4):
    for minute in range(1, 3):
        print(f"hour {hour}, minute {minute}")
```

## What each part does
• The outer loop picks hour 1 first.
• The inner loop then runs all the way: minute 1, minute 2.
• Only then does the outer loop move to hour 2.

## Trace it on paper
To trace means to follow the code one step at a time. Before you run the code, write down each line you think it will print. Then check.

# How to print on the same line
print() starts a new line each time. Add end="" to stay on the same line.

```python run
for i in range(5):
    print("*", end="")
print()
```

## What each part does
• end="" means "put nothing at the end."
• All five stars share one line.
• The empty print() moves to the next line.

# How to draw a grid

```python run
for row in range(3):
    for col in range(5):
        print("# ", end="")
    print()
```

## What each part does
• row counts the lines going down.
• col counts the spots going across.
• The inner loop draws one whole row.
• print() ends that row. It lines up with the inner for.

# How to draw a triangle

```python run
for row in range(1, 6):
    for col in range(row):
        print("*", end="")
    print()
```

## What each part does
• range(row) makes the inner loop grow.
• Row 1 gets 1 star. Row 5 gets 5 stars.

# How to draw a pyramid
You can multiply a string to repeat it. "*" * 3 makes ***.

```python run
height = 5
for row in range(1, height + 1):
    spaces = " " * (height - row)
    stars = "*" * (2 * row - 1)
    print(spaces + stars)
```

## What each part does
• spaces pushes each row to the middle.
• stars grows by 2 each row: 1, 3, 5, 7, 9.

# Your practice: times table grid

```python run
for row in range(1, 6):
    for col in range(1, 6):
        print(f"{row * col:4}", end="")
    print()
```

## What each part does
• row * col finds one answer.
• :4 gives each number 4 spaces, so the columns line up.

# Try it yourself
• Make the grid go up to 10.
• Design your own square or triangle. Use a symbol you like.
• Make the triangle point down. Try range(5, 0, -1).

# Words to know
• outer loop: the loop on the outside
• inner loop: the loop on the inside
• trace: follow code one step at a time

# Learn more on W3Schools
• Nested loops (see the section on this page): https://www.w3schools.com/python/python_for_loops.asp

```cheatsheet
for row in range(3): | outer loop
for col in range(5): | inner loop, indented
print("*", end="") | stay on the line
print() | start a new line
```
