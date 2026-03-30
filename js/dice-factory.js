/**
 * DiceFactory - Creates 3D dice geometries and materials
 */
class DiceFactory {
  constructor() {
    this.materials = {};
    this.geometries = {};
    this.initializeMaterials();
  }

  /**
   * Initialize standard dice materials
   */
  initializeMaterials() {
    // White plastic material
    this.materials.white = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.4,
      emissive: 0x000000,
    });

    // Black outline material
    this.materials.black = new THREE.LineBasicMaterial({
      color: 0x000000,
      linewidth: 2,
    });
  }

  /**
   * Create a die with specified type
   * @param {string} type - d4, d6, d8, d12, d20, d100
   * @returns {THREE.Group}
   */
  createDie(type) {
    const group = new THREE.Group();
    group.userData.diceType = type;

    switch (type) {
      case 'd4':
        this.createD4(group);
        break;
      case 'd6':
        this.createD6(group);
        break;
      case 'd8':
        this.createD8(group);
        break;
      case 'd12':
        this.createD12(group);
        break;
      case 'd20':
        this.createD20(group);
        break;
      case 'd100':
        this.createD100(group);
        break;
      default:
        this.createD6(group);
    }

    return group;
  }

  /**
   * Create D4 (Tetrahedron)
   */
  createD4(group) {
    const geometry = new THREE.TetrahedronGeometry(1, 0);
    const mesh = new THREE.Mesh(geometry, this.materials.white);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.addNumbersToFaces(mesh, 4);
    group.add(mesh);
  }

  /**
   * Create D6 (Cube)
   */
  createD6(group) {
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const mesh = new THREE.Mesh(geometry, this.materials.white);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.addNumbersToFaces(mesh, 6);
    group.add(mesh);
  }

  /**
   * Create D8 (Octahedron)
   */
  createD8(group) {
    const geometry = new THREE.OctahedronGeometry(1.4, 0);
    const mesh = new THREE.Mesh(geometry, this.materials.white);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.addNumbersToFaces(mesh, 8);
    group.add(mesh);
  }

  /**
   * Create D12 (Dodecahedron)
   */
  createD12(group) {
    const geometry = new THREE.DodecahedronGeometry(1, 0);
    const mesh = new THREE.Mesh(geometry, this.materials.white);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.addNumbersToFaces(mesh, 12);
    group.add(mesh);
  }

  /**
   * Create D20 (Icosahedron)
   */
  createD20(group) {
    const geometry = new THREE.IcosahedronGeometry(1, 0);
    const mesh = new THREE.Mesh(geometry, this.materials.white);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.addNumbersToFaces(mesh, 20);
    group.add(mesh);
  }

  /**
   * Create D100 (Percentile die - d10 with 0, 10, 20, ... 90)
   */
  createD100(group) {
    const geometry = new THREE.IcosahedronGeometry(1, 0);
    const mesh = new THREE.Mesh(geometry, this.materials.white);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.addNumbersToFaces(mesh, 10, true); // true = percentile
    group.add(mesh);
  }

  /**
   * Add numbers to die faces using canvas texture
   */
  addNumbersToFaces(mesh, faceCount, isPercentile = false) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Create texture atlas
    const textureLoader = new THREE.CanvasTexture(canvas);
    textureLoader.magFilter = THREE.NearestFilter;
    textureLoader.minFilter = THREE.NearestFilter;

    // Apply texture to mesh
    const material = new THREE.MeshStandardMaterial({
      map: textureLoader,
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.4,
    });

    mesh.material = material;

    // Draw numbers on canvas for each face
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 60px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < faceCount; i++) {
      const x = (i % 4) * 64 + 32;
      const y = Math.floor(i / 4) * 64 + 32;
      const number = isPercentile ? (i * 10).toString() : (i + 1).toString();
      ctx.clearRect(x - 32, y - 32, 64, 64);
      ctx.fillText(number, x, y);
    }

    textureLoader.needsUpdate = true;
  }

  /**
   * Clone a die
   */
  cloneDie(originalDie) {
    const clonedGroup = originalDie.clone();
    clonedGroup.userData = { ...originalDie.userData };
    return clonedGroup;
  }
}
