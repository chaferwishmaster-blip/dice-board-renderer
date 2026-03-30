# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2024-01-15

### Initial Release

**Features:**
- 3D dice rendering using Three.js (D4, D6, D8, D12, D20, D100)
- Interactive dice manipulation (move, rotate)
- Multi-player synchronization via WebSockets
- Context menu for dice rotation controls
- Session-based persistence (clears on reload)
- Toolbar with quick dice creation button
- Support for English and Ukrainian languages

**Architecture:**
- DiceFactory: Handles 3D geometry creation for all dice types
- DiceManager: Manages Three.js scene, camera, renderer, and interactions
- Module integration with Foundry VTT hooks and systems

**UI Components:**
- Toolbar with "Add Dice" and "Clear All" buttons
- Dialog for selecting dice type
- Context menu with rotation options
- Responsive design for different screen sizes

**Supported Dice:**
- D4 (Tetrahedron)
- D6 (Cube)
- D8 (Octahedron)
- D12 (Dodecahedron)
- D20 (Icosahedron)
- D100 (Percentile Die)

### Limitations
- No physics simulation (manual placement only)
- Session-based only (no scene persistence)
- White dice only (no custom colors yet)
- No built-in Three.js library (loads from CDN)

---

## Planned Features

- [ ] Custom dice colors and materials
- [ ] Persistent dice storage to journals/notes
- [ ] Physics simulation with rolling mechanics
- [ ] Automatic result detection
- [ ] Sound effects for rotations
- [ ] Dice history/undo
- [ ] Custom dice faces
- [ ] Performance optimization with instanced rendering
- [ ] Tutorial/onboarding system
