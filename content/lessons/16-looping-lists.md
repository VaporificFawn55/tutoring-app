title: Looping Through Lists
group: Lists and Dictionaries
summary: Visit every item to add, search, and find the highest.
---
# What you will learn
• loop over each item in a list
• find the total, highest, and lowest
• search a list

# How to loop over a list
Write for, a name for one item, in, and the list.

```python run
snacks = ["apple", "chips", "yogurt"]
for snack in snacks:
    print(f"I like {snack}.")
```

## What each part does
• snacks is the whole list.
• snack holds one item each time through.
• The loop ends after the last item.

# How to add up a list

```python run
scores = [80, 95, 62]
total = 0
for score in scores:
    total += score
print(total)
```

total starts at 0. Each score is added to it.

# How to find the highest
Think about how you do it by hand. You remember the best one so far. Then you check the next one.

```python run
scores = [80, 95, 62]
highest = scores[0]
for score in scores:
    if score > highest:
        highest = score
print(highest)
```

## What each part does
• highest = scores[0] starts with the first score.
• if score > highest: asks if this one is bigger.
• highest = score saves the new best.

To find the lowest, use < instead.

# Built-in helpers
Python can also do these jobs for you.

```python run
scores = [80, 95, 62]
print(sum(scores))
print(max(scores))
print(min(scores))
print(len(scores))
```

## What each part does
• sum() adds all the numbers.
• max() finds the biggest.
• min() finds the smallest.
• len() counts the items.

# How to search a list

```python run
names = ["Mia", "Leo", "Sam"]
looking_for = "Leo"
found = False

for name in names:
    if name == looking_for:
        found = True

print(found)
```

## What each part does
• found starts as False.
• If a name matches, found becomes True.

# Your project: grade book

```python run
scores = [88, 45, 92, 73, 59, 100]

average = sum(scores) / len(scores)

passed = 0
for score in scores:
    if score >= 60:
        passed += 1

print(f"Average: {average:.1f}")
print(f"Highest: {max(scores)}")
print(f"Lowest: {min(scores)}")
print(f"Passing: {passed}")
```

## What each part does
• The average is the total divided by how many there are.
• passed counts every score of 60 or more.
• :.1f shows 1 digit after the dot.

# Try it yourself
• Change the scores.
• Use a loop to find the highest without max().

# Challenge
Add one feature to your grade book: count how many scores are above the average.

Hint: you already have average. Make a new counter. Compare each score with average.

# Learn more on W3Schools
• Loop lists: https://www.w3schools.com/python/python_lists_loop.asp
• sum(): https://www.w3schools.com/python/ref_func_sum.asp
• max(): https://www.w3schools.com/python/ref_func_max.asp
• min(): https://www.w3schools.com/python/ref_func_min.asp

```cheatsheet
for item in items: | visit each item
sum(scores) | add them up
max(scores) | highest
min(scores) | lowest
```
