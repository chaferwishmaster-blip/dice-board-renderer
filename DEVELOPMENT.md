# Development Guide

This guide explains how to extend and develop the Dice Board Renderer module.

## Project Structure

```
dice-board-renderer/
├── module.json              # Module manifest
├── README.md                # User documentation
├── CHANGELOG.md             # Version history
├── DEVELOPMENT.md           # This file
├── js/
│   ├── module.js           # Main Foundry VTT integration
│   ├── dice-manager.js     # Three.js scene and interaction management
│   └── dice-factory.js     # 3D dice geometry creation
├── css/
│   └── styles.css          # UI styling
├── libs/
│   └── three.min.js        # Three.js library (CDN placeholder)
└── lang/
    ├── en.json             # English translations
    └── uk.json             # Ukrainian translations
```

## Core Components

### DiceFactory

**Purpose:** Creates 3D dice geometries and materials.

**Key Methods:**
- `createDie(type)` - Create a die of specified type
- `cloneDie(originalDie)` - Clone a die instance

**Extending:**
To add new dice types, add a new `createDxxx()` method:

```javascript
createD10(group) {
  const geometry = new THREE.OctahedronGeometry(1.5, 0);
  const mesh = new THREE.Mesh(geometry, this.materials.white);
  this.addNumbersToFaces(mesh, 10);
  group.add(mesh);
}
```

Then update `createDie()` to handle 'd10' case.

### DiceManager

**Purpose:** Manages the Three.js scene, camera, renderer, and user interactions.

**Key Methods:**
- `initialize()` - Set up Three.js environment
- `addDice(type, x, y)` - Add dice to scene
- `removeDice(diceId)` - Remove dice from scene
- `rotateDiceX/Y/Z(diceId, angle)` - Rotate dice
- `moveDice(diceId, x, y)` - Move dice on board

**Extending Interactions:**
Add new mouse event handlers in `onMouseMove`, `onMouseClick`, or add new listeners:

```javascript
this.containerElement.addEventListener('wheel', (e) => {
  // Handle mouse wheel for zoom or rotation
});
```

### Module Integration

**Purpose:** Glue between Foundry VTT and the dice system.

**Key Hooks:**
- `init` - Register settings
- `canvasInit` - Initialize DiceManager
- `ready` - Register game commands

**Extending UI:**
Modify `addDiceUIButton()` to add more buttons or change toolbar layout.

## Adding New Features

### Example 1: Custom Dice Colors

Modify `DiceFactory.initializeMaterials()`:

```javascript
this.materials.red = new THREE.MeshStandardMaterial({
  color: 0xff0000,
  metalness: 0.1,
  roughness: 0.4,
});
```

Then add a parameter to `createDie()` to accept color preference.

### Example 2: Dice History/Undo

Add to `DiceManager`:

```javascript
class DiceManager {
  constructor() {
    // ... existing code ...
    this.history = [];
    this.historyIndex = -1;
  }

  recordAction(action) {
    this.history.splice(this.historyIndex + 1);
    this.history.push(action);
    this.historyIndex++;
  }

  undo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      const action = this.history[this.historyIndex];
      // Apply action
    }
  }
}
```

### Example 3: Persistent Storage

Add to `DiceManager`:

```javascript
saveDiceToJournal() {
  const diceData = this.getAllDice();
  const note = await JournalEntry.create({
    name: 'Saved Dice State',
    content: JSON.stringify(diceData, null, 2),
  });
  return note.id;
}

loadDiceFromJournal(journalId) {
  const journal = game.journal.get(journalId);
  const data = JSON.parse(journal.content);
  // Recreate dice from data
}
```

## Performance Considerations

1. **Geometry Caching:** DiceFactory caches geometries to avoid recreation
2. **Material Reuse:** Shared materials reduce memory and draw calls
3. **Instancing:** For many dice, consider using `InstancedMesh`
4. **LOD:** Use level-of-detail for distant dice

Example instancing:

```javascript
const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = this.materials.white;
const count = this.dice.size;
const instancedMesh = new THREE.InstancedMesh(geometry, material, count);

let index = 0;
this.dice.forEach((die) => {
  instancedMesh.setMatrixAt(index++, die.matrix);
});

instancedMesh.instanceMatrix.needsUpdate = true;
this.scene.add(instancedMesh);
```

## Testing

### Unit Testing
Create a test file: `js/dice-factory.test.js`

```javascript
describe('DiceFactory', () => {
  let factory;

  beforeEach(() => {
    factory = new DiceFactory();
  });

  it('should create a D20', () => {
    const die = factory.createDie('d20');
    expect(die.userData.diceType).toBe('d20');
  });

  it('should have 20 faces', () => {
    const die = factory.createDie('d20');
    expect(die.children.length).toBeGreaterThan(0);
  });
});
```

### Manual Testing
1. Enable the module in Foundry
2. Open browser console (F12)
3. Type: `diceManager.addDice('d20', 500, 500)`
4. Observe dice appear at coordinates (500, 500)

## Debugging

Enable debug logging:

```javascript
// In module.js
const DEBUG = true;

function debugLog(...args) {
  if (DEBUG) console.log('[DiceRenderer]', ...args);
}
```

Use DevTools:
```javascript
// Access from console
diceManager.getAllDice()  // See all dice
diceManager.dice          // See Map of dice
canvas.scene              // Access Foundry scene
```

## Performance Profiling

Use Chrome DevTools Performance tab:

1. Open DevTools (F12)
2. Go to Performance tab
3. Record while interacting with dice
4. Look for bottlenecks in:
   - raycasting
   - matrix updates
   - render calls

## Localization

Add new language in `lang/new_language.json`:

```json
{
  "DICE.Title": "Translation here",
  "DICE.AddButton": "..."
}
```

Register in `module.json`:

```json
{
  "lang": "xx",
  "name": "Language Name",
  "path": "lang/xx.json"
}
```

## Building and Distribution

### Prepare for release:

1. Update version in `module.json`
2. Update `CHANGELOG.md`
3. Test thoroughly
4. Create GitHub release with:
   - Installation instructions
   - Download link to ZIP
   - Release notes

### Directory structure for distribution:

```
dice-board-renderer-1.0.0.zip
└── dice-board-renderer/
    ├── module.json
    ├── README.md
    ├── js/
    ├── css/
    ├── libs/
    └── lang/
```

## External Dependencies

- **Three.js r140** - 3D graphics library
- **Foundry VTT v12** - VTT platform

Optional future:
- **Cannon-es** - Physics engine
- **Babel** - For older browser support

## Common Issues and Solutions

**Three.js not loading:**
- Add manual CDN script to `libs/three.min.js`
- Check network tab for 404s

**Dice not appearing:**
- Check DiceManager.initialized flag
- Verify raycasting setup
- Check scene.add() is called

**Performance degradation:**
- Profile with DevTools
- Reduce number of lights
- Use simpler geometries
- Implement frustum culling

## Code Style

- Use `const`/`let` (no `var`)
- Comment complex logic
- Use descriptive variable names
- Keep methods under 50 lines
- Use camelCase for variables
- Use PascalCase for classes

## Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [Foundry VTT Development](https://github.com/foundryvtt/foundryvtt)
- [WebGL Performance](https://www.khronos.org/webgl/wiki/Tutorial)

---

For questions or contributions, please open an issue or pull request.
