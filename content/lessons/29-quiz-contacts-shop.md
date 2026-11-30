title: Quiz, Contacts, and Shop
group: Projects
summary: Pick a project that uses lists and dictionaries.
---
# What you will learn
• plan a program before you code it
• use lists, dictionaries, and loops together
• test your program and make it better

# Step 1: pick a project
• a quiz game with a bank of questions
• a contact book
• a shop with items and a wallet

# Step 2: plan on paper
Break the big job into small parts. Ask yourself:
• What data do I need to save?
• What can the user do?
• What should show on the screen?

# A list of dictionaries
A list can hold dictionaries. Each dictionary is one thing, like one question.

```python run
questions = [
    {"ask": "What is 3 + 4?", "answer": "7"},
    {"ask": "What type is True?", "answer": "bool"},
]

print(questions[0]["ask"])
for q in questions:
    print(q["answer"])
```

## What each part does
• [ ] makes the list.
• Each { } is one question.
• questions[0]["ask"] gets the first question, then its "ask" value.

# Project A: quiz game

```python
questions = [
    {"ask": "What is 3 + 4?", "answer": "7"},
    {"ask": "What type is True?", "answer": "bool"},
    {"ask": "Which number is the first index?", "answer": "0"},
]
score = 0

for q in questions:
    guess = input(q["ask"] + " ")
    if guess == q["answer"]:
        print("Correct!")
        score += 1
    else:
        print(f"The answer was {q['answer']}.")

print(f"You got {score} out of {len(questions)}.")
```

## What each part does
• The loop asks every question in the bank.
• score counts the right answers.
• q['answer'] uses single quotes because it sits inside a string with double quotes.

# Project B: contact book

```python
contacts = {"Grandma": "555-0101", "Coach": "555-0199"}
name = ""

while name != "quit":
    name = input("Who do you need? (or quit) ")
    if name in contacts:
        print(contacts[name])
    elif name != "quit":
        number = input("Not found. What is the number? ")
        contacts[name] = number

print(contacts)
```

Use made-up phone numbers.

# Project C: shop

```python
shop = {"apple": 2, "sword": 15, "hat": 7}
wallet = 20
bag = []
item = ""

while item != "leave":
    print(f"You have {wallet} coins. For sale: {shop}")
    item = input("Buy what? (or leave) ")
    if item in shop:
        if wallet >= shop[item]:
            wallet -= shop[item]
            bag.append(item)
        else:
            print("Not enough coins.")
    elif item != "leave":
        print("We do not sell that.")

print(f"Your bag: {bag}")
```

## What each part does
• shop keeps each price.
• wallet is your money.
• bag lists what you bought.
• You can buy only if you have enough coins.

# How to run a project
Copy it into the Playground. Type one answer per line in the "Program input" box. End with quit or leave if the project asks for it.

# Step 3: test the tricky cases
An edge case is an unusual thing a user might do. Try these:
• an empty answer
• a word with a capital letter
• an item that does not exist
• buying with too few coins

# Challenge
Add one cool feature to your project.

# Learn more on W3Schools
• Lists: https://www.w3schools.com/python/python_lists.asp
• Dictionaries: https://www.w3schools.com/python/python_dictionaries.asp
