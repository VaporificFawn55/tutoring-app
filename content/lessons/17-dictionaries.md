title: Dictionaries
group: Lists and Dictionaries
summary: Look up values by name.
---
# What you will learn
• make a dictionary
• look up, add, and change values
• choose a list or a dictionary

# What is a dictionary?
Think of the contacts on a phone. You look up a name to get a number. A dictionary works the same way. Each key points to a value.

# How to make one
Use curly braces { }. Write key: value. Put commas between pairs.

```python run
player = {"name": "Jay", "hp": 100}
print(player)
```

## What each part does
• "name" and "hp" are keys. They are the labels.
• "Jay" and 100 are values.
• The colon joins a key to its value.

# How to look up a value
Put the key inside [ ].

```python run
player = {"name": "Jay", "hp": 100}
print(player["name"])
print(player["hp"])
```

# How to change and add

```python run
player = {"name": "Jay", "hp": 100}
player["hp"] = 80
player["coins"] = 5
print(player)
```

## What each part does
• "hp" is already there, so its value changes to 80.
• "coins" is new, so it gets added.

# Break it on purpose

```python run
# This code has a mistake on purpose.
player = {"name": "Jay", "hp": 100}
print(player["speed"])
```

Python shows a KeyError. There is no "speed" key. You can check first with in:

```python run
player = {"name": "Jay", "hp": 100}
print("speed" in player)
print("hp" in player)
```

# How to loop over a dictionary

```python run
player = {"name": "Jay", "hp": 100, "coins": 5}
for key, value in player.items():
    print(f"{key}: {value}")
```

## What each part does
• .items() gives each key with its value.
• key and value hold one pair each time.

# List or dictionary?
• Use a list for items in order, like a line of songs.
• Use a dictionary to look things up by name, like a score for each player.

# Your project: word counter
Count how many times each word shows up.

```python run
sentence = "the cat saw the dog and the dog ran"
words = sentence.split()
counts = {}

for word in words:
    if word in counts:
        counts[word] += 1
    else:
        counts[word] = 1

for word, number in counts.items():
    print(f"{word}: {number}")
```

## What each part does
• split() cuts the sentence into a list of words.
• counts = {} makes an empty dictionary.
• If the word is already there, add 1.
• If not, start it at 1.

# Another idea: game bag

```python run
bag = {"potion": 2, "arrow": 10}
bag["potion"] -= 1
bag["gem"] = 1
print(bag)
```

# Try it yourself
• Change the sentence.
• Make a dictionary about you: name, age, and favorite food.

# Words to know
• dictionary: pairs of keys and values
• key: the label you search by
• value: what the key points to

# Learn more on W3Schools
• Dictionaries: https://www.w3schools.com/python/python_dictionaries.asp
• Loop dictionaries: https://www.w3schools.com/python/python_dictionaries_loop.asp
• split(): https://www.w3schools.com/python/ref_string_split.asp

```cheatsheet
p = {"hp": 100} | make a dictionary
p["hp"] | look up a value
p["hp"] = 80 | change or add
"hp" in p | is the key there?
p.items() | keys with values
```
