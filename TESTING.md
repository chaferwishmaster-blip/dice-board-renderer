# Testing Checklist

Use this checklist to verify the module is working correctly.

## Pre-Installation

- [ ] Foundry VTT v12 (build 343+) is installed
- [ ] You have access to the Data/modules directory
- [ ] Module ZIP is extracted to `Data/modules/dice-board-renderer/`

## Installation Verification

- [ ] Module appears in Settings → Manage Modules list
- [ ] Module can be enabled (checkbox available)
- [ ] No console errors after enabling module
- [ ] Toolbar appears in top-right corner after canvas loads

## UI Functionality

### Toolbar Buttons
- [ ] "🎲 Add Dice" button is visible
- [ ] "🗑️ Clear All" button is visible
- [ ] Buttons respond to clicks (no lag)
- [ ] Buttons have proper hover effects

### Add Dice Dialog
- [ ] Dialog opens when clicking "Add Dice"
- [ ] All 6 dice types are displayed:
  - [ ] D4 (4-gранна)
  - [ ] D6 (6-gранна) - Куб
  - [ ] D8 (8-gранна)
  - [ ] D12 (12-gранна)
  - [ ] D20 (20-gранна)
  - [ ] D100 (Процентна)
- [ ] Clicking a dice type creates that dice
- [ ] Dialog closes after selection

## Dice Creation

Test creating each dice type:

### D4
- [ ] Dice appears as tetrahedron
- [ ] Has 4 faces with numbers 1-4
- [ ] Renders with proper lighting

### D6
- [ ] Dice appears as cube
- [ ] Has 6 faces with numbers 1-6
- [ ] Can see shading/shadows

### D8
- [ ] Dice appears as octahedron
- [ ] Has 8 faces
- [ ] Renders correctly

### D12
- [ ] Dice appears as dodecahedron
- [ ] Has 12 faces
- [ ] All faces visible when rotating

### D20
- [ ] Dice appears as icosahedron
- [ ] Has 20 faces
- [ ] Proportions look correct

### D100
- [ ] Dice appears similar to D20
- [ ] Shows 0, 10, 20, 30, etc. on faces (percentile)
- [ ] All 10 values visible

## Dice Interaction

### Moving Dice
- [ ] Can click on dice to select (highlight appears)
- [ ] Selected dice shows visual feedback
- [ ] Can drag dice around the board
- [ ] Dice stays within window bounds (doesn't go off-screen)
- [ ] Multiple dice can be moved independently

### Context Menu
- [ ] Right-clicking dice opens context menu
- [ ] Menu appears near cursor
- [ ] Menu has 7 options:
  - [ ] Обернути X / Rotate X
  - [ ] Обернути Y / Rotate Y
  - [ ] Обернути Z / Rotate Z
  - [ ] ⟳ 90° (clockwise)
  - [ ] ⟲ -90° (counter-clockwise)
  - [ ] Видалити / Delete

### Rotation
- [ ] Rotate X flips dice front-to-back
- [ ] Rotate Y flips dice left-to-right
- [ ] Rotate Z spins dice horizontally
- [ ] Each rotation is exactly 90 degrees
- [ ] Multiple rotations accumulate correctly
- [ ] Can reach any face with rotations

### Deletion
- [ ] Right-click context menu shows Delete
- [ ] Clicking Delete removes dice immediately
- [ ] Deleted dice is no longer rendered
- [ ] Deleted dice no longer interactable

## Advanced Features

### Clear All Button
- [ ] Clicking "Clear All" shows confirmation dialog
- [ ] Confirming removes all dice from board
- [ ] Canceling keeps dice on board
- [ ] All dice are properly cleaned up (no memory leaks)

### Chat Commands
- [ ] Command `/dice-board-renderer create d20` creates D20
- [ ] Command `/dice-board-renderer create d6` creates D6
- [ ] Can create each type with command
- [ ] Invalid types fall back to D6

### Window Resize
- [ ] Resizing browser window doesn't break rendering
- [ ] Dice remain visible after resize
- [ ] Interaction still works (drag/rotate)
- [ ] No console errors on resize

## Multiplayer (if available)

- [ ] Create dice on one client
- [ ] Other clients see the same dice
- [ ] Moving dice syncs to other players
- [ ] Rotating dice syncs to other players
- [ ] Deleting dice syncs to other players
- [ ] No desync issues

## Performance

- [ ] Smooth rendering (60 FPS if possible)
- [ ] No lag when creating/moving/rotating
- [ ] 10 dice on screen perform well
- [ ] 20 dice on screen manageable
- [ ] No memory leaks (RAM stable over time)

## Localization

Check both languages function:

### Ukrainian (Українська)
- [ ] Default UI is in Ukrainian
- [ ] All text displays correctly (no encoding issues)
- [ ] Special characters render properly (і, ґ, etc.)

### English
- [ ] Can switch to English in Foundry settings
- [ ] All text switches to English
- [ ] No missing translations

## Browser Compatibility

Test on:
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Edge
- [ ] Safari (if applicable)

## Error Handling

### Graceful Degradation
- [ ] No unhandled exceptions in console
- [ ] Module loads even if Three.js CDN is slow
- [ ] Meaningful error messages if something fails
- [ ] Can still interact with Foundry UI

### Edge Cases
- [ ] No errors when spamming buttons
- [ ] Can create 100+ dice without crash
- [ ] Rapid clicking doesn't cause issues
- [ ] Resizing during dice creation works

## Visual Quality

- [ ] Dice have proper lighting
- [ ] Shadows are visible on dice
- [ ] Numbers are readable on faces
- [ ] Colors are correct (white dice)
- [ ] No texture seams or artifacts
- [ ] Smooth shading (no faceted look)

## Cleanup

- [ ] Dice removed from scene when deleted
- [ ] Memory freed when dice cleared
- [ ] Three.js WebGL context properly managed
- [ ] No dangling references in console objects

## Known Limitations

Verify these limitations exist as expected:

- [ ] Dice persist only during session (gone after reload)
- [ ] Dice are white only (no custom colors)
- [ ] No physics simulation (manual placement)
- [ ] No sound effects
- [ ] No dice result detection

## Documentation

- [ ] README.md is comprehensive
- [ ] QUICKSTART.md works as tutorial
- [ ] DEVELOPMENT.md is accurate
- [ ] Code comments are clear
- [ ] Examples in docs are working

## Sign-Off

- [ ] All critical tests pass ✅
- [ ] All important tests pass ✅
- [ ] All should-have tests pass ✅
- [ ] Documentation is complete ✅
- [ ] Ready for release ✅

---

## Testing Notes

Record any issues found:

```
Issue #1: [Description]
- Steps to reproduce:
- Expected:
- Actual:
- Severity: [Critical/High/Medium/Low]

Issue #2: [Description]
...
```

## Sign-Off Signature

**Tested By:** ________________  
**Date:** ________________  
**Version:** ________________  
**Result:** ☐ PASS  ☐ FAIL  

---

If all tests pass, the module is ready for distribution! 🎉
