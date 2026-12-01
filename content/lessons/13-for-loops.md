title: for Loops
group: Loops
summary: Repeat code a set number of times with range().
---
# What you will learn
• use a for loop with range()
• choose between for and while
• keep a running total

# How to use a for loop
Use for when you know how many times to repeat.
1. Type for.
2. Type a name for the counter. Many coders use i.
3. Type in range( ), then a colon :
4. Indent the code to repeat.

```python run
for i in range(5):
    print(i)
```

## What each part does
• for starts the loop.
• i holds the next number each time.
• range(5) gives 0, 1, 2, 3, 4. It starts at 0 and stops before 5.

# Three ways to use range()
• range(5): from 0 up to, but not including, 5
• range(1, 6): from 1 up to, but not including, 6
• range(0, 10, 2): from 0, counting by 2s, stopping before 10

```python run
for i in range(1, 6):
    print(i)

print("Counting by twos:")
for i in range(0, 10, 2):
    print(i)
```

## What each part does
• In range(1, 6), 1 is the start and 6 is the stop.
• In range(0, 10, 2), the last number, 2, is the step. It is how far to jump.

# for or while?
• Use for when you know the count. Example: do 10 jumps.
• Use while when you do not know the count. Example: guess until you are right.

# How to add numbers up
Make a variable that starts at 0. Add to it each time. This is called an accumulator.

```python run
total = 0
for i in range(1, 101):
    total = total + i
print(total)
```

## What each part does
• total = 0 starts an empty pile.
• range(1, 101) gives 1 through 100.
• total = total + i adds the next number to the pile.
• print(total) is not indented. It shows the answer once, at the end.

# How to count things

```python run
sevens = 0
for i in range(1, 51):
    if i % 7 == 0:
        sevens += 1
print(f"There are {sevens} numbers that 7 divides evenly.")
```

## What each part does
• % gives the amount left over after dividing.
• i % 7 == 0 means nothing is left over.
• sevens += 1 adds 1 to the count.

# Your project: times table maker
Start with this version. Change number and run it.

```python run
number = 6
for i in range(1, 11):
    print(f"{number} x {i} = {number * i}")
```

Now let the user pick the number. Run this one in the Playground.

```python
number = int(input("Which times table? "))
for i in range(1, 11):
    print(f"{number} x {i} = {number * i}")
```

# Challenge
Make a program that adds all the numbers from 1 to a number the user types.

Steps:
1. Ask for a number and turn it into an int.
2. Start total at 0.
3. Loop from 1 up to that number. Think about where range() stops.
4. Add each number to total.
5. Print total.

Check your work: if the user types 4, the answer is 10.

# Words to know
• range(): makes a row of numbers to loop over
• accumulator: a variable that collects a total

# Learn more on W3Schools
• for loops: https://www.w3schools.com/python/python_for_loops.asp
• range(): https://www.w3schools.com/python/python_range.asp

```cheatsheet
for i in range(5): | counts 0 to 4
range(1, 6) | 1 to 5
range(0, 10, 2) | count by 2s
```
