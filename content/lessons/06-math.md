title: Math
group: Basics
summary: Add, subtract, multiply, divide, find leftovers, and use powers.
---
# What you will learn
• add, subtract, multiply, and divide
• use // and % (modulus)
• use ** for powers
• control which math happens first

# Math signs
• + adds
• - takes away
• * multiplies
• / divides
• // divides and keeps only the whole number
• % gives what is left over
• ** raises to a power

# Adding and subtracting

```python run
apples = 12
eaten = 5
print(apples + 3)
print(apples - eaten)
```

## What each part does
• apples + 3 adds 3 to the number in apples.
• apples - eaten takes away the number in eaten.

# Multiplication
The times sign is *. Do not use the letter x.

```python run
rows = 4
seats = 6
print(rows * seats)
```

## What each part does
• rows * seats means 4 groups of 6. It shows 24.

# Division
Use / to split a number into equal parts.

```python run
print(12 / 4)
print(13 / 4)
```

## What each part does
• 12 / 4 shows 3.0.
• 13 / 4 shows 3.25.
• / always gives a number with a decimal point.

You cannot divide by zero. Run this to see the error.

```python run
# This code has a mistake on purpose.
print(10 / 0)
```

# Whole-number division
Use // to ask, "How many full groups fit?"

```python run
print(13 // 4)
```

## What each part does
• Three groups of 4 fit into 13, so it shows 3.
• The part left over is dropped.

# Modulus
The % sign is called modulus. It gives what is left over after dividing.

```python run
print(13 % 4)
print(12 % 4)
```

## What each part does
• 13 % 4 shows 1. Three groups of 4 make 12, and 1 is left.
• 12 % 4 shows 0. Nothing is left.

# How to check even or odd
An even number has nothing left over when you divide by 2.

```python run
print(8 % 2)
print(7 % 2)
```

## What each part does
• 8 % 2 is 0, so 8 is even.
• 7 % 2 is 1, so 7 is odd.

# Powers
** multiplies a number by itself.

```python run
print(2 ** 3)
print(5 ** 2)
```

## What each part does
• 2 ** 3 means 2 * 2 * 2. It shows 8.
• 5 ** 2 means 5 * 5. It shows 25.

# Which math goes first?
Python uses this order:
1. Parentheses ( )
2. Powers **
3. * / // %
4. + and -

```python run
print(2 + 3 * 4)
print((2 + 3) * 4)
```

## What each part does
• The first line multiplies first. It shows 14.
• The ( ) make the second line add first. It shows 20.

# Short ways to change a number
• score += 5 means score = score + 5
• score -= 2 means score = score - 2
• score *= 3 means score = score * 3

```python run
score = 10
score += 5
score -= 3
score *= 2
print(score)
```

# Practice: pizza party splitter
Share pizza slices fairly. Use // and %.

```python run
slices = 26
friends = 4
each = slices // friends
left = slices % friends
print("Each friend gets:", each)
print("Slices left over:", left)
```

# Try it yourself
• Change the number of slices and friends.
• Turn 135 minutes into hours and minutes. Use // and %.

# Words to know
• modulus: the % sign, which gives the leftover
• power: a number multiplied by itself

# Learn more on W3Schools
• Math signs: https://www.w3schools.com/python/python_operators_arithmetic.asp

```cheatsheet
+ | add
- | take away
* | multiply
/ | divide
// | whole groups
% | leftover
** | power
```
