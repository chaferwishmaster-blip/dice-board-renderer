# Dice Board Renderer - User Guide

A Foundry VTT module that allows you to render and manage 3D dice on the game board. Place dice, rotate them to any side, and keep them on the board until manually deleted.

## Features

✨ **3D Dice Rendering**
- Support for all standard dice: D4, D6, D8, D12, D20, D100
- Real-time 3D visualization using Three.js
- Smooth rendering with proper lighting and shadows

🎮 **Interactive Controls**
- Click to select dice
- Drag to move dice on the board
- Right-click to open context menu for rotation options
- Rotate dice around X, Y, or Z axes
- Rotate dice clockwise/counterclockwise

👥 **Multiplayer Support**
- All players can see and interact with dice
- Real-time synchronization across the table
- Persistent during the session

🎲 **Dice Types**
- **D4** - Tetrahedron (4-sided)
- **D6** - Cube (6-sided)
- **D8** - Octahedron (8-sided)
- **D12** - Dodecahedron (12-sided)
- **D20** - Icosahedron (20-sided)
- **D100** - Percentile die (10-sided with 0, 10, 20... 90)

## Installation

1. **Extract the module** to your Foundry data folder:
   ```
   Data/modules/dice-board-renderer/
   ```

2. **Enable the module** in your world settings:
   - Open Foundry VTT
   - Go to **Settings** → **Manage Modules**
   - Find "Dice Board Renderer"
   - Check the box to enable it
   - Restart the world (optional but recommended)

3. **Download Three.js library** (required):
   - The module includes a placeholder for Three.js
   - It will attempt to load from CDN automatically
   - For offline use, download from: https://cdn.jsdelivr.net/npm/three@r140/build/three.min.js
   - Save it to: `modules/dice-board-renderer/libs/three.min.js`

## Usage

### Creating Dice

**Option 1: Toolbar Button**
- Click the **🎲 Add Dice** button in the top-right corner
- Select the dice type from the dialog
- Dice will appear at the center of the screen

**Option 2: Chat Command**
```
/dice-board-renderer create d20
```
Replace `d20` with desired dice: `d4`, `d6`, `d8`, `d12`, `d20`, or `d100`

### Manipulating Dice

**Move Dice:**
- Left-click on a die to select it
- Drag with left-mouse button held to move it

**Rotate Dice:**
- Right-click on a die to open the context menu
- Choose rotation option:
  - **Обернути X** / **Rotate X** - Flip forward/backward
  - **Обернути Y** / **Rotate Y** - Flip left/right
  - **Обернути Z** / **Rotate Z** - Rotate horizontally
  - **⟳ 90°** - Rotate clockwise 90 degrees
  - **⟲ -90°** - Rotate counter-clockwise 90 degrees

**Delete Dice:**
- Right-click on a die
- Select **Видалити** / **Delete**

### Clearing All Dice

- Click the **🗑️ Clear All** button in the toolbar
- Confirm the deletion when prompted

## Language Support

The module supports:
- 🇺🇦 **Ukrainian** (Default)
- 🇬🇧 **English**

Language is determined by your Foundry VTT language settings.

## Configuration

Currently, the module has minimal configuration. You can adjust:

- **Dice Scale** - Settings → Configure Settings → World Settings
  - Adjust the size of dice (0.5x to 3x)

## Architecture

The module is built with a clean separation of concerns:

- **DiceFactory** - Creates and manages 3D dice geometries
- **DiceManager** - Handles scene rendering, interaction, and dice management
- **Module** - Foundry VTT integration and UI systems

All dice are session-based and will disappear when the world is reloaded.

## Technical Details

- **Framework**: Three.js r140
- **Rendering**: WebGL with orthographic camera
- **Persistence**: Session-based (clears on reload)
- **Multiplayer**: Socket-based synchronization
- **Compatibility**: Foundry VTT v12, build 343+

## Troubleshooting

**Dice not appearing?**
- Check that the module is enabled
- Verify your canvas has loaded
- Check browser console for errors (F12)

**Three.js not loading?**
- Check your internet connection for CDN access
- Manually download Three.js to `/libs/three.min.js`
- Check browser console for CORS errors

**Performance issues?**
- Reduce number of dice on screen
- Disable other heavy modules temporarily
- Check GPU memory usage

## Known Limitations

- Dice are cleared when the world reloads
- No physics simulation (manual placement only)
- No custom textures/colors yet (white dice only)
- No recording/playback of dice rolls

## Future Enhancements

Possible future features:
- [ ] Custom dice colors and textures
- [ ] Dice storage/save to journal
- [ ] Physics simulation with rolling
- [ ] Dice result detection and automatic reporting
- [ ] Custom dice faces (text/symbols)
- [ ] Sound effects on rotation

## Credits

Built for Foundry VTT using Three.js.

## License

This module is provided as-is for use with Foundry VTT.

---

## Архітектура для розвитку

See the original README for technical architecture details on how the dice rendering pipeline works.
