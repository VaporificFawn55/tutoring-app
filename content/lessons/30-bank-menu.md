title: Bank Menu
group: Projects
summary: Build a bank from functions that work as a team.
---
# What you will learn
• build a program from many functions
• use one function's answer inside another
• test each part by itself

# Plan the jobs
Our bank needs these jobs:
• show_balance: show how much money there is
• deposit: put money in
• withdraw: take money out
• main: run the menu

The balance is the amount of money in the bank.

# How to build it, one part at a time
Each money function takes in the old balance. It returns the new balance.

```python run
def show_balance(balance):
    print(f"Balance: ${balance:.2f}")

def deposit(balance, amount):
    return balance + amount

money = 50
money = deposit(money, 20)
show_balance(money)
```

## What each part does
• deposit adds the amount and gives back the new total.
• money = deposit(money, 20) saves that new total.
• If you leave out money =, the new total is lost.

# A function that uses another

```python run
def has_enough(balance, amount):
    return amount <= balance

def withdraw(balance, amount):
    if has_enough(balance, amount):
        return balance - amount
    print("Not enough money.")
    return balance

print(withdraw(50, 20))
print(withdraw(50, 80))
```

## What each part does
• has_enough gives back True or False.
• withdraw uses that answer to decide.
• If there is enough, it returns the smaller balance.
• If not, it prints a message and returns the old balance.

# Test each function alone
Call a function with numbers where you know the answer. deposit(10, 5) should give 15. If it does not, fix it before you build more.

# The whole program

```python
def show_balance(balance):
    print(f"Balance: ${balance:.2f}")

def deposit(balance, amount):
    return balance + amount

def has_enough(balance, amount):
    return amount <= balance

def withdraw(balance, amount):
    if has_enough(balance, amount):
        return balance - amount
    print("Not enough money.")
    return balance

def main():
    balance = 0
    choice = ""
    while choice != "quit":
        choice = input("deposit, withdraw, show, or quit? ")
        if choice == "deposit":
            amount = float(input("How much? "))
            balance = deposit(balance, amount)
        elif choice == "withdraw":
            amount = float(input("How much? "))
            balance = withdraw(balance, amount)
        elif choice == "show":
            show_balance(balance)
    print("Goodbye!")

main()
```

# How to read it
1. The def blocks come first. Python learns them but does not run them yet.
2. The last line, main(), starts the program.
3. main shows the menu and calls the other functions.

To read a program like this, start at the bottom call. Then follow it into each function.

## How to run it
In the Playground, type one answer per line:

    deposit
    40
    withdraw
    15
    show
    quit

# Try it yourself
• What if someone deposits a number below 0? Add an if to stop it.
• Add a function that counts how many deposits were made.

# Words to know
• main: the function that runs the whole program
• balance: the amount of money you have

# Learn more on W3Schools
• Functions: https://www.w3schools.com/python/python_functions.asp
• Arguments: https://www.w3schools.com/python/python_arguments.asp
