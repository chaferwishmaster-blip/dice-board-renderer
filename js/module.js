/**
 * Dice Board Renderer Module for Foundry VTT
 */

let diceManager = null;

/**
 * Initialize the module
 */
Hooks.once('init', () => {
  console.log('Dice Board Renderer | Initializing module');

  // Register settings
  game.settings.register('dice-board-renderer', 'diceScale', {
    name: 'Масштаб кісток',
    hint: 'Розмір кісток на полі',
    scope: 'world',
    config: true,
    type: Number,
    default: 1.0,
    range: { min: 0.5, max: 3, step: 0.1 },
  });
});

/**
 * Setup when canvas is ready
 */
Hooks.once('canvasInit', () => {
  console.log('Dice Board Renderer | Canvas initialized, setting up DiceManager');

  diceManager = new DiceManager();
  diceManager.initialize();

  // Add UI button to create dice
  addDiceUIButton();

  // Listen for socket events
  game.socket.on('module.dice-board-renderer', (data) => {
    handleSocketMessage(data);
  });
});

/**
 * Add UI button to the controls
 */
function addDiceUIButton() {
  // Create a container for dice controls if it doesn't exist
  let controlsContainer = document.querySelector('#dice-board-controls');

  if (!controlsContainer) {
    controlsContainer = document.createElement('div');
    controlsContainer.id = 'dice-board-controls';
    controlsContainer.className = 'dice-controls-container';
    document.body.appendChild(controlsContainer);
  }

  const buttonHtml = `
    <div class="dice-board-toolbar">
      <button id="dice-create-btn" class="dice-btn dice-btn-primary" title="Додати кістку">
        🎲 Додати кістку
      </button>
      <button id="dice-clear-btn" class="dice-btn dice-btn-danger" title="Видалити всі кістки">
        🗑️ Очистити
      </button>
    </div>
  `;

  controlsContainer.innerHTML = buttonHtml;

  // Create dice button
  document.getElementById('dice-create-btn').addEventListener('click', () => {
    showDiceTypeDialog();
  });

  // Clear all button
  document.getElementById('dice-clear-btn').addEventListener('click', () => {
    if (confirm('Видалити всі кістки з поля?')) {
      diceManager.clearAllDice();
      game.socket.emit('module.dice-board-renderer', {
        action: 'clearAll',
        userId: game.user.id,
      });
    }
  });
}

/**
 * Show dialog to select dice type
 */
function showDiceTypeDialog() {
  const diceTypes = [
    { value: 'd4', label: 'D4 (4-гранна)' },
    { value: 'd6', label: 'D6 (6-гранна) - Куб' },
    { value: 'd8', label: 'D8 (8-гранна)' },
    { value: 'd12', label: 'D12 (12-гранна)' },
    { value: 'd20', label: 'D20 (20-гранна)' },
    { value: 'd100', label: 'D100 (Процентна)' },
  ];

  const dialogHtml = `
    <div class="dialog-content">
      <h2>Вибрати тип кістки</h2>
      <div class="dice-type-grid">
        ${diceTypes.map((dt) => `<button class="dice-type-btn" data-type="${dt.value}">${dt.label}</button>`).join('')}
      </div>
    </div>
  `;

  const dialog = new Dialog(
    {
      title: 'Додати кістку',
      content: dialogHtml,
      buttons: {},
      render: (html) => {
        html.find('.dice-type-btn').on('click', function () {
          const diceType = $(this).data('type');
          dialog.close();

          // Create dice at center of canvas
          const x = window.innerWidth / 2;
          const y = window.innerHeight / 2;

          const diceId = diceManager.addDice(diceType, x, y);

          // Broadcast to other players
          game.socket.emit('module.dice-board-renderer', {
            action: 'addDice',
            diceId,
            diceType,
            position: { x, y },
            userId: game.user.id,
          });
        });
      },
    },
    {
      width: 400,
      classes: 'dice-dialog'
    }
  );

  dialog.render(true);
}

/**
 * Handle socket messages from other players
 */
function handleSocketMessage(data) {
  if (!diceManager) return;

  switch (data.action) {
    case 'addDice':
      if (data.userId !== game.user.id) {
        diceManager.addDice(data.diceType, data.position.x, data.position.y);
      }
      break;

    case 'clearAll':
      if (data.userId !== game.user.id) {
        diceManager.clearAllDice();
      }
      break;

    case 'rotateDice':
      if (data.userId !== game.user.id) {
        switch (data.axis) {
          case 'x':
            diceManager.rotateDiceX(data.diceId, data.angle);
            break;
          case 'y':
            diceManager.rotateDiceY(data.diceId, data.angle);
            break;
          case 'z':
            diceManager.rotateDiceZ(data.diceId, data.angle);
            break;
        }
      }
      break;

    case 'moveDice':
      if (data.userId !== game.user.id) {
        diceManager.moveDice(data.diceId, data.x, data.y);
      }
      break;

    case 'deleteDice':
      if (data.userId !== game.user.id) {
        diceManager.removeDice(data.diceId);
      }
      break;
  }
}

/**
 * Register global commands
 */
Hooks.once('ready', () => {
  game.commands.register('dice-board-renderer', 'create', {
    name: 'Створити кістку',
    description: 'Додати кістку на ігрове поле',
    callback: (arg) => {
      const type = arg || 'd20';
      const x = window.innerWidth / 2;
      const y = window.innerHeight / 2;
      diceManager.addDice(type, x, y);
    },
  });

  game.commands.register('dice-board-renderer', 'clear', {
    name: 'Очистити кістки',
    description: 'Видалити всі кістки з поля',
    callback: () => {
      diceManager.clearAllDice();
    },
  });
});

console.log('Dice Board Renderer Module | Loaded successfully');
