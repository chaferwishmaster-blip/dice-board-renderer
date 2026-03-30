/**
 * DiceManager - Manages 3D dice on the game board
 */
class DiceManager {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.dice = new Map(); // id -> dice object
    this.hoveredDice = null;
    this.selectedDice = null;
    this.diceFactory = new DiceFactory();
    this.initialized = false;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.containerElement = null;
  }

  /**
   * Initialize the Three.js scene
   */
  initialize() {
    if (this.initialized) return;

    // Create container
    this.containerElement = document.createElement('div');
    this.containerElement.id = 'dice-board-container';
    this.containerElement.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: auto;
      z-index: 100;
    `;
    document.body.appendChild(this.containerElement);

    // Scene setup
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);
    this.scene.background.transparent = true;

    // Renderer setup
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    this.containerElement.appendChild(this.renderer.domElement);

    // Camera setup - orthographic for board view
    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.OrthographicCamera(
      -window.innerWidth / 2,
      window.innerWidth / 2,
      window.innerHeight / 2,
      -window.innerHeight / 2,
      0.1,
      2000
    );
    this.camera.position.z = 500;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(100, 100, 100);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);

    // Event listeners
    window.addEventListener('resize', () => this.onWindowResize());
    this.containerElement.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.containerElement.addEventListener('click', (e) => this.onMouseClick(e));
    this.containerElement.addEventListener('contextmenu', (e) => this.onRightClick(e));

    // Start animation loop
    this.animate();

    this.initialized = true;
  }

  /**
   * Add a new die to the board
   * @param {string} type - d4, d6, d8, d12, d20, d100
   * @param {number} x - Canvas X position
   * @param {number} y - Canvas Y position
   */
  addDice(type, x = 0, y = 0) {
    const die = this.diceFactory.createDie(type);
    const diceId = `dice-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Convert canvas coordinates to world coordinates
    die.position.set(x - window.innerWidth / 2, -y + window.innerHeight / 2, 0);
    die.userData.diceId = diceId;
    die.userData.type = type;

    this.scene.add(die);
    this.dice.set(diceId, die);

    return diceId;
  }

  /**
   * Remove a die from the board
   */
  removeDice(diceId) {
    const die = this.dice.get(diceId);
    if (die) {
      this.scene.remove(die);
      this.dice.delete(diceId);
      if (this.selectedDice === die) {
        this.selectedDice = null;
      }
    }
  }

  /**
   * Get die at screen coordinates
   */
  getDiceAtPoint(screenX, screenY) {
    this.mouse.x = (screenX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(screenY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);

    const diceArray = Array.from(this.dice.values());
    const intersects = this.raycaster.intersectObjects(diceArray, true);

    if (intersects.length > 0) {
      let obj = intersects[0].object;
      while (obj && !this.dice.has(obj.userData.diceId || '')) {
        obj = obj.parent;
      }
      return obj;
    }
    return null;
  }

  /**
   * Rotate die around X axis
   */
  rotateDiceX(diceId, angle) {
    const die = this.dice.get(diceId);
    if (die) {
      die.rotateOnWorldAxis(new THREE.Vector3(1, 0, 0), angle);
    }
  }

  /**
   * Rotate die around Y axis
   */
  rotateDiceY(diceId, angle) {
    const die = this.dice.get(diceId);
    if (die) {
      die.rotateOnWorldAxis(new THREE.Vector3(0, 1, 0), angle);
    }
  }

  /**
   * Rotate die around Z axis
   */
  rotateDiceZ(diceId, angle) {
    const die = this.dice.get(diceId);
    if (die) {
      die.rotateOnWorldAxis(new THREE.Vector3(0, 0, 1), angle);
    }
  }

  /**
   * Move die to new position
   */
  moveDice(diceId, x, y) {
    const die = this.dice.get(diceId);
    if (die) {
      die.position.set(x - window.innerWidth / 2, -y + window.innerHeight / 2, die.position.z);
    }
  }

  /**
   * Mouse move event handler
   */
  onMouseMove(event) {
    const hoveredDice = this.getDiceAtPoint(event.clientX, event.clientY);

    if (hoveredDice !== this.hoveredDice) {
      if (this.hoveredDice) {
        this.hoveredDice.children.forEach((child) => {
          if (child.isMesh) {
            child.material.emissive.setHex(0x000000);
          }
        });
      }
      this.hoveredDice = hoveredDice;
      if (this.hoveredDice) {
        this.hoveredDice.children.forEach((child) => {
          if (child.isMesh) {
            child.material.emissive.setHex(0x444444);
          }
        });
      }
    }

    // Drag selected dice
    if (this.selectedDice && event.buttons === 1) {
      const worldPos = this.screenToWorld(event.clientX, event.clientY);
      this.selectedDice.position.x = worldPos.x;
      this.selectedDice.position.y = worldPos.y;
    }
  }

  /**
   * Mouse click event handler
   */
  onMouseClick(event) {
    const dice = this.getDiceAtPoint(event.clientX, event.clientY);

    if (this.selectedDice) {
      this.selectedDice.children.forEach((child) => {
        if (child.isMesh) {
          child.material.emissive.setHex(0x000000);
        }
      });
    }

    if (dice) {
      this.selectedDice = dice;
      dice.children.forEach((child) => {
        if (child.isMesh) {
          child.material.emissive.setHex(0x666666);
        }
      });
    } else {
      this.selectedDice = null;
    }
  }

  /**
   * Right click event handler - show context menu
   */
  onRightClick(event) {
    event.preventDefault();
    const dice = this.getDiceAtPoint(event.clientX, event.clientY);

    if (!dice) return;

    const diceId = dice.userData.diceId;

    // Create context menu
    const menuHtml = `
      <div class="dice-context-menu">
        <button class="dice-menu-item" data-action="rotate-x">Обернути X</button>
        <button class="dice-menu-item" data-action="rotate-y">Обернути Y</button>
        <button class="dice-menu-item" data-action="rotate-z">Обернути Z</button>
        <button class="dice-menu-item" data-action="rotate-cw">⟳ 90°</button>
        <button class="dice-menu-item" data-action="rotate-ccw">⟲ -90°</button>
        <hr>
        <button class="dice-menu-item dice-delete" data-action="delete">Видалити</button>
      </div>
    `;

    const existingMenu = document.querySelector('.dice-context-menu');
    if (existingMenu) {
      existingMenu.remove();
    }

    const menu = document.createElement('div');
    menu.innerHTML = menuHtml;
    menu.style.cssText = `
      position: absolute;
      left: ${event.clientX}px;
      top: ${event.clientY}px;
      z-index: 10000;
    `;
    document.body.appendChild(menu);

    // Handle menu clicks
    menu.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        switch (action) {
          case 'rotate-x':
            this.rotateDiceX(diceId, Math.PI / 2);
            break;
          case 'rotate-y':
            this.rotateDiceY(diceId, Math.PI / 2);
            break;
          case 'rotate-z':
            this.rotateDiceZ(diceId, Math.PI / 2);
            break;
          case 'rotate-cw':
            this.rotateDiceZ(diceId, Math.PI / 2);
            break;
          case 'rotate-ccw':
            this.rotateDiceZ(-Math.PI / 2);
            break;
          case 'delete':
            this.removeDice(diceId);
            document.body.removeEventListener('click', closeMenu);
            break;
        }
        menu.remove();
      });
    });

    // Close menu on outside click
    const closeMenu = () => {
      menu.remove();
      document.body.removeEventListener('click', closeMenu);
    };
    setTimeout(() => {
      document.body.addEventListener('click', closeMenu);
    }, 0);
  }

  /**
   * Convert screen coordinates to world coordinates
   */
  screenToWorld(screenX, screenY) {
    const vector = new THREE.Vector3();
    vector.set(
      (screenX / window.innerWidth) * 2 - 1,
      -(screenY / window.innerHeight) * 2 + 1,
      0.5
    );
    vector.unproject(this.camera);
    return vector;
  }

  /**
   * Handle window resize
   */
  onWindowResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.camera.left = -width / 2;
    this.camera.right = width / 2;
    this.camera.top = height / 2;
    this.camera.bottom = -height / 2;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
    this.containerElement.style.width = width + 'px';
    this.containerElement.style.height = height + 'px';
  }

  /**
   * Animation loop
   */
  animate = () => {
    requestAnimationFrame(this.animate);
    this.renderer.render(this.scene, this.camera);
  };

  /**
   * Get all dice
   */
  getAllDice() {
    return Array.from(this.dice.entries()).map(([id, die]) => ({
      id,
      type: die.userData.type,
      position: die.position,
      rotation: die.rotation,
    }));
  }

  /**
   * Clear all dice
   */
  clearAllDice() {
    this.dice.forEach((die) => {
      this.scene.remove(die);
    });
    this.dice.clear();
    this.selectedDice = null;
    this.hoveredDice = null;
  }
}
