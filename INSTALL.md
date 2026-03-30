# Dice Board Renderer - Module Files

This is a Foundry VTT module. Copy the entire `dice-board-renderer` folder to your `Data/modules/` directory.

## Setup for Foundry VTT

### Basic Installation
1. Download or clone this repository
2. Copy the entire folder to: `[YourFoundryDataFolder]/modules/dice-board-renderer`
3. Restart Foundry VTT or reload your world
4. Enable the module in Settings → Manage Modules

### Module Location
```
Data/
└── modules/
    └── dice-board-renderer/          ← Copy entire folder here
        ├── module.json
        ├── js/
        ├── css/
        ├── libs/
        ├── lang/
        └── [other files]
```

### First Run
1. Start your world
2. You should see the toolbar in the top-right corner
3. Click "🎲 Add Dice" to test

## What's Included

- **3D Dice Rendering** using Three.js
- **Interactive Controls** - drag, rotate, delete
- **Multiplayer Support** - all players see the same dice
- **6 Dice Types** - D4, D6, D8, D12, D20, D100
- **Full Documentation** - README, QUICKSTART, DEVELOPMENT guides
- **Fully Localized** - English and Ukrainian

## File Structure

```
dice-board-renderer/
├── module.json              # Module configuration
├── README.md                # User guide
├── QUICKSTART.md           # Getting started
├── DEVELOPMENT.md          # Developer guide
├── TESTING.md              # QA checklist
├── CHANGELOG.md            # Version history
├── js/
│   ├── module.js           # Foundry integration
│   ├── dice-manager.js     # Scene management
│   └── dice-factory.js     # Dice geometry
├── css/
│   └── styles.css          # UI styling
├── libs/
│   └── three.min.js        # Three.js (loads from CDN)
└── lang/
    ├── en.json             # English
    └── uk.json             # Ukrainian
```

## System Requirements

- **Foundry VTT** v12 (build 343+)
- **Browser** with WebGL support (Chrome, Firefox, Edge, Safari)
- **Three.js** r140 (loaded automatically)

## Features

### Creating Dice
- Click toolbar button or use chat commands
- 6 standard dice types
- Appear at canvas center

### Manipulating Dice
- **Move:** Click and drag
- **Rotate:** Right-click for menu
- **Delete:** Right-click → Delete

### Clearing
- Clear all dice button in toolbar
- Or use chat command

## Language Support

- 🇺🇦 **Ukrainian** (default)
- 🇬🇧 **English**

Automatically matches your Foundry language settings.

## Known Limitations

- **Session-based** - dice cleared on reload
- **No physics** - manual placement only
- **White dice** - no custom colors yet
- **No persistence** - not saved to scenes

## Troubleshooting

### Module doesn't appear
1. Check it's in correct folder: `Data/modules/dice-board-renderer/`
2. Verify `module.json` exists in root
3. Restart Foundry or reload world
4. Check browser console (F12) for errors

### Dice don't render
1. Ensure Three.js loaded (check network tab F12)
2. Check browser supports WebGL
3. Try different browser
4. Check console for error messages

### Performance issues
1. Reduce number of dice on screen
2. Close other heavy modules
3. Try in a fresh world
4. Check GPU VRAM usage

## Support

- Read README.md for detailed documentation
- Check QUICKSTART.md for tutorial
- See TESTING.md for verification
- Review DEVELOPMENT.md for extensions

## License

This module is provided as-is for Foundry VTT.

## Credits

Built with Three.js for Foundry Virtual Tabletop.

---

For installation help, see [QUICKSTART.md](QUICKSTART.md)  
For technical details, see [DEVELOPMENT.md](DEVELOPMENT.md)
