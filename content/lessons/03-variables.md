title: Variables
group: Basics
summary: Save values in named boxes and change them.
---
# What you will learn
• make a variable
• name it well
• change what it holds

# What is a variable?
A variable is like a box with a name on it. The box holds a value. You can look in the box. You can also change what is inside.

# How to make a variable
Write a name. Then write = and the value.

```python run
score = 10
name = "Jay"
print(score)
print(name)
```

## What each part does
• score is the variable name. It is the label on the box.
• = is the assignment operator. It puts the value on the right into the box on the left.
• 10 is the value. It goes in the box.
• print(score) shows what is in the box. There are no quotes, so Python looks for a variable.

# Rules for names
• A name can use letters, numbers, and _ (underscore).
• A name cannot start with a number.
• A name cannot have spaces. Write player_score, not player score.
• Big and small letters matter. score and Score are two different names.

# How to change a value
Use = again to put a new value in the box. The old value is gone.

```python run
score = 10
print(score)
score = 25
print(score)
score = score + 5
print(score)
```

## What each part does
• score = 25 throws out 10 and saves 25.
• score = score + 5 does the right side first. It takes 25 and adds 5. Then it saves 30 in score.

# Try it yourself
• Make a variable called my_age and print it.
• Add 10 to it. Print how old you will be.

# Words to know
• variable: a named box that holds a value
• value: the thing saved in a variable
• assignment operator: the = sign

# Learn more on W3Schools
• Variables: https://www.w3schools.com/python/python_variables.asp
• Variable names: https://www.w3schools.com/python/python_variables_names.asp

```cheatsheet
score = 10 | save a value
score = score + 5 | change it
print(score) | show it
```
