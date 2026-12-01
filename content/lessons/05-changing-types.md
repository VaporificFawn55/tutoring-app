title: Changing Types
group: Basics
summary: Turn one type into another with int(), float(), and str().
---
# What you will learn
• see why types matter
• change types with int(), float(), and str()

# Why types matter
"5" and 5 look almost the same. Python treats them very differently. "5" is text. 5 is a number you can do math with.

```python run
# This code has a mistake on purpose.
apples = "5"
print(apples + 2)
```

## What went wrong
Python shows a TypeError. It cannot add text and a number. The fix is to change the type first.

# How to change a type
Changing a type is called conversion.
• int() turns a value into a whole number.
• float() turns a value into a decimal number.
• str() turns a value into text.

```python run
apples = "5"
print(int(apples) + 2)
```

## What each part does
• int(apples) turns the text "5" into the number 5.
• + 2 now works, so Python shows 7.

```python run
points = 5
print(str(points) + " points")
print(float("3.5") + 1)
print(float(4))
print(int(2.8))
```

## What each part does
• str(points) turns 5 into "5". Then you can join it to more text.
• float("3.5") turns text into the number 3.5. The answer is 4.5.
• float(4) turns 4 into 4.0.
• int(2.8) gives 2. It cuts off the decimal part. It does not round up.

## Watch out
int() can only read text that looks like a whole number. int("12") works. int("twelve") and int("3.5") cause a ValueError.

# Try it yourself
• Make a variable height = "60". Turn it into a number and add 2.
• Guess the type of "False". Check it with type().

# Words to know
• conversion: changing a value from one type to another

# Learn more on W3Schools
• Changing types: https://www.w3schools.com/python/python_casting.asp

```cheatsheet
int("5") | text to whole number
float("3.5") | text to decimal
str(5) | number to text
```
