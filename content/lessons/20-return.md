title: return
group: Functions
summary: Get an answer back out of a function.
---
# What you will learn
• send a value back with return
• tell print and return apart

# How to use return
return hands a value back to the line that called the function.

```python run
def add(a, b):
    return a + b

answer = add(3, 4)
print(answer)
print(add(10, 5) * 2)
```

## What each part does
• a and b get the numbers you send in.
• return a + b sends the total back.
• answer = add(3, 4) saves 7.
• You can use the result in more math.
• return also ends the function. Lines after it in the function do not run.

# print or return?
• print shows something on the screen. You cannot use it later.
• return gives a value back. You can save it and use it again. It shows nothing by itself.

```python run
def add_print(a, b):
    print(a + b)

def add_return(a, b):
    return a + b

x = add_print(2, 3)
y = add_return(2, 3)

print("x is", x)
print("y is", y)
```

## What happened
• add_print showed 5, but gave nothing back. So x is None.
• add_return showed nothing, but gave back 5. So y is 5.
• None is Python's word for "no value."

Always ask: "What does this function give back?"

# Your project: math toolkit

```python run
def area(width, height):
    return width * height

def is_even(n):
    return n % 2 == 0

def to_fahrenheit(c):
    return c * 9 / 5 + 32

print(area(4, 6))
print(is_even(7))
print(to_fahrenheit(20))
```

## What each part does
• area gives the width times the height.
• is_even gives True if nothing is left over after dividing by 2.
• to_fahrenheit changes a Celsius temperature to Fahrenheit.

## Add a menu

```python
def area(width, height):
    return width * height

def is_even(n):
    return n % 2 == 0

def to_fahrenheit(c):
    return c * 9 / 5 + 32

choice = ""
while choice != "quit":
    choice = input("area, even, temp, or quit? ")
    if choice == "area":
        w = float(input("Width: "))
        h = float(input("Height: "))
        print(area(w, h))
    elif choice == "even":
        n = int(input("Number: "))
        print(is_even(n))
    elif choice == "temp":
        c = float(input("Celsius: "))
        print(to_fahrenheit(c))
```

Sample answers for the Playground, one per line:

    area
    4
    6
    quit

# Challenge
Add one more function to your math toolkit. Call it two times with different arguments.

# Words to know
• return value: what a function gives back

# Learn more on W3Schools
• return: https://www.w3schools.com/python/ref_keyword_return.asp
• Functions: https://www.w3schools.com/python/python_functions.asp

```cheatsheet
return a + b | send a value back
x = add(2, 3) | save the result
```
