title: Files
group: Errors, Files, and Random
summary: Save data so your program can remember it.
---
# What you will learn
• write text into a file
• read it back
• understand why programs save data

# Why use files?
Variables are forgotten when a program ends. A file stays on the computer. That is how a game can remember your high score.

# About this website
Files you make here last only while the page is open. Reloading the page erases them. To see real saving, run your code on a computer in Thonny or VS Code.

# How to write a file

```python run
with open("notes.txt", "w") as file:
    file.write("Buy milk\n")
    file.write("Walk the dog\n")

print("Saved.")
```

## What each part does
• open() opens a file.
• "notes.txt" is the file name.
• "w" means write. It makes the file if it is missing.
• with ... as file: closes the file for you when the indented code ends.
• file.write() puts text in the file.
• \n means "start a new line."

## Watch out
"w" erases everything that was in the file before. To keep the old text, use "a". It means append, or add to the end.

# How to read a file

```python run
with open("notes.txt", "w") as file:
    file.write("Buy milk\n")

with open("notes.txt", "a") as file:
    file.write("Walk the dog\n")

with open("notes.txt", "r") as file:
    for line in file:
        print(line.strip())
```

## What each part does
• "r" means read.
• The for loop gets one line at a time.
• strip() cuts off the hidden new line at the end.

# How to save and load a list

```python run
def save_list(items):
    with open("todo.txt", "w") as file:
        for item in items:
            file.write(item + "\n")

def load_list():
    items = []
    with open("todo.txt", "r") as file:
        for line in file:
            items.append(line.strip())
    return items

save_list(["math homework", "clean desk"])
print(load_list())
```

## What each part does
• save_list writes each item on its own line.
• load_list reads the lines back into a new list.

# What if there is no file yet?
Reading a missing file causes a FileNotFoundError. Use try and except to handle it.

```python run
try:
    with open("missing.txt", "r") as file:
        print(file.read())
except FileNotFoundError:
    print("No saved file yet. Starting fresh.")
```

## What each part does
• try: runs code that might fail.
• except FileNotFoundError: runs only if the file is missing.
• The program keeps going and does not crash.

# Your project: a to-do list that remembers

```python
def load_list():
    items = []
    try:
        with open("todo.txt", "r") as file:
            for line in file:
                items.append(line.strip())
    except FileNotFoundError:
        print("Starting a new list.")
    return items

def save_list(items):
    with open("todo.txt", "w") as file:
        for item in items:
            file.write(item + "\n")

todo = load_list()
print(f"Your list: {todo}")

new_item = input("Add a job: ")
todo.append(new_item)
save_list(todo)
print("Saved!")
```

## How to test it
1. Save the code as todo.py in your project folder.
2. Run it and add a job.
3. Run it again. Your first job should still be there.

Keep todo.txt in the same folder as your code. Run the program from that folder.

# Challenge
Make sure your app loads its saved data when you open it again. Then add one new saved item.

# Words to know
• file: saved data with a name
• append: add to the end

# Learn more on W3Schools
• Open and read files: https://www.w3schools.com/python/python_file_open.asp
• Write files: https://www.w3schools.com/python/python_file_write.asp
• try and except: https://www.w3schools.com/python/python_try_except.asp

```cheatsheet
open("a.txt", "w") | write (erases old text)
open("a.txt", "a") | add to the end
open("a.txt", "r") | read
file.write("text") | put text in
file.read() | read it all
```
