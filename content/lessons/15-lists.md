title: Lists
group: Lists and Dictionaries
summary: Keep many values in one list.
---
# What you will learn
• make a list
• get an item by its number
• add, remove, and change items

# What is a list?
A list holds many values in one variable, in order.

# How to make a list
Use square brackets [ ]. Put a comma between items.

```python run
pets = ["dog", "cat", "fish"]
print(pets)
```

# How to get one item
Each item has a number called an index. Counting starts at 0, not 1. This feels odd at first. That is normal.

```python run
pets = ["dog", "cat", "fish"]
print(pets[0])
print(pets[1])
print(pets[2])
print(pets[-1])
```

## What each part does
• pets[0] is the first item: dog.
• pets[1] is the second item: cat.
• pets[-1] counts from the end. It is the last item: fish.

# How to change an item

```python run
pets = ["dog", "cat", "fish"]
pets[1] = "turtle"
print(pets)
```

pets[1] = "turtle" swaps the second item for a new one.

# How to add and remove items

```python run
bag = ["map", "rope"]
bag.append("torch")
print(bag)
bag.remove("map")
print(bag)
print(len(bag))
```

## What each part does
• append("torch") adds an item to the end.
• remove("map") takes out the first item that matches.
• len(bag) gives the number of items.
• The dot means "do this to bag."

# Break it on purpose

```python run
# This code has a mistake on purpose.
pets = ["dog", "cat", "fish"]
print(pets[3])
```

Python shows an IndexError. There are 3 items, so the numbers are 0, 1, and 2. There is no number 3.

# Your project: game bag or to-do list
Start with a small version.

```python run
todo = []
todo.append("feed the cat")
todo.append("practice Python")

print(f"You have {len(todo)} jobs.")
print(todo)
```

todo = [] makes an empty list.

Now let the user add and view items.

```python
todo = []
choice = ""

while choice != "quit":
    choice = input("Type add, view, or quit: ")
    if choice == "add":
        item = input("What job? ")
        todo.append(item)
    elif choice == "view":
        print(todo)

print("Goodbye!")
```

## How to run it
In the Playground, type one answer per line, like this:

    add
    clean my room
    view
    quit

## What each part does
• The while loop shows the menu again and again.
• add asks for a job and appends it.
• view prints the whole list.
• quit ends the loop.

# Try it yourself
• Add a remove choice.
• Turn it into a game bag with items you pick.

# Words to know
• list: many values kept in order
• index: an item's number, starting at 0

# Learn more on W3Schools
• Lists: https://www.w3schools.com/python/python_lists.asp
• Get items: https://www.w3schools.com/python/python_lists_access.asp
• Add items: https://www.w3schools.com/python/python_lists_add.asp
• Remove items: https://www.w3schools.com/python/python_lists_remove.asp

```cheatsheet
pets = ["dog", "cat"] | make a list
pets[0] | first item
pets[-1] | last item
pets.append("fish") | add to the end
pets.remove("dog") | take one out
len(pets) | count the items
```
