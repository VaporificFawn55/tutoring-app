title: input()
group: Basics
summary: Ask the user questions and use the answers.
---
# What you will learn
• ask a question with input()
• remember that input() gives a string
• turn an answer into a number

# What is input?
Input is what a person types into your program. The person using your program is called the user.

# How to use input()
1. Make a variable to save the answer.
2. Write = input( ).
3. Put your question in quotes inside the ( ).

```python
name = input("What is your name? ")
print(f"Nice to meet you, {name}!")
```

## What each part does
• input() waits for the user to type something.
• "What is your name? " is the prompt. It is the question the user sees.
• The space before the last quote keeps the answer from touching the question.
• name saves what the user typed.

# How to run input code on this website
Code boxes on this page cannot take answers. Use the Playground tab.
1. Copy the code.
2. Open the Playground tab. Paste it over the code that is there.
3. Type your answers in the "Program input" box. Put one answer on each line.
4. Press Run.

The output may not show your answers next to the questions. That is okay. In Thonny or VS Code, you type each answer when the program asks.

# The big rule
input() always gives you a string. This is true even if the user types a number. Watch what happens when you add two strings.

```python run
first = "12"
second = "3"
print(first + second)
```

## What happened
Python joined the text and showed 123. It did not add 12 and 3.

# How to fix it
Wrap the string in int() to turn it into a whole number.

```python run
first = "12"
second = "3"
print(int(first) + int(second))
```

Now Python shows 15.

# How to ask for a number
Put input() inside int().

```python
age = int(input("How old are you? "))
print(f"Next year you will be {age + 1}.")
```

## What each part does
• input() runs first and gets the text.
• int() turns that text into a number.
• age + 1 works because age is now an int.

Use float() when the number may have a decimal point:

```python
price = float(input("What is the price? "))
print(f"Two of them cost {price * 2}.")
```

## Watch out
If the user types a word like twelve, int() causes a ValueError. Type digits, like 12.

# Try it yourself
• Ask for a favorite color and print a sentence with it.
• Ask for two numbers and print the total.

# Words to know
• user: the person using your program
• input: what the user types
• prompt: the question your program shows

# Learn more on W3Schools
• User input: https://www.w3schools.com/python/python_user_input.asp
• Changing types: https://www.w3schools.com/python/python_casting.asp

```cheatsheet
input("Name? ") | ask a question
int(input("Age? ")) | ask for a whole number
float(input("Price? ")) | ask for a decimal
```
