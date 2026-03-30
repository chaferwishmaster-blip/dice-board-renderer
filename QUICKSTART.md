# Quick Start Guide

Welcome to Dice Board Renderer! This guide will get you up and running in minutes.

## Installation

### Step 1: Get the Module

Option A: Download from GitHub
- Download the ZIP file
- Extract to `Data/modules/dice-board-renderer/`

Option B: Install via Foundry UI
- In Foundry, go to Settings → Manage Modules
- Search for "Dice Board Renderer"
- Click Install

### Step 2: Enable the Module

1. Start your Foundry world
2. Go to **Settings** → **Manage Modules**
3. Find **"Dice Board Renderer"** in the list
4. Check the box next to it
5. (Optional) Reload the world

### Step 3: Verify Installation

You should see the **🎲 Dice Board Renderer** toolbar in the top-right corner of your screen.

## Your First Dice

### Creating a Dice

**Method 1: Click the Button**
1. Click the **🎲 Add Dice** button in the toolbar
2. Select the type you want (e.g., "D20")
3. A dice appears in the center of your screen!

**Method 2: Use Chat Command**
Type in chat:
```
/dice-board-renderer create d20
```

### Manipulating the Dice

**Move it:**
- Click and drag the dice to a new location

**Rotate it:**
- Right-click on the dice
- Choose a rotation option:
  - **Обернути X** or **Rotate X** - Flip forward/backward
  - **Обернути Y** or **Rotate Y** - Flip left/right  
  - **⟳ 90°** - Turn clockwise
  - **⟲ -90°** - Turn counter-clockwise

**Delete it:**
- Right-click on the dice
- Click **Видалити** / **Delete**

## All Dice Types

| Dice | Type | Faces | Best For |
|------|------|-------|----------|
| **D4** | 4-sided | 4 | Damage rolls |
| **D6** | 6-sided cube | 6 | Basic rolls |
| **D8** | 8-sided | 8 | Weapon damage |
| **D12** | 12-sided | 12 | Special attacks |
| **D20** | 20-sided | 20 | Attack/ability checks |
| **D100** | Percentile | 10 (0-90) | Percentile rolls |

## Common Tasks

### Clear all dice from the board
- Click the **🗑️ Clear All** button in toolbar
- Confirm when asked

### Create multiple dice at once
1. Click **Add Dice** multiple times
2. The new dice will appear slightly offset from previous one

### Rotate dice to show a specific number
- Right-click the dice
- Use the rotation buttons to turn it until desired number faces up
- Rotate multiple times if needed

## Tips & Tricks

💡 **Organize Your Dice**
- Group multiple dice in a line for easy access
- Use different types for different purposes
- Clear old dice to reduce clutter

💡 **Quick Rotations**
- Use **⟳ 90°** for quick adjustments
- Combine multiple rotations to reach any position

💡 **Performance**
- Keep fewer than 20 dice on screen for best performance
- Clear dice regularly to free resources

💡 **Multiplayer**
- All players see the same dice
- Any player can move or rotate any dice
- Changes sync instantly

## Troubleshooting

### The toolbar doesn't appear
- Check that the module is enabled (Settings → Modules)
- Try reloading the world
- Check browser console for errors (press F12)

### Dice don't appear after clicking Add
- Make sure your game board has loaded
- Try a different dice type
- Check your browser console (F12) for error messages

### I can't move or rotate the dice
- Make sure you're clicking directly on the dice
- Try right-clicking instead for the context menu
- Check that the module is still enabled

### Three.js library error in console
- This is usually fine - it's loading from CDN
- If dice don't render, check your internet connection

## Next Steps

- **Experiment** with different dice types
- **Read** the full README.md for advanced features
- **Explore** the Development Guide for extending the module
- **Report** bugs or suggest features on GitHub

## Need Help?

- Check the README.md for detailed documentation
- Look in your browser console (F12) for error messages
- Search GitHub issues for similar problems

---

**Enjoy rolling your dice!** 🎲✨
