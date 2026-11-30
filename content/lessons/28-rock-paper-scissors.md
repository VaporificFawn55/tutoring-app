title: Rock-Paper-Scissors
group: Projects
summary: Play a best of 5 match against the computer.
---
# What you will learn
• use loops, choices, and input together
• test your game with many answers

# Your project: rock-paper-scissors
You play against the computer. The first to win 3 rounds wins the match. That is called "best of 5."

## Plan
1. Start both scores at 0.
2. Loop until someone has 3 wins.
3. Ask the player to choose.
4. Let the computer choose.
5. Decide who won the round.

# How the computer chooses
random.choice() picks one item from a group. The words inside [ ] are a list. The Lists tab explains them.

```python run
import random

computer = random.choice(["rock", "paper", "scissors"])
print(computer)
```

# The game

```python
import random

player_wins = 0
computer_wins = 0

while player_wins < 3 and computer_wins < 3:
    player = input("rock, paper, or scissors? ")
    computer = random.choice(["rock", "paper", "scissors"])
    print(f"The computer picked {computer}.")

    if player != "rock" and player != "paper" and player != "scissors":
        print("That is not a choice. Try again.")
    elif player == computer:
        print("It is a tie.")
    elif (
        (player == "rock" and computer == "scissors")
        or (player == "paper" and computer == "rock")
        or (player == "scissors" and computer == "paper")
    ):
        print("You win this round!")
        player_wins += 1
    else:
        print("The computer wins this round.")
        computer_wins += 1

if player_wins == 3:
    print("You won the match!")
else:
    print("The computer won the match.")
```

## What each part does
• while ... < 3 keeps playing until one side has 3 wins.
• The first if catches answers that are not allowed.
• The first elif checks for a tie.
• The long elif lists the three ways you can win. The outer ( ) let it fit on many lines.
• else means the computer won.
• += 1 adds one win.

## How to play
It is best in Thonny, VS Code, or Replit. In the Playground, type many choices first, one per line. Ties and wrong words use up lines, so type at least 15.

## Test it
Try strange answers: Rock, ROCK, banana, or an empty line. What happens?

# Challenge
Show the score after each round. Or, for a bigger challenge, add "lizard" and "spock" to the game.

# Learn more on W3Schools
• random: https://www.w3schools.com/python/module_random.asp
• while loops: https://www.w3schools.com/python/python_while_loops.asp
