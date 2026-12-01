title: Parameters
group: Functions
summary: Send values into a function.
---
# What you will learn
• send values into a function
• send more than one value

# Think of a snack machine
You put money in. A snack comes out.
• What goes in is a parameter.
• What comes out is a return value.

# How to use a parameter
Write a name inside the ( ) when you define the function. Put a value inside the ( ) when you call it.

```python run
def greet(name):
    print(f"Hello, {name}!")

greet("Mia")
greet("Leo")
```

## What each part does
• name is the parameter. It is an empty spot waiting for a value.
• "Mia" is the argument. It is the real value you send in.
• Each call fills name with a new value.

# More than one parameter
Split them with commas. The order matters.

```python run
def show_pet(kind, name):
    print(f"My {kind} is named {name}.")

show_pet("dog", "Biscuit")
show_pet("Biscuit", "dog")
```

The second call is mixed up, because the order changed.

# Try it yourself
• Write a function that takes a name and an age. Print a sentence with both.

# Words to know
• parameter: the name inside ( ) in the def line
• argument: the value you send in

# Learn more on W3Schools
• Arguments: https://www.w3schools.com/python/python_arguments.asp

```cheatsheet
def greet(name): | name is a parameter
greet("Mia") | "Mia" is the argument
def pet(kind, name): | two parameters
```
