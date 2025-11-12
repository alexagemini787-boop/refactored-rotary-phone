// Game configuration
const GRID_COLS = 6;
const GRID_ROWS = 5;
const MIN_SYMBOLS_FOR_WIN = 8; // Sweet Bonanza: minimum 8 symbols needed (NOT 4!)
const SCATTER_SYMBOL = 'candy.png'; // Lollipop is SCATTER
const MULTIPLIER_SYMBOL = 'bomb.png'; // Bomb is MULTIPLIER (only in freespins)
const SYMBOL_FILES = ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png', '7.png', '8.png', '9.png', 'candy.png'];
const MULTIPLIER_VALUES = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 50, 100]; // Possible multiplier values
const TARGET_RTP = 0.9648; // Target RTP: 96.48%

// Bet configuration
const MIN_BET = 2; // Minimum bet amount
const MAX_BET = 10000; // Maximum bet amount
const BET_STEP = 1; // Bet increment/decrement step (1 TL increments)

// Base paytable multipliers (will be adjusted dynamically)
// Based on actual Sweet Bonanza paytable for 10₺ bet
// CORRECTED SYMBOL MAPPING based on actual PNG files:
// 1.png = Purple Plum (magenta berry)
// 2.png = Purple Square Candy
// 3.png = Red Apple
// 4.png = Green Pentagon Candy (green geometric shape)
// 5.png = Red Heart Candy (highest value)
// 6.png = Blue Oval Candy
// 7.png = Blue Grapes (blueberry)
// 8.png = Yellow Banana
// 9.png = Green Watermelon (green ball/slice)
// Paytable values from official game image for 100₺ bet
// Multipliers: payout amount / bet amount (e.g., 5,000₺ / 100₺ = 50.0x)
const BASE_PAYTABLE = {
    // Red Heart Candy (5.png) - Highest value
    // Balanced for target RTP of 96.48%
    '5.png': { 
        8: 10.3,   // 8-9 symbols: Slight increase from original 10.0x
        9: 10.3,
        10: 25.2,  // 10-11 symbols: Slight increase from original 25.0x
        11: 25.2,
        12: 50.4   // 12+ symbols: Slight increase from original 50.0x
    },
    // Purple Square Candy (2.png) - Second highest
    '2.png': { 
        8: 2.55,   // 8-9 symbols: Slight increase from original 2.5x
        9: 2.55,
        10: 10.2,  // 10-11 symbols: Slight increase from original 10.0x
        11: 10.2,
        12: 25.2   // 12+ symbols: Slight increase from original 25.0x
    },
    // Green Pentagon Candy (4.png) - Third
    '4.png': { 
        8: 2.05,   // 8-9 symbols: Slight increase from original 2.0x
        9: 2.05,
        10: 5.1,   // 10-11 symbols: Slight increase from original 5.0x
        11: 5.1,
        12: 15.3   // 12+ symbols: Slight increase from original 15.0x
    },
    // Blue Rectangle/Oval Candy (6.png)
    '6.png': { 
        8: 1.53,   // 8-9 symbols: Slight increase from original 1.5x
        9: 1.53,
        10: 2.04,  // 10-11 symbols: Slight increase from original 2.0x
        11: 2.04,
        12: 12.24  // 12+ symbols: Slight increase from original 12.0x
    },
    // Red Apple (3.png)
    '3.png': { 
        8: 1.02,   // 8-9 symbols: Slight increase from original 1.0x
        9: 1.02,
        10: 1.53,  // 10-11 symbols: Slight increase from original 1.5x
        11: 1.53,
        12: 10.2   // 12+ symbols: Slight increase from original 10.0x
    },
    // Purple Plum (1.png)
    '1.png': { 
        8: 0.82,   // 8-9 symbols: Slight increase from original 0.8x
        9: 0.82,
        10: 1.23,  // 10-11 symbols: Slight increase from original 1.2x
        11: 1.23,
        12: 8.16   // 12+ symbols: Slight increase from original 8.0x
    },
    // Green Watermelon (9.png)
    '9.png': { 
        8: 0.51,   // 8-9 symbols: Slight increase from original 0.5x
        9: 0.51,
        10: 1.02,  // 10-11 symbols: Slight increase from original 1.0x
        11: 1.02,
        12: 5.1    // 12+ symbols: Slight increase from original 5.0x
    },
    // Blue Grapes (7.png)
    '7.png': { 
        8: 0.41,   // 8-9 symbols: Slight increase from original 0.4x
        9: 0.41,
        10: 0.92,  // 10-11 symbols: Slight increase from original 0.9x
        11: 0.92,
        12: 4.08   // 12+ symbols: Slight increase from original 4.0x
    },
    // Yellow Banana (8.png) - Lowest value
    '8.png': { 
        8: 0.255,  // 8-9 symbols: Slight increase from original 0.25x
        9: 0.255,
        10: 0.765, // 10-11 symbols: Slight increase from original 0.75x
        11: 0.765,
        12: 2.04   // 12+ symbols: Slight increase from original 2.0x
    },
    // SCATTER Lollipop (candy.png) - Balanced scatter payouts
    'candy.png': { 
        4: 3.3,    // 4 scatter: Slight increase from original 3.0x
        5: 5.8,    // 5 scatter: Slight increase from original 5.0x
        6: 102.0   // 6 scatter: Slight increase from original 100.0x
    }
};

// Base symbol weights (will be adjusted dynamically)
// Slightly increased weights to boost RTP to target 96.48%
const BASE_SYMBOL_WEIGHTS = {
    '5.png': 16.5,     // Red Heart - Highest value (slight increase)
    '2.png': 18.5,     // Purple Square - High value (slight increase)
    '4.png': 20.5,     // Green Pentagon - Medium-high value (slight increase)
    '6.png': 22.5,     // Blue Oval - Medium value (slight increase)
    '3.png': 24.5,     // Red Apple - Medium value (slight increase)
    '1.png': 20.5,     // Purple Plum - Medium-low value (slight increase)
    '9.png': 11.5,     // Green Watermelon - Low value (slight decrease)
    '7.png': 9.5,      // Blue Grapes - Low value (slight decrease)
    '8.png': 7.5,      // Yellow Banana - Lowest value (slight decrease)
    'candy.png': 0.52  // Scatter, very rare (slight increase)
};

// Dynamic paytable and weights (initialized from base)
let PAYTABLE = JSON.parse(JSON.stringify(BASE_PAYTABLE));
let SYMBOL_WEIGHTS = { ...BASE_SYMBOL_WEIGHTS };
let TOTAL_WEIGHT = Object.values(SYMBOL_WEIGHTS).reduce((sum, weight) => sum + weight, 0);

// RTP tracking
let rtpTracker = {
    totalWagered: 0,
    totalWon: 0,
    spinCount: 0,
    currentRTP: 0,
    adjustmentFactor: 1.0, // Multiplier to adjust payouts
    lastAdjustment: 0
};

// RTP adjustment interval (adjust every N spins)
const RTP_ADJUSTMENT_INTERVAL = 1000;

// Game state
let gameState = {
    balance: 1000, // Start with high balance like in the image
    bet: 2, // Start with 2₺ bet (minimum bet)
    totalWin: 0,
    lastWin: 0,
    isSpinning: false,
    grid: [],
    symbols: [],
    freeSpins: 0,
    isFreeSpinMode: false,
    freeSpinMultiplier: 1,
    freeSpinCount: 0,
    isAutoSpinning: false,
    autoSpinTimeout: null,
    multiplierValues: {}, // Store multiplier values for each cell: "row-col" -> multiplier value
    freespinSessionWin: 0 // Track total win during freespin session
};

// Initialize game
function initGame() {
    createGrid();
    loadSymbols();
    setupEventListeners();
    fillGrid();
    updateUI();
}

// Create the grid
function createGrid() {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';
    
    for (let row = 0; row < GRID_ROWS; row++) {
        for (let col = 0; col < GRID_COLS; col++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            gameBoard.appendChild(cell);
        }
    }
}

// Load symbol images
function loadSymbols() {
    gameState.symbols = SYMBOL_FILES;
}

// Fill grid with random symbols
function fillGrid(shouldRender = true) {
    // Clear multiplier values when filling new grid (unless in tumble, multipliers persist)
    if (!gameState.isFreeSpinMode && gameState.freeSpins === 0) {
        gameState.multiplierValues = {};
    }
    
    gameState.grid = [];
    for (let row = 0; row < GRID_ROWS; row++) {
        gameState.grid[row] = [];
        for (let col = 0; col < GRID_COLS; col++) {
            const symbol = getRandomSymbol();
            gameState.grid[row][col] = symbol;
            
            // Assign random multiplier value to multiplier symbols
            if (symbol === MULTIPLIER_SYMBOL) {
                const multiplierKey = `${row}-${col}`;
                // Only assign if not already assigned (during tumble, keep existing value)
                if (!gameState.multiplierValues[multiplierKey]) {
                    const randomMultiplier = MULTIPLIER_VALUES[Math.floor(Math.random() * MULTIPLIER_VALUES.length)];
                    gameState.multiplierValues[multiplierKey] = randomMultiplier;
                }
            }
        }
    }
    if (shouldRender) {
        renderGrid();
    }
}

// Get random symbol with weighted distribution for RTP control
function getRandomSymbol() {
    // In freespin mode, multiplier symbol can appear (rare)
    if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
        // Multiplier can appear in freespins (very low probability - 3%)
        if (Math.random() < 0.015) { // 3% chance for multiplier in freespins
            return MULTIPLIER_SYMBOL;
        }
    }
    
    // Recalculate total weight in case it changed
    TOTAL_WEIGHT = Object.values(SYMBOL_WEIGHTS).reduce((sum, weight) => sum + weight, 0);
    
    const random = Math.random() * TOTAL_WEIGHT;
    let cumulative = 0;
    
    for (const symbol of SYMBOL_FILES) {
        cumulative += SYMBOL_WEIGHTS[symbol];
        if (random <= cumulative) {
            return symbol;
        }
    }
    
    // Fallback to lowest value symbol
    return '9.png';
}

// Adjust RTP dynamically based on current performance
function adjustRTP() {
    if (rtpTracker.spinCount < 50) {
        return; // Need minimum spins for accurate RTP (reduced from 100 for faster adjustment)
    }
    
    rtpTracker.currentRTP = (rtpTracker.totalWon / rtpTracker.totalWagered) * 100;
    const rtpDiff = rtpTracker.currentRTP - (TARGET_RTP * 100);
    const adjustmentThreshold = 1.0; // Adjust if RTP is off by more than 1% (more sensitive)
    
    // Adjust more frequently for faster convergence
    const adjustmentInterval = Math.min(RTP_ADJUSTMENT_INTERVAL, 200); // Adjust every 200 spins max (more frequent)
    
    // Only adjust if significant difference and enough time passed since last adjustment
    if (Math.abs(rtpDiff) > adjustmentThreshold && rtpTracker.spinCount - rtpTracker.lastAdjustment > adjustmentInterval) {
        console.log(`RTP Adjustment: Current ${rtpTracker.currentRTP.toFixed(2)}%, Target ${TARGET_RTP * 100}%, Diff: ${rtpDiff.toFixed(2)}%`);
        console.log(`Current weights - 8.png (Banana): ${SYMBOL_WEIGHTS['8.png'].toFixed(2)}, 5.png (Heart): ${SYMBOL_WEIGHTS['5.png'].toFixed(2)}`);
        
        if (rtpDiff > 0) {
            // RTP too high - reduce payouts or increase low-value symbol frequency
            adjustForHighRTP(Math.abs(rtpDiff));
        } else {
            // RTP too low - increase payouts or decrease low-value symbol frequency
            adjustForLowRTP(Math.abs(rtpDiff));
        }
        
        rtpTracker.lastAdjustment = rtpTracker.spinCount;
        console.log(`New weights - 8.png (Banana): ${SYMBOL_WEIGHTS['8.png'].toFixed(2)}, 5.png (Heart): ${SYMBOL_WEIGHTS['5.png'].toFixed(2)}`);
    }
}

// Adjust when RTP is too high
function adjustForHighRTP(diff) {
    // More aggressive adjustment based on how far off we are
    const adjustmentAmount = Math.min(diff / 50, 0.5); // More aggressive, up to 50% reduction
    const reductionFactor = 1 - (adjustmentAmount * 0.3); // Reduce payouts
    
    // Reduce paytable values more aggressively
    Object.keys(PAYTABLE).forEach(symbol => {
        Object.keys(PAYTABLE[symbol]).forEach(tier => {
            PAYTABLE[symbol][tier] = Math.max(PAYTABLE[symbol][tier] * reductionFactor, 0.001);
        });
    });
    
    // Increase low-value symbol weights more aggressively
    SYMBOL_WEIGHTS['8.png'] = Math.min(SYMBOL_WEIGHTS['8.png'] * 1.2, 80); // Banana
    SYMBOL_WEIGHTS['7.png'] = Math.min(SYMBOL_WEIGHTS['7.png'] * 1.15, 25); // Grapes
    SYMBOL_WEIGHTS['9.png'] = Math.min(SYMBOL_WEIGHTS['9.png'] * 1.1, 25); // Watermelon
    
    // Decrease high-value symbol weights more aggressively
    SYMBOL_WEIGHTS['5.png'] = Math.max(SYMBOL_WEIGHTS['5.png'] * 0.85, 0.2); // Heart
    SYMBOL_WEIGHTS['2.png'] = Math.max(SYMBOL_WEIGHTS['2.png'] * 0.88, 0.3); // Square
    SYMBOL_WEIGHTS['candy.png'] = Math.max(SYMBOL_WEIGHTS['candy.png'] * 0.85, 0.05);
    
    // Update total weight
    TOTAL_WEIGHT = Object.values(SYMBOL_WEIGHTS).reduce((sum, weight) => sum + weight, 0);
    
    console.log(`Adjusted for HIGH RTP: Reduced payouts by ${(adjustmentAmount * 30).toFixed(1)}%, Adjusted weights`);
}

// Adjust when RTP is too low
function adjustForLowRTP(diff) {
    // VERY aggressive adjustment for low RTP
    const adjustmentAmount = Math.min(Math.abs(diff) / 15, 1.0); // Even more aggressive
    const increaseFactor = 1 + (adjustmentAmount * 0.8); // Increase payouts significantly more
    
    // Increase paytable values more aggressively
    Object.keys(PAYTABLE).forEach(symbol => {
        Object.keys(PAYTABLE[symbol]).forEach(tier => {
            // Don't multiply scatter 6 payout too much (already very high)
            if (symbol === 'candy.png' && tier === 6) {
                PAYTABLE[symbol][tier] = PAYTABLE[symbol][tier] * (1 + (adjustmentAmount * 0.3));
            } else {
                PAYTABLE[symbol][tier] = PAYTABLE[symbol][tier] * increaseFactor;
            }
        });
    });
    
    // INCREASE mid-value symbol weights aggressively to create more 8+ clusters
    // These symbols have good payouts and high frequency = perfect for RTP
    SYMBOL_WEIGHTS['4.png'] = Math.min(SYMBOL_WEIGHTS['4.png'] * 1.2, 40); // Green Pentagon
    SYMBOL_WEIGHTS['6.png'] = Math.min(SYMBOL_WEIGHTS['6.png'] * 1.2, 40); // Blue Oval
    SYMBOL_WEIGHTS['3.png'] = Math.min(SYMBOL_WEIGHTS['3.png'] * 1.2, 40); // Red Apple
    SYMBOL_WEIGHTS['1.png'] = Math.min(SYMBOL_WEIGHTS['1.png'] * 1.15, 35); // Purple Plum
    SYMBOL_WEIGHTS['2.png'] = Math.min(SYMBOL_WEIGHTS['2.png'] * 1.12, 35); // Purple Square
    SYMBOL_WEIGHTS['5.png'] = Math.min(SYMBOL_WEIGHTS['5.png'] * 1.12, 30); // Red Heart
    
    // Decrease low-value symbol weights more to allow more mid-value clusters
    SYMBOL_WEIGHTS['8.png'] = Math.max(SYMBOL_WEIGHTS['8.png'] * 0.85, 3); // Banana
    SYMBOL_WEIGHTS['7.png'] = Math.max(SYMBOL_WEIGHTS['7.png'] * 0.88, 6); // Grapes
    SYMBOL_WEIGHTS['9.png'] = Math.max(SYMBOL_WEIGHTS['9.png'] * 0.88, 6); // Watermelon
    
    // Update total weight
    TOTAL_WEIGHT = Object.values(SYMBOL_WEIGHTS).reduce((sum, weight) => sum + weight, 0);
    
    console.log(`Adjusted for LOW RTP: Increased payouts by ${(adjustmentAmount * 80).toFixed(1)}%, Increased mid-value symbol weights`);
}

// Render grid
function renderGrid() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
        const row = Math.floor(index / GRID_COLS);
        const col = index % GRID_COLS;
        const symbol = gameState.grid[row][col];
        
        cell.innerHTML = '';
        if (symbol) {
            const img = document.createElement('img');
            img.src = symbol;
            img.alt = `Symbol ${symbol}`;
            cell.appendChild(img);
            
            // Show multiplier value if it's a multiplier symbol
            if (symbol === MULTIPLIER_SYMBOL) {
                const multiplierKey = `${row}-${col}`;
                const multiplierValue = gameState.multiplierValues[multiplierKey];
                if (multiplierValue) {
                    const multiplierText = document.createElement('div');
                    multiplierText.className = 'multiplier-value';
                    multiplierText.textContent = `${multiplierValue}x`;
                    cell.appendChild(multiplierText);
                }
            }
        }
    });
}

// Count symbols on the grid (Sweet Bonanza: symbols pay anywhere, no need for clusters)
function countSymbols() {
    const symbolCounts = {};
    
    for (let row = 0; row < GRID_ROWS; row++) {
        for (let col = 0; col < GRID_COLS; col++) {
            const symbol = gameState.grid[row][col];
            if (symbol) {
                symbolCounts[symbol] = (symbolCounts[symbol] || 0) + 1;
            }
        }
    }
    
    return symbolCounts;
}

// Find winning symbols (Sweet Bonanza: any symbol with 4+ count wins)
function findWinningSymbols() {
    const symbolCounts = countSymbols();
    const winningSymbols = {};
    
    Object.keys(symbolCounts).forEach(symbol => {
        const count = symbolCounts[symbol];
        if (count >= MIN_SYMBOLS_FOR_WIN) {
            // Check if symbol has payout for this count
            const paytable = PAYTABLE[symbol];
            if (paytable) {
                // Find the appropriate payout tier
                // Regular symbols: 8-9, 10-11, 12+
                // Scatter: 4, 5, 6
                let payoutTier = null;
                if (symbol === SCATTER_SYMBOL) {
                    // Scatter has different tiers: 4, 5, 6
                    if (count >= 6) {
                        payoutTier = 6;
                    } else if (count === 5) {
                        payoutTier = 5;
                    } else if (count === 4) {
                        payoutTier = 4;
                    }
                } else {
                    // Regular symbols: minimum 8 required
                    if (count >= 12) {
                        payoutTier = 12;
                    } else if (count >= 10) {
                        payoutTier = count === 10 ? 10 : 11;
                    } else if (count >= 8) {
                        payoutTier = count === 8 ? 8 : 9;
                    }
                }
                
                if (payoutTier && paytable[payoutTier] !== undefined) {
                    winningSymbols[symbol] = {
                        count: count,
                        payoutTier: payoutTier,
                        multiplier: paytable[payoutTier]
                    };
                }
            }
        }
    });
    
    return winningSymbols;
}

// Remove winning symbols from grid with animations
async function removeWinningSymbols(winningSymbols) {
    const cellsToRemove = new Set();
    
    // First, highlight winning symbols
    Object.keys(winningSymbols).forEach(symbol => {
        for (let row = 0; row < GRID_ROWS; row++) {
            for (let col = 0; col < GRID_COLS; col++) {
                // Don't remove multiplier symbols - they stay until end of tumble
                if (gameState.grid[row][col] === symbol && gameState.grid[row][col] !== MULTIPLIER_SYMBOL) {
                    cellsToRemove.add(`${row},${col}`);
                    const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
                    if (cell) {
                        // Highlight winning symbols
                        cell.classList.add('winning');
                        // Create sparkle particles
                        createSparkles(cell);
                    }
                }
            }
        }
    });
    
    // Wait for highlight animation - smooth transition
    await sleep(400); // Optimized: Faster transition
    
    // Smoothly transition to explode - remove winning class with delay
    cellsToRemove.forEach((pos, index) => {
        setTimeout(() => {
            const [row, col] = pos.split(',').map(Number);
            const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            if (cell) {
                cell.classList.remove('winning');
                // Small delay before explode for smooth transition
                requestAnimationFrame(() => {
                    cell.classList.add('exploding');
                });
            }
        }, index * 12); // Optimized: Faster stagger explode start
    });
    
    // Wait for explode animation to complete
    await sleep(400); // Optimized: Wait for animation + small buffer
    
    // Smoothly transition to remove
    cellsToRemove.forEach((pos, index) => {
        setTimeout(() => {
            const [row, col] = pos.split(',').map(Number);
            const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            if (cell) {
                cell.classList.remove('exploding');
                requestAnimationFrame(() => {
                    cell.classList.add('removing');
                });
            }
        }, index * 10); // Optimized: Faster stagger remove start
    });
    
    // Wait for remove animation to complete
    await sleep(300); // Optimized: Wait for animation + small buffer
    
    // Clean up: Remove all animation classes and reset styles before cascade
    cellsToRemove.forEach(pos => {
        const [row, col] = pos.split(',').map(Number);
        const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
        if (cell) {
            // Remove all animation classes
            cell.classList.remove('winning', 'exploding', 'removing');
            // Clear inline styles
            cell.style.transform = '';
            cell.style.opacity = '';
            // Clear img styles and remove if exists (will be re-rendered in cascade)
            const img = cell.querySelector('img');
            if (img) {
                img.style.opacity = '';
                img.style.transform = '';
                img.style.filter = '';
            }
        }
    });
    
    return cellsToRemove;
}

// Create sparkle particles around a cell
function createSparkles(cell) {
    const gameBoardContainer = document.querySelector('.game-board-container');
    if (!gameBoardContainer) return;
    
    const containerRect = gameBoardContainer.getBoundingClientRect();
    const cellRect = cell.getBoundingClientRect();
    
    // Calculate position relative to game board container
    const relativeLeft = cellRect.left - containerRect.left + cellRect.width / 2;
    const relativeTop = cellRect.top - containerRect.top + cellRect.height / 2;
    
    // Limit sparkles to container bounds
    if (relativeLeft < 0 || relativeLeft > containerRect.width || 
        relativeTop < 0 || relativeTop > containerRect.height) {
        return;
    }
    
    const particleCount = 6;
    
    for (let i = 0; i < particleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 20 + Math.random() * 15;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        sparkle.style.left = relativeLeft + 'px';
        sparkle.style.top = relativeTop + 'px';
        sparkle.style.setProperty('--tx', tx + 'px');
        sparkle.style.setProperty('--ty', ty + 'px');
        
        gameBoardContainer.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 800); // Match CSS animation duration (--animation-slow = 0.8s)
    }
}

// Cascade symbols down (Tumble feature)
async function cascadeSymbols(cellsToRemove) {
    // Store old positions of symbols before they move down
    // This allows us to animate them from their old positions to new positions
    const symbolMoves = new Map(); // "row-col" -> { oldRow, newRow, col, symbol }
    
    // Remove symbols from grid
    cellsToRemove.forEach(pos => {
        const [row, col] = pos.split(',').map(Number);
        gameState.grid[row][col] = null;
    });
    
    // Track which columns have new symbols and how many new symbols per column
    const columnsWithNewSymbols = new Set();
    const newSymbolCounts = {}; // Track how many new symbols per column
    
    // Drop symbols down and track their movement
    for (let col = 0; col < GRID_COLS; col++) {
        let writeIndex = GRID_ROWS - 1;
        let hasNewSymbols = false;
        let newSymbolCount = 0;
        
        // Move existing symbols down (including multipliers - they persist)
        for (let readIndex = GRID_ROWS - 1; readIndex >= 0; readIndex--) {
            if (gameState.grid[readIndex][col] !== null) {
                if (writeIndex !== readIndex) {
                    const symbol = gameState.grid[readIndex][col];
                    const oldRow = readIndex;
                    const newRow = writeIndex;
                    
                    // Track this movement for animation
                    symbolMoves.set(`${newRow}-${col}`, {
                        oldRow: oldRow,
                        newRow: newRow,
                        col: col,
                        symbol: symbol,
                        isNew: false
                    });
                    
                    gameState.grid[writeIndex][col] = symbol;
                    gameState.grid[readIndex][col] = null;
                    
                    // Update multiplier value key if it's a multiplier
                    if (symbol === MULTIPLIER_SYMBOL) {
                        const oldKey = `${readIndex}-${col}`;
                        const newKey = `${writeIndex}-${col}`;
                        if (gameState.multiplierValues[oldKey]) {
                            gameState.multiplierValues[newKey] = gameState.multiplierValues[oldKey];
                            delete gameState.multiplierValues[oldKey];
                        }
                    }
                }
                writeIndex--;
            }
        }
        
        // Fill empty spaces at top with new symbols
        for (let row = writeIndex; row >= 0; row--) {
            const newSymbol = getRandomSymbol();
            gameState.grid[row][col] = newSymbol;
            newSymbolCount++;
            
            // Track new symbols
            symbolMoves.set(`${row}-${col}`, {
                oldRow: null, // New symbol, starts from above
                newRow: row,
                col: col,
                symbol: newSymbol,
                isNew: true
            });
            
            // Assign multiplier value if it's a multiplier symbol
            if (newSymbol === MULTIPLIER_SYMBOL) {
                const multiplierKey = `${row}-${col}`;
                if (!gameState.multiplierValues[multiplierKey]) {
                    const randomMultiplier = MULTIPLIER_VALUES[Math.floor(Math.random() * MULTIPLIER_VALUES.length)];
                    gameState.multiplierValues[multiplierKey] = randomMultiplier;
                }
            }
            
            hasNewSymbols = true;
        }
        
        if (hasNewSymbols) {
            columnsWithNewSymbols.add(col);
            newSymbolCounts[col] = newSymbolCount; // Store count of new symbols
        }
    }
    
    // Clean up all animation classes and styles before rendering
    document.querySelectorAll('.cell').forEach(cell => {
        // Remove all animation classes
        cell.classList.remove('winning', 'exploding', 'removing', 'cascading', 'landing', 'spinning');
        // Clear inline styles
        cell.style.transform = '';
        cell.style.opacity = '';
        // Clear img styles
        const img = cell.querySelector('img');
        if (img) {
            img.style.opacity = '';
            img.style.transform = '';
            img.style.filter = '';
            img.style.transition = '';
        }
    });
    
    // Store symbols that need to move - create a reverse map: oldRow-col -> moveData
    const symbolsToMove = new Map(); // "oldRow-col" -> moveData
    symbolMoves.forEach((moveData, key) => {
        if (!moveData.isNew && moveData.oldRow !== null) {
            symbolsToMove.set(`${moveData.oldRow}-${moveData.col}`, moveData);
        }
    });
    
    // Store current symbols at their OLD positions before renderGrid
    // Clone symbols that will move so they can animate from old to new position
    const oldPositionClones = new Map();
    document.querySelectorAll('.cell').forEach(cell => {
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        const img = cell.querySelector('img');
        
        if (img && img.src) {
            // Check if this symbol will move
            const moveData = symbolsToMove.get(`${row}-${col}`);
            if (moveData) {
                // This symbol will move - clone it to show at old position
                const clonedImg = img.cloneNode(true);
                clonedImg.style.position = 'absolute';
                clonedImg.style.top = '0';
                clonedImg.style.left = '0';
                clonedImg.style.width = '100%';
                clonedImg.style.height = '100%';
                clonedImg.style.transform = 'translate3d(0, 0%, 0) scale(2.5)';
                clonedImg.style.opacity = '1';
                clonedImg.style.filter = 'none';
                clonedImg.style.display = 'block';
                clonedImg.style.visibility = 'visible';
                clonedImg.style.zIndex = '1'; // Behind new symbols
                clonedImg.style.pointerEvents = 'none';
                cell.appendChild(clonedImg);
                
                oldPositionClones.set(`${row}-${col}`, {
                    element: clonedImg,
                    moveData: moveData
                });
            }
        }
    });
    
    // Render grid with new positions (this will clear old symbols, but we have clones at old positions)
    renderGrid();
    
    // CRITICAL: Prepare multiplier values to move with symbols during cascade animation
    const cascadeMultiplierElements = new Map();
    document.querySelectorAll('.multiplier-value').forEach(multiplierText => {
        const cell = multiplierText.closest('.cell');
        if (!cell) return;
        
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        const key = `${row}-${col}`;
        
        // Disable CSS pulse animation during cascade (we'll use transform for movement)
        multiplierText.style.animation = 'none';
        multiplierText.style.opacity = '1';
        multiplierText.style.visibility = 'visible';
        multiplierText.style.display = 'block';
        
        cascadeMultiplierElements.set(key, {
            element: multiplierText,
            cell: cell,
            row: row,
            col: col
        });
    });
    
    // CRITICAL: Immediately position all symbols at their start positions (synchronously)
    // This prevents any "flash" or direct appearance - all symbols start from above
    const cascadeDuration = 500; // Optimized duration for cascade animation (faster)
    const syncStartHeight = -400; // Same as spin animation
    
    // Position all symbols immediately at their start positions
    symbolMoves.forEach((moveData, key) => {
        const [row, col] = key.split('-').map(Number);
        const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
        if (!cell) return;
        
        const allImgs = Array.from(cell.querySelectorAll('img'));
        const newImg = allImgs.find(img => img.style.zIndex !== '1') || allImgs[0];
        if (!newImg) return;
        
        // Calculate start position
        let startOffset;
        if (moveData.isNew) {
            // New symbol: start from above (like spin animation)
            const rowOffset = row * 100;
            startOffset = syncStartHeight - rowOffset;
        } else {
            // Existing symbol that moved: start from old position (above current position)
            // If symbol moved from row 2 to row 4 (2 rows down), it should start at -200% (above)
            const rowsMovedDown = moveData.newRow - moveData.oldRow; // Positive if moved down
            startOffset = -rowsMovedDown * 100; // Negative because it's above current position
        }
        
        // Immediately position symbol at start position (synchronously, no delay)
        newImg.style.position = 'absolute';
        newImg.style.top = '0';
        newImg.style.left = '0';
        newImg.style.width = '100%';
        newImg.style.height = '100%';
        newImg.style.transition = 'none';
        newImg.style.willChange = 'transform';
        newImg.style.backfaceVisibility = 'hidden';
        newImg.style.transform = `translate3d(0, ${startOffset}%, 0) scale(2.5)`;
        newImg.style.opacity = '1';
        newImg.style.filter = 'none';
        newImg.style.display = 'block';
        newImg.style.visibility = 'visible';
        newImg.style.zIndex = '2'; // Above old position clones
        newImg.style.pointerEvents = 'none';
        
        // Position multiplier value with the symbol (if it exists)
        const multiplierKey = `${row}-${col}`;
        const multiplierData = cascadeMultiplierElements.get(multiplierKey);
        if (multiplierData) {
            const multiplierText = multiplierData.element;
            // Multiplier moves with the symbol - same transform
            // CRITICAL: Override CSS bottom/right positioning during animation
            multiplierText.style.position = 'absolute';
            multiplierText.style.top = 'auto';
            multiplierText.style.bottom = '5px';
            multiplierText.style.left = 'auto';
            multiplierText.style.right = '5px';
            multiplierText.style.transition = 'none';
            multiplierText.style.willChange = 'transform';
            multiplierText.style.backfaceVisibility = 'hidden';
            multiplierText.style.transform = `translate3d(0, ${startOffset}%, 0)`;
            multiplierText.style.opacity = '1';
            multiplierText.style.visibility = 'visible';
            multiplierText.style.display = 'block';
            multiplierText.style.zIndex = '15'; // Higher than symbol
        }
    });
    
    // Now animate all symbols (both moved and new) using spin-like animation
    const cascadeData = new Map();
    
    // Initialize cascade data for each column
    for (let col = 0; col < GRID_COLS; col++) {
        const columnSymbols = [];
        
        for (let row = 0; row < GRID_ROWS; row++) {
            const moveData = symbolMoves.get(`${row}-${col}`);
            if (!moveData) {
                // Check if there's an old position clone that needs to animate to this position
                // (This would be for symbols that moved to this position)
                continue;
            }
            
            const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            if (!cell) continue;
            
            // Get the new symbol at this position (z-index !== '1', old clones have z-index 1)
            const allImgs = Array.from(cell.querySelectorAll('img'));
            const newImg = allImgs.find(img => img.style.zIndex !== '1') || allImgs[0];
            if (!newImg) continue;
            
            cell.classList.add('cascading');
            
            // Calculate start position
            let startOffset;
            if (moveData.isNew) {
                // New symbol: start from above (like spin animation)
                const rowOffset = row * 100;
                startOffset = syncStartHeight - rowOffset;
            } else {
                // Existing symbol that moved: start from old position (above current position)
                // If symbol moved from row 2 to row 4 (2 rows down), it should start at -200% (above)
                const rowsMovedDown = moveData.newRow - moveData.oldRow; // Positive if moved down
                startOffset = -rowsMovedDown * 100; // Negative because it's above current position
            }
            
            // Symbol is already positioned at startOffset (done above), just verify styles
            newImg.style.transition = 'none';
            newImg.style.willChange = 'transform';
            newImg.style.backfaceVisibility = 'hidden';
            
            // Check if this cell has a multiplier value
            const multiplierKey = `${row}-${col}`;
            const multiplierData = cascadeMultiplierElements.get(multiplierKey);
            
            columnSymbols.push({
                element: newImg,
                cell: cell,
                row: row,
                startOffset: startOffset,
                finalOffset: 0, // Will end at 0%
                isNew: moveData.isNew,
                moveData: moveData,
                multiplierElement: multiplierData ? multiplierData.element : null // Store multiplier element reference
            });
        }
        
        // Also track old position clones for fade-out animation
        // They will slide down and fade out as new symbols come from above
        oldPositionClones.forEach((cloneData, key) => {
            const [oldRow, cloneCol] = key.split('-').map(Number);
            if (cloneCol !== col) return; // Skip if not this column
            
            const moveData = cloneData.moveData;
            if (moveData.col === col && cloneData.element.parentNode) {
                // Old clone stays at old position, will fade out as animation progresses
                columnSymbols.push({
                    element: cloneData.element,
                    cell: cloneData.element.parentNode,
                    row: oldRow,
                    startOffset: 0, // Starts at old position (0%)
                    finalOffset: 0, // Stays at old position (doesn't move)
                    isNew: false,
                    isOldClone: true, // Mark as old clone that should fade out
                    moveData: moveData
                });
            }
        });
        
        if (columnSymbols.length > 0) {
            cascadeData.set(col, {
                symbols: columnSymbols,
                startTime: null,
                isAnimating: false
            });
        }
    }
    
    // Force layout update and ensure multiplier values are positioned correctly
    document.querySelectorAll('.cell').forEach(cell => {
        cell.offsetHeight; // Trigger reflow
        
        // Ensure multiplier values are also positioned correctly before cascade animation starts
        const multiplierText = cell.querySelector('.multiplier-value');
        if (multiplierText) {
            const row = parseInt(cell.getAttribute('data-row'));
            const col = parseInt(cell.getAttribute('data-col'));
            const multiplierKey = `${row}-${col}`;
            const multiplierData = cascadeMultiplierElements.get(multiplierKey);
            
            if (multiplierData) {
                const moveData = symbolMoves.get(multiplierKey);
                if (moveData) {
                    // Calculate start position for multiplier (same as symbol)
                    let startOffset;
                    if (moveData.isNew) {
                        const rowOffset = row * 100;
                        startOffset = syncStartHeight - rowOffset;
                    } else {
                        const rowsMovedDown = moveData.newRow - moveData.oldRow;
                        startOffset = -rowsMovedDown * 100;
                    }
                    
                    // Ensure multiplier is positioned with symbol
                    multiplierData.element.style.transform = `translate3d(0, ${startOffset}%, 0)`;
                    multiplierData.element.style.opacity = '1';
                    multiplierData.element.style.visibility = 'visible';
                    multiplierData.element.style.display = 'block';
                    multiplierData.element.style.zIndex = '15'; // Higher than symbol to ensure visibility
                    multiplierData.element.style.position = 'absolute';
                    multiplierData.element.style.transition = 'none';
                }
            }
        }
    });
    
    // Start cascade animation (similar to spin animation)
    const cascadeStartTime = performance.now();
    const columnStartDelay = 8; // Optimized minimal delay between columns (like spin)
    
    cascadeData.forEach((data, col) => {
        data.startTime = cascadeStartTime + (col * columnStartDelay);
        data.isAnimating = true;
    });
    
    // Animation loop for cascade
    let cascadeAnimationFrameId;
    let isCascading = true;
    
    const animateCascade = (currentTime) => {
        if (!isCascading) return;
        
        cascadeData.forEach((data, col) => {
            const elapsed = Math.max(0, currentTime - data.startTime);
            const progress = Math.min(1, elapsed / cascadeDuration);
            
            // Smooth easing function (ease-out)
            const easeOut = progress * (2 - progress);
            
            data.symbols.forEach(symbol => {
                if (symbol.isOldClone) {
                    // Old clone: fade out as new symbols come from above
                    const fadeProgress = Math.min(1, progress * 1.2); // Fade out slightly faster
                    const opacity = Math.max(0, 1 - fadeProgress);
                    symbol.element.style.transform = `translate3d(0, 0%, 0) scale(2.5)`;
                    symbol.element.style.opacity = opacity.toString();
                } else {
                    // New/moved symbol: animate from startOffset to finalOffset (0%)
                    const distance = symbol.finalOffset - symbol.startOffset;
                    const position = symbol.startOffset + (easeOut * distance);
                    
                    // Update symbol position
                    symbol.element.style.transform = `translate3d(0, ${position}%, 0) scale(2.5)`;
                    symbol.element.style.opacity = '1';
                    
                    // Update multiplier value transform to match symbol position (if it exists)
                    // Use the multiplierElement reference stored in symbol data for better performance
                    if (symbol.multiplierElement && symbol.multiplierElement.parentNode) {
                        // Multiplier moves with symbol - same translateY, no scale
                        symbol.multiplierElement.style.transform = `translate3d(0, ${position}%, 0)`;
                        symbol.multiplierElement.style.opacity = '1';
                        symbol.multiplierElement.style.visibility = 'visible';
                        symbol.multiplierElement.style.display = 'block';
                    }
                }
            });
            
            // Check if animation is complete
            if (progress >= 1) {
                data.isAnimating = false;
                // Ensure final position and cleanup
                data.symbols.forEach(symbol => {
                    if (symbol.isOldClone) {
                        // Remove old clones after animation
                        if (symbol.element && symbol.element.parentNode) {
                            symbol.element.remove();
                        }
                    } else {
                        symbol.element.style.transform = `translate3d(0, 0%, 0) scale(2.5)`;
                        symbol.element.style.opacity = '1';
                    }
                });
            }
        });
        
        // Check if all animations are complete
        const allComplete = Array.from(cascadeData.values()).every(data => !data.isAnimating);
        
        if (allComplete) {
            isCascading = false;
            cancelAnimationFrame(cascadeAnimationFrameId);
        } else {
            cascadeAnimationFrameId = requestAnimationFrame(animateCascade);
        }
    };
    
    // Start cascade animation
    cascadeAnimationFrameId = requestAnimationFrame(animateCascade);
    
    // Wait for cascade animation to complete
    const maxCascadeTime = cascadeDuration + ((GRID_COLS - 1) * columnStartDelay) + 30; // Optimized buffer
    await sleep(maxCascadeTime);
    
    // Ensure animation is stopped
    isCascading = false;
    if (cascadeAnimationFrameId) {
        cancelAnimationFrame(cascadeAnimationFrameId);
    }
    
    // Clean up animation classes and transforms, ensure all symbols are visible
    document.querySelectorAll('.cell').forEach(cell => {
        // Remove animation classes
        cell.classList.remove('cascading', 'winning', 'exploding', 'removing', 'landing', 'spinning');
        // CRITICAL: Cell must NEVER have transform - keep it fixed
        cell.style.transform = '';
        cell.style.opacity = '';
        
        // Remove all old clones (z-index 1) - they should already be removed, but ensure cleanup
        const allImgs = Array.from(cell.querySelectorAll('img'));
        allImgs.forEach(img => {
            if (img.style.zIndex === '1') {
                img.remove();
            }
        });
        
        // Ensure img is visible and properly scaled after cascade (only new symbols)
        const newImg = allImgs.find(img => img.style.zIndex !== '1') || allImgs[0];
        if (newImg) {
            newImg.style.opacity = '1';
            newImg.style.transform = 'translate3d(0, 0%, 0) scale(2.5)'; // Final position
            newImg.style.filter = 'none';
            newImg.style.transition = '';
            newImg.style.position = 'absolute';
            newImg.style.top = '0';
            newImg.style.left = '0';
            newImg.style.width = '100%';
            newImg.style.height = '100%';
            newImg.style.zIndex = '';
            newImg.style.pointerEvents = '';
        }
        
        // Reset multiplier values to final position and re-enable pulse animation
        const multiplierText = cell.querySelector('.multiplier-value');
        if (multiplierText) {
            // Clear transform completely - let CSS animation handle scale only
            multiplierText.style.transform = '';
            multiplierText.style.opacity = '1';
            multiplierText.style.visibility = 'visible';
            multiplierText.style.display = 'block';
            multiplierText.style.transition = ''; // Clear transition
            multiplierText.style.willChange = ''; // Clear will-change
            multiplierText.style.backfaceVisibility = ''; // Clear backface-visibility
            // Re-enable pulse animation (it uses transform: scale, which won't conflict now)
            multiplierText.style.animation = 'multiplierPulse 1.5s ease-in-out infinite';
        }
    });
}

// Calculate win amount based on Sweet Bonanza paytable
function calculateWin(winningSymbols) {
    let totalWin = 0;
    
    Object.keys(winningSymbols).forEach(symbol => {
        const winInfo = winningSymbols[symbol];
        const multiplier = winInfo.multiplier;
        const winAmount = gameState.bet * multiplier;
        totalWin += winAmount;
        
        console.log(`${symbol}: ${winInfo.count} symbols -> ${multiplier}x bet = ${winAmount}`);
    });
    
    return Math.floor(totalWin);
}

// RTP Calculation and Testing
// RTP is calculated as: (Expected Win per Spin / Bet Amount) * 100
// This is an approximation since tumble mechanics make exact calculation complex
// Uses current dynamic PAYTABLE and SYMBOL_WEIGHTS
function calculateRTP(numSpins = 100000) {
    console.log(`Calculating RTP over ${numSpins} spins with CURRENT dynamic settings...`);
    console.log(`Current Paytable adjustment factor: ${rtpTracker.adjustmentFactor.toFixed(3)}`);
    let totalWagered = 0;
    let totalWon = 0;
    const bet = 10; // Use fixed bet for RTP calculation
    
    let maxWinSpin = 0;
    let maxWinAmount = 0;
    let winCount = 0;
    let totalTumbles = 0;
    
    for (let i = 0; i < numSpins; i++) {
        totalWagered += bet;
        
        // Simulate a spin
        const grid = [];
        for (let row = 0; row < GRID_ROWS; row++) {
            grid[row] = [];
            for (let col = 0; col < GRID_COLS; col++) {
                grid[row][col] = getRandomSymbol();
            }
        }
        
        // Simulate tumbles
        let spinWin = 0;
        let hasWins = true;
        let tumbleCount = 0;
        const maxTumbles = 15; // Increased limit to catch more tumbles
        
        while (hasWins && tumbleCount < maxTumbles) {
            const symbolCounts = {};
            for (let row = 0; row < GRID_ROWS; row++) {
                for (let col = 0; col < GRID_COLS; col++) {
                    const symbol = grid[row][col];
                    if (symbol) {
                        symbolCounts[symbol] = (symbolCounts[symbol] || 0) + 1;
                    }
                }
            }
            
            const winningSymbols = {};
            Object.keys(symbolCounts).forEach(symbol => {
                const count = symbolCounts[symbol];
                const isScatter = symbol === SCATTER_SYMBOL;
                const minRequired = isScatter ? 4 : MIN_SYMBOLS_FOR_WIN;
                
                if (count >= minRequired) {
                    const paytable = PAYTABLE[symbol];
                    if (paytable) {
                        let payoutTier = null;
                        if (isScatter) {
                            // Scatter: 4, 5, 6
                            if (count >= 6) payoutTier = 6;
                            else if (count === 5) payoutTier = 5;
                            else if (count === 4) payoutTier = 4;
                        } else {
                            // Regular symbols: 8-9, 10-11, 12+
                            if (count >= 12) payoutTier = 12;
                            else if (count >= 10) payoutTier = count === 10 ? 10 : 11;
                            else if (count >= 8) payoutTier = count === 8 ? 8 : 9;
                        }
                        
                        if (payoutTier && paytable[payoutTier] !== undefined) {
                            winningSymbols[symbol] = {
                                count: count,
                                multiplier: paytable[payoutTier]
                            };
                        }
                    }
                }
            });
            
            if (Object.keys(winningSymbols).length > 0) {
                Object.keys(winningSymbols).forEach(symbol => {
                    const winInfo = winningSymbols[symbol];
                    spinWin += bet * winInfo.multiplier;
                });
                
                // Remove winning symbols and cascade
                Object.keys(winningSymbols).forEach(symbol => {
                    for (let row = 0; row < GRID_ROWS; row++) {
                        for (let col = 0; col < GRID_COLS; col++) {
                            if (grid[row][col] === symbol) {
                                grid[row][col] = null;
                            }
                        }
                    }
                });
                
                // Cascade down
                for (let col = 0; col < GRID_COLS; col++) {
                    let writeIndex = GRID_ROWS - 1;
                    for (let readIndex = GRID_ROWS - 1; readIndex >= 0; readIndex--) {
                        if (grid[readIndex][col] !== null) {
                            if (writeIndex !== readIndex) {
                                grid[writeIndex][col] = grid[readIndex][col];
                                grid[readIndex][col] = null;
                            }
                            writeIndex--;
                        }
                    }
                    for (let row = writeIndex; row >= 0; row--) {
                        grid[row][col] = getRandomSymbol();
                    }
                }
                tumbleCount++;
                totalTumbles++;
            } else {
                hasWins = false;
            }
        }
        
        if (spinWin > 0) {
            winCount++;
            if (spinWin > maxWinAmount) {
                maxWinAmount = spinWin;
                maxWinSpin = i;
            }
        }
        
        totalWon += spinWin;
        
        // Progress indicator
        if ((i + 1) % 10000 === 0) {
            console.log(`Progress: ${i + 1}/${numSpins} spins, Current RTP: ${((totalWon / totalWagered) * 100).toFixed(2)}%`);
        }
    }
    
    const rtp = (totalWon / totalWagered) * 100;
    const avgWin = winCount > 0 ? totalWon / winCount : 0;
    const avgTumbles = totalTumbles / numSpins;
    
    console.log(`RTP Calculation Results:`);
    console.log(`Total Wagered: ${totalWagered}`);
    console.log(`Total Won: ${totalWon}`);
    console.log(`RTP: ${rtp.toFixed(2)}%`);
    console.log(`Target RTP: ${TARGET_RTP * 100}%`);
    console.log(`Difference: ${(rtp - TARGET_RTP * 100).toFixed(2)}%`);
    console.log(`Winning Spins: ${winCount} (${((winCount / numSpins) * 100).toFixed(2)}%)`);
    console.log(`Average Win per Winning Spin: ${avgWin.toFixed(2)}`);
    console.log(`Average Tumbles per Spin: ${avgTumbles.toFixed(2)}`);
    console.log(`Max Win: ${maxWinAmount} (Spin ${maxWinSpin})`);
    
    return rtp;
}

// Create confetti effect
function createConfetti(amount) {
    // Only show confetti for significant wins
    if (amount < gameState.bet * 5) return;
    
    const gameBoardContainer = document.querySelector('.game-board-container');
    if (!gameBoardContainer) return;
    
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti-container';
    gameBoardContainer.appendChild(confettiContainer);
    
    const confettiCount = Math.min(30, Math.floor(amount / gameState.bet));
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (1.5 + Math.random() * 1.5) + 's';
        confettiContainer.appendChild(confetti);
    }
    
    setTimeout(() => {
        confettiContainer.remove();
    }, 3500);
}

// Shake grid for big wins
function shakeGrid() {
    const gameBoard = document.querySelector('.game-board');
    if (gameBoard) {
        gameBoard.classList.add('shaking');
        setTimeout(() => {
            gameBoard.classList.remove('shaking');
        }, 500);
    }
}

// Main spin function
async function spin() {
    if (gameState.isSpinning) {
        return;
    }
    
    // Check if freespin mode or need to pay
    const isFreeSpin = gameState.freeSpins > 0 || gameState.isFreeSpinMode;
    
    if (!isFreeSpin) {
        // Normal spin - check balance and pay
        if (gameState.balance < gameState.bet) {
            alert('Yetersiz bakiye!');
            return;
        }
        gameState.balance -= gameState.bet;
    } else {
        // Free spin mode - deduct one freespin
        if (gameState.freeSpins > 0) {
            gameState.freeSpins--;
        }
    }
    
    gameState.isSpinning = true;
    gameState.lastWin = 0;
    updateUI();
    
    const spinBtn = document.getElementById('spinBtn');
    spinBtn.disabled = true;
    spinBtn.classList.add('spinning');
    
    // Clear previous animations and clean up any leftover symbols from previous spins
    document.querySelectorAll('.cell').forEach(cell => {
        cell.classList.remove('winning', 'removing', 'cascading', 'exploding', 'landing', 'spinning', 'reel-stopping');
        cell.style.transform = '';
        
        // CRITICAL: Remove all old symbols (z-index 1) from previous spins
        // This prevents symbols from stacking on top of each other
        const allImgs = cell.querySelectorAll('img');
        allImgs.forEach(img => {
            // Remove old symbols from previous spins (z-index 1)
            if (img.style.zIndex === '1') {
                img.remove();
            }
        });
        
        // Ensure only one img remains (the current visible symbol)
        // If there are multiple imgs, keep only the first one (should be the visible one)
        const remainingImgs = Array.from(cell.querySelectorAll('img'));
        if (remainingImgs.length > 1) {
            // Keep the first one, remove the rest
            for (let i = 1; i < remainingImgs.length; i++) {
                if (remainingImgs[i] && remainingImgs[i].parentNode) {
                    remainingImgs[i].remove();
                }
            }
        }
    });
    document.querySelectorAll('.game-board').forEach(board => {
        board.classList.remove('reel-spinning', 'reel-stopping');
    });
    
    // Generate new symbols first (before spinning) - but don't render yet
    fillGrid(false);
    
    const gameBoard = document.querySelector('.game-board');
    const spinIntervals = [];
    
    // Store existing symbols (old symbols that will slide down)
    // Save the src of existing symbols before renderGrid() clears them
    const oldSymbolsData = new Map();
    document.querySelectorAll('.cell').forEach(cell => {
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        
        // After cleanup, there should be only one img (the current visible symbol)
        const existingImg = cell.querySelector('img');
        
        // Save existing symbol data (src) before renderGrid() clears it
        if (existingImg) {
            // Reset any inline styles that might interfere
            existingImg.style.zIndex = '';
            existingImg.style.opacity = '';
            existingImg.style.transform = '';
            existingImg.style.filter = '';
            
            oldSymbolsData.set(`${row}-${col}`, {
                src: existingImg.src,
                cell: cell,
                row: row,
                col: col
            });
        }
    });
    
    // SMOOTH SPIN ANIMATION:
    // Old symbols slide down and disappear
    // New symbols scroll from top synchronously as one unit
    // Each column (reel) spins independently but symbols in each reel move together
    // All reels stop at the same time
    
    // Store reel data constants (needed for syncStartHeight calculation)
    const baseSpinDuration = 700; // Base spin duration per reel (optimized: faster)
    const stopDelay = 0; // All reels stop at the same time
    const syncStartHeight = -400; // All symbols start at the same height (synchronized)
    const columnStartDelay = 8; // Minimal delay between columns (left to right): 8ms per column (optimized)
    
    // Pre-render final symbols (new symbols) - this will clear old symbols
    renderGrid();
    
    // CRITICAL: Prepare multiplier values to move with symbols during animation
    // They will be positioned and animated together with the bomb symbols
    const multiplierElements = new Map();
    document.querySelectorAll('.multiplier-value').forEach(multiplierText => {
        const cell = multiplierText.closest('.cell');
        if (!cell) return;
        
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        const key = `${row}-${col}`;
        
        // Disable CSS pulse animation during spin (we'll use transform for movement)
        multiplierText.style.animation = 'none';
        multiplierText.style.opacity = '1';
        multiplierText.style.visibility = 'visible';
        multiplierText.style.display = 'block';
        
        multiplierElements.set(key, {
            element: multiplierText,
            cell: cell,
            row: row,
            col: col
        });
    });
    
    // CRITICAL: Create old symbols IMMEDIATELY AFTER renderGrid (before positioning new symbols)
    // This ensures old symbols are visible at 0% position while new symbols are positioned above
    const oldSymbols = new Map();
    oldSymbolsData.forEach((data, key) => {
        // Create old symbol clone AFTER renderGrid (so it's not cleared)
        const oldImg = document.createElement('img');
        oldImg.src = data.src;
        oldImg.alt = 'Old symbol';
        oldImg.style.position = 'absolute';
        oldImg.style.top = '0';
        oldImg.style.left = '0';
        oldImg.style.width = '100%';
        oldImg.style.height = '100%';
        oldImg.style.transform = 'translate3d(0, 0%, 0) scale(2.5)';
        oldImg.style.opacity = '1';
        oldImg.style.filter = 'none';
        oldImg.style.zIndex = '1'; // Lower z-index, behind new symbols
        oldImg.style.pointerEvents = 'none';
        oldImg.style.display = 'block';
        oldImg.style.visibility = 'visible';
        // Insert as first child to ensure it's behind new symbols
        data.cell.insertBefore(oldImg, data.cell.firstChild);
        
        oldSymbols.set(key, {
            element: oldImg,
            cell: data.cell,
            row: data.row,
            col: data.col
        });
    });
    
    // CRITICAL: Immediately position new symbols above the visible area (at syncStartHeight)
    // Do this SYNCHRONOUSLY right after creating old symbols to prevent any visual gap
    // This ensures continuous flow: old symbols visible at 0%, new symbols above (not visible yet)
    document.querySelectorAll('.cell').forEach(cell => {
        const row = parseInt(cell.getAttribute('data-row'));
        const col = parseInt(cell.getAttribute('data-col'));
        
        // Get new symbols (z-index !== '1', old symbols have z-index 1)
        const allImgs = Array.from(cell.querySelectorAll('img'));
        const newImgs = allImgs.filter(img => img.style.zIndex !== '1');
        if (newImgs.length === 0) return;
        
        const newImg = newImgs[0]; // Should be only one new symbol
        
        // Remove any duplicate new images (shouldn't happen, but safety check)
        if (newImgs.length > 1) {
            for (let i = 1; i < newImgs.length; i++) {
                if (newImgs[i] && newImgs[i].parentNode) {
                    newImgs[i].remove();
                }
            }
        }
        
        // Calculate start position for this symbol (above visible area)
        const rowOffset = row * 100; // Each row is 100% down from the previous
        const symbolStartOffset = syncStartHeight - rowOffset; // Top row starts at syncStartHeight, others stack above
        
        // IMMEDIATELY position new symbol above visible area (synchronously, no delay)
        // Old symbols are already visible at 0%, so there's no gap or blink
        newImg.style.position = 'absolute';
        newImg.style.top = '0';
        newImg.style.left = '0';
        newImg.style.width = '100%';
        newImg.style.height = '100%';
        newImg.style.transition = 'none';
        newImg.style.willChange = 'transform';
        newImg.style.backfaceVisibility = 'hidden';
        newImg.style.transform = `translate3d(0, ${symbolStartOffset}%, 0) scale(2.5)`;
        newImg.style.opacity = '1';
        newImg.style.filter = 'none';
        newImg.style.display = 'block';
        newImg.style.visibility = 'visible';
        newImg.style.zIndex = '2'; // Higher z-index, above old symbols
        newImg.style.pointerEvents = 'none';
        
        // Position multiplier value with the symbol (if it exists)
        const multiplierKey = `${row}-${col}`;
        const multiplierData = multiplierElements.get(multiplierKey);
        if (multiplierData) {
            const multiplierText = multiplierData.element;
            // Multiplier moves with the symbol - same transform
            // CRITICAL: Override CSS bottom/right positioning during animation
            multiplierText.style.position = 'absolute';
            multiplierText.style.top = 'auto';
            multiplierText.style.bottom = '5px';
            multiplierText.style.left = 'auto';
            multiplierText.style.right = '5px';
            multiplierText.style.transition = 'none';
            multiplierText.style.willChange = 'transform';
            multiplierText.style.backfaceVisibility = 'hidden';
            multiplierText.style.transform = `translate3d(0, ${symbolStartOffset}%, 0)`;
            multiplierText.style.opacity = '1';
            multiplierText.style.visibility = 'visible';
            multiplierText.style.display = 'block';
            multiplierText.style.zIndex = '15'; // Higher than symbol
        }
    });
    
    // Store reel data for each column
    const reelData = new Map();
    
    // Initialize each column (reel) independently
    for (let col = 0; col < GRID_COLS; col++) {
        const reelSymbols = [];
        
        // Get all cells in this column
        for (let row = 0; row < GRID_ROWS; row++) {
            const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            if (!cell) continue;
            
            // Get new symbol only (z-index !== '1')
            const imgs = Array.from(cell.querySelectorAll('img')).filter(img => img.style.zIndex !== '1');
            if (imgs.length === 0) continue;
            
            const img = imgs[0]; // Should be only one new symbol
            if (!img) continue;
            
            cell.classList.add('spinning');
            
            // All symbols start at the same height (synchronized)
            // Each symbol's final position relative to start: row * 100% down
            const rowOffset = row * 100; // Each row is 100% down from the previous
            const symbolStartOffset = syncStartHeight - rowOffset; // Top row starts at syncStartHeight, others stack above
            
            // Symbol is already positioned above (done above), just verify styles
            img.style.transition = 'none';
            img.style.willChange = 'transform';
            img.style.backfaceVisibility = 'hidden';
            
            // Check if this cell has a multiplier value
            const multiplierKey = `${row}-${col}`;
            const multiplierData = multiplierElements.get(multiplierKey);
            
            reelSymbols.push({
                element: img,
                cell: cell,
                row: row,
                startOffset: symbolStartOffset,
                finalOffset: 0, // Will end at 0%
                rowOffset: rowOffset, // Store row offset for synchronized movement
                multiplierElement: multiplierData ? multiplierData.element : null // Store multiplier element reference
            });
        }
        
        reelData.set(col, {
            symbols: reelSymbols,
            startTime: null,
            stopTime: null,
            isStopping: false,
            spinSpeed: 400, // Same speed for all reels (synchronized)
            stopStartPosition: null, // Position when stopping starts
            globalScrollOffset: 0 // Global scroll offset for synchronized movement
        });
    }
    
    // CRITICAL: Ensure all symbols and multipliers are visible and positioned BEFORE animation starts
    // This prevents any "blink" or interruption in the flow
    // Force a synchronous layout update to ensure all styles are applied immediately
    document.querySelectorAll('.cell').forEach(cell => {
        // Force layout recalculation to ensure transforms are applied synchronously
        const height = cell.offsetHeight; // Trigger reflow - this forces browser to apply all styles
        (void height); // Use the value to prevent optimization
        
        // Ensure multiplier values are also positioned correctly before animation starts
        const multiplierText = cell.querySelector('.multiplier-value');
        if (multiplierText) {
            const row = parseInt(cell.getAttribute('data-row'));
            const col = parseInt(cell.getAttribute('data-col'));
            const multiplierKey = `${row}-${col}`;
            const multiplierData = multiplierElements.get(multiplierKey);
            
            if (multiplierData) {
                // Get the symbol's startOffset to match multiplier position
                const rowOffset = row * 100;
                const symbolStartOffset = syncStartHeight - rowOffset;
                
                // Ensure multiplier is positioned with symbol
                multiplierData.element.style.transform = `translate3d(0, ${symbolStartOffset}%, 0)`;
                multiplierData.element.style.opacity = '1';
                multiplierData.element.style.visibility = 'visible';
                multiplierData.element.style.display = 'block';
                multiplierData.element.style.zIndex = '15'; // Higher than symbol (z-index 2) to ensure visibility
                multiplierData.element.style.position = 'absolute';
                multiplierData.element.style.transition = 'none';
            }
        }
    });
    
    // Verify all old symbols are visible at 0% position (they should be already)
    oldSymbols.forEach((oldSymbol, key) => {
        oldSymbol.element.style.transform = 'translate3d(0, 0%, 0) scale(2.5)';
        oldSymbol.element.style.opacity = '1';
        oldSymbol.element.style.visibility = 'visible';
        oldSymbol.element.style.display = 'block';
    });
    
    // Start spinning all reels with minimal left-to-right stagger
    // Column 0 (leftmost) starts first, then each column to the right starts slightly later
    // Start immediately - no delay to ensure continuous flow
    const globalStartTime = performance.now();
    reelData.forEach((data, col) => {
        // Leftmost column (col 0) starts immediately, rightmost (col 5) starts 75ms later (15ms * 5)
        data.startTime = globalStartTime + (col * columnStartDelay);
        // All reels stop at the same time (stopDelay is 0), but start times are staggered
        data.stopTime = data.startTime + baseSpinDuration;
    });
    
    // Animation loop - each reel spins independently
    let animationFrameId;
    let isSpinning = true;
    
    const animateReels = (currentTime) => {
        if (!isSpinning) return;
        
        // Animate old symbols sliding down
        oldSymbols.forEach((oldSymbol, key) => {
            const [row, col] = key.split('-').map(Number);
            const reelDataForCol = reelData.get(col);
            if (!reelDataForCol) return;
            
            const elapsed = Math.max(0, currentTime - reelDataForCol.startTime); // Never negative - start immediately
            
            // Calculate slide down progress (old symbols slide down as new ones come from top)
            const slideDownSpeed = 300; // Speed of sliding down (percentage per second)
            const slideDownProgress = (elapsed / 1000) * slideDownSpeed;
            
            // Old symbols slide down (positive translateY)
            const slideDownPosition = Math.min(200, slideDownProgress); // Slide down up to 200%
            
            // Fade out as they slide down
            const fadeStart = 100; // Start fading after 100% slide
            const fadeProgress = Math.max(0, Math.min(1, (slideDownPosition - fadeStart) / 100));
            const opacity = Math.max(0, 1 - fadeProgress);
            
            oldSymbol.element.style.transform = `translate3d(0, ${slideDownPosition}%, 0) scale(2.5)`;
            oldSymbol.element.style.opacity = opacity.toString();
        });
        
        reelData.forEach((data, col) => {
            const elapsed = currentTime - data.startTime;
            const timeUntilStop = data.stopTime - currentTime;
            
            // Calculate scroll progress for this reel
            let fastSpinProgress = 0;
            let decelProgress = 0;
            
            // Calculate global scroll offset for synchronized movement
            // All symbols in this reel move together by the same amount
            if (!data.isStopping) {
                fastSpinProgress = (elapsed / 1000) * data.spinSpeed;
                data.globalScrollOffset = fastSpinProgress;
                
                // Check if this reel should start stopping
                const decelDuration = 350; // Optimized deceleration for faster animation
                if (timeUntilStop <= decelDuration) {
                    data.isStopping = true;
                    // Store current global scroll offset when stopping starts (only once)
                    if (data.stopStartScrollOffset === undefined) {
                        data.stopStartScrollOffset = data.globalScrollOffset;
                        // Store individual symbol positions when stopping starts
                        data.stopStartPosition = new Map();
                        data.symbols.forEach(symbol => {
                            let currentPos = symbol.startOffset + data.globalScrollOffset;
                            // If position is already past 0% (positive), clamp to 0%
                            if (currentPos >= 0) {
                                currentPos = 0;
                            }
                            data.stopStartPosition.set(symbol, currentPos);
                        });
                    }
                }
            }
            
            if (data.isStopping) {
                // Calculate deceleration progress (0 to 1)
                const decelDuration = 350; // Optimized deceleration for faster animation
                decelProgress = Math.max(0, 1 - (timeUntilStop / decelDuration));
            }
            
            // Update all symbols in this reel
            // Bottom column (rightmost column) settles first, then columns to the left settle sequentially
            // Within each column, bottom row settles first, then rows above
            data.symbols.forEach(symbol => {
                let position;
                
                if (data.isStopping) {
                    // Calculate column and row-based settling
                    // Bottom column (col 5) starts settling immediately
                    // Top column (col 0) starts settling last
                    const colIndex = col; // Current column index
                    const colFromRight = GRID_COLS - 1 - colIndex; // 0 = rightmost, 5 = leftmost
                    
                    // Calculate row-based delay within column
                    const rowIndex = symbol.row; // 0 = top, 4 = bottom
                    const rowFromBottom = GRID_ROWS - 1 - rowIndex; // 0 = bottom, 4 = top
                    
                    // Column delay: rightmost column has no delay, leftmost has max delay
                    const colDelayMs = colFromRight * 18; // Optimized: 0ms, 18ms, 36ms, 54ms, 72ms, 90ms
                    // Row delay within column: bottom row has no delay, top row has delay
                    const rowDelayMs = rowFromBottom * 8; // Optimized: 0ms, 8ms, 16ms, 24ms, 32ms
                    // Total delay for this symbol
                    const totalDelayMs = colDelayMs + rowDelayMs;
                    
                    const totalDecelDuration = 350; // Optimized total deceleration duration in ms
                    
                    // Calculate elapsed time since deceleration started
                    const timeElapsed = totalDecelDuration - timeUntilStop; // 0 to 600ms
                    
                    // Get stop start position for this symbol
                    const stopStartPos = data.stopStartPosition && data.stopStartPosition.has(symbol) 
                        ? data.stopStartPosition.get(symbol) 
                        : (symbol.startOffset + (data.stopStartScrollOffset || 0));
                    
                    if (timeElapsed < totalDelayMs) {
                        // This symbol hasn't started settling yet - keep at stop start position
                        position = stopStartPos;
                    } else {
                        // This symbol is settling - animate to final position (0%)
                        const symbolDecelTime = timeElapsed - totalDelayMs; // Time this symbol has been settling
                        const symbolDecelDuration = totalDecelDuration - totalDelayMs; // Total time this symbol will take to settle
                        const symbolDecelProgress = Math.min(1, symbolDecelTime / symbolDecelDuration);
                        
                        // Very smooth easing function for fluid animation
                        const easeOut = symbolDecelProgress * (2 - symbolDecelProgress); // Smooth quadratic ease-out
                        
                        // Animate from stop start position to final position (0%)
                        const distanceToFinal = 0 - stopStartPos;
                        position = stopStartPos + (easeOut * distanceToFinal);
                        
                        // Clamp to final position (0%)
                        if (position >= 0) {
                            position = 0;
                        }
                    }
                } else {
                    // Fast spinning - continuous scroll down
                    position = symbol.startOffset + data.globalScrollOffset;
                }
                
                // Update symbol position with optimized transform
                // Use translate3d for GPU acceleration, combine with scale
                symbol.element.style.transform = `translate3d(0, ${position}%, 0) scale(2.5)`;
                symbol.element.style.opacity = '1';
                symbol.element.style.filter = 'none';
                
                // Update multiplier value transform to match symbol position (if it exists)
                // Use the multiplierElement reference stored in symbol data for better performance
                if (symbol.multiplierElement && symbol.multiplierElement.parentNode) {
                    // Multiplier moves with symbol - same translateY, no scale
                    symbol.multiplierElement.style.transform = `translate3d(0, ${position}%, 0)`;
                    symbol.multiplierElement.style.opacity = '1';
                    symbol.multiplierElement.style.visibility = 'visible';
                    symbol.multiplierElement.style.display = 'block';
                }
            });
            
        });
        
        // Check if all reels have stopped
        const decelDuration = 350; // Match the optimized deceleration duration
        const allStopped = Array.from(reelData.values()).every(data => {
            return data.isStopping && (performance.now() - data.stopTime) > decelDuration;
        });
        
        if (allStopped) {
            isSpinning = false;
            cancelAnimationFrame(animationFrameId);
        } else {
            animationFrameId = requestAnimationFrame(animateReels);
        }
    };
    
    // Start animation
    animationFrameId = requestAnimationFrame(animateReels);
    
    // Wait for all reels to stop
    const decelDuration = 350; // Match the optimized deceleration duration
    // Account for staggered start times: rightmost column starts last, so it finishes last
    const rightmostColumnStartDelay = (GRID_COLS - 1) * columnStartDelay; // Delay for rightmost column
    const maxStopTime = baseSpinDuration + rightmostColumnStartDelay + decelDuration;
    await sleep(maxStopTime + 50); // Optimized buffer
    
    // Final cleanup
    isSpinning = false;
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Cleanup: Remove old symbols and ensure all final symbols are at their final positions
    await new Promise(resolve => {
        requestAnimationFrame(() => {
            // Remove all old symbols (z-index 1)
            oldSymbols.forEach((oldSymbol, key) => {
                if (oldSymbol.element && oldSymbol.element.parentNode) {
                    oldSymbol.element.remove();
                }
            });
            oldSymbols.clear();
            
            // Remove spinning class and ensure all symbols are at final position (0%)
            document.querySelectorAll('.cell').forEach(cell => {
                cell.classList.remove('spinning');
                
                // Find the new symbol (z-index 2 or no z-index set)
                const imgs = cell.querySelectorAll('img');
                imgs.forEach(img => {
                    // Remove old symbols (z-index 1) - should already be removed above, but double-check
                    if (img.style.zIndex === '1') {
                        img.remove();
                        return;
                    }
                    
                    // Clean up new symbol styles
                    img.style.opacity = '1';
                    img.style.filter = 'none';
                    img.style.transform = 'translate3d(0, 0%, 0) scale(2.5)';
                    img.style.position = 'absolute';
                    img.style.top = '0';
                    img.style.left = '0';
                    img.style.width = '100%';
                    img.style.height = '100%';
                    img.style.zIndex = ''; // Clear z-index
                    img.style.pointerEvents = '';
                });
                
                // Reset multiplier values to final position and re-enable pulse animation
                const multiplierText = cell.querySelector('.multiplier-value');
                if (multiplierText) {
                    // Clear transform completely - let CSS animation handle scale only
                    multiplierText.style.transform = '';
                    multiplierText.style.opacity = '1';
                    multiplierText.style.visibility = 'visible';
                    multiplierText.style.display = 'block';
                    multiplierText.style.transition = ''; // Clear transition
                    multiplierText.style.willChange = ''; // Clear will-change
                    multiplierText.style.backfaceVisibility = ''; // Clear backface-visibility
                    // Re-enable pulse animation (it uses transform: scale, which won't conflict now)
                    multiplierText.style.animation = 'multiplierPulse 1.5s ease-in-out infinite';
                }
            });
            
            requestAnimationFrame(resolve);
        });
    });
    
    // Small delay to ensure cleanup is complete
    await sleep(20); // Optimized: Reduced delay
    
    // Final check: ensure all symbols are properly positioned
    await new Promise(resolve => {
        requestAnimationFrame(() => {
            document.querySelectorAll('.cell').forEach(cell => {
                // Get only the new symbol (not old ones)
                const imgs = Array.from(cell.querySelectorAll('img'));
                const newImg = imgs.find(img => img.style.zIndex !== '1') || imgs[0];
                
                // Remove any remaining old symbols
                imgs.forEach(img => {
                    if (img.style.zIndex === '1') {
                        img.remove();
                    }
                });
                
                if (newImg) {
                    // Ensure symbol is at final position and visible
                    newImg.style.opacity = '1';
                    newImg.style.filter = 'none';
                    newImg.style.transform = 'translate3d(0, 0%, 0) scale(2.5)';
                    newImg.style.zIndex = '';
                    newImg.style.pointerEvents = '';
                } else {
                    // If no image, re-render this cell (shouldn't happen)
                    const row = parseInt(cell.getAttribute('data-row'));
                    const col = parseInt(cell.getAttribute('data-col'));
                    if (gameState.grid[row] && gameState.grid[row][col]) {
                        cell.innerHTML = '';
                        const newImg = document.createElement('img');
                        newImg.src = gameState.grid[row][col];
                        newImg.alt = 'Symbol';
                        newImg.style.transform = 'scale(2.5)';
                        cell.appendChild(newImg);
                    }
                }
            });
            
            requestAnimationFrame(resolve);
        });
    });
    
    await sleep(100); // Optimized: Brief pause before checking wins
    
    let totalWin = 0;
    let hasWins = true;
    let tumbleCount = 0;
    const maxTumbles = 20; // Prevent infinite loops (Sweet Bonanza has no limit but we set a safety limit)
    
    // TUMBLE FEATURE: Continue until no more wins
    while (hasWins && tumbleCount < maxTumbles) {
        await sleep(300); // Optimized: Reduced initial delay for faster flow
        
        const winningSymbols = findWinningSymbols();
        console.log(`Tumble ${tumbleCount + 1}: Found ${Object.keys(winningSymbols).length} winning symbol types`);
        
        if (Object.keys(winningSymbols).length > 0) {
            // Log winning details
            Object.keys(winningSymbols).forEach(symbol => {
                const winInfo = winningSymbols[symbol];
                console.log(`${symbol}: ${winInfo.count} symbols (tier ${winInfo.payoutTier}, ${winInfo.multiplier}x)`);
            });
            
            const winAmount = calculateWin(winningSymbols);
            console.log(`Win amount this tumble: ${winAmount}`);
            totalWin += winAmount;
            
            // Highlight, explode, and remove winning symbols
            const cellsToRemove = await removeWinningSymbols(winningSymbols);
            
            // Small pause before cascade for smooth transition
            await sleep(50); // Optimized: Reduced delay
            
            // Remove winning symbols and cascade
            await cascadeSymbols(cellsToRemove);
            
            // Clean up animation classes smoothly
            await new Promise(resolve => {
                requestAnimationFrame(() => {
                    document.querySelectorAll('.cell').forEach(cell => {
                        cell.classList.remove('cascading', 'landing', 'removing');
                    });
                    requestAnimationFrame(resolve);
                });
            });
            
            // Small pause to see the result before next check
            await sleep(250); // Optimized: Reduced delay
            
            // Small shake for each tumble (smooth)
            shakeGrid();
            await sleep(50); // Optimized: Reduced delay // Let shake animation start
            
            tumbleCount++;
        } else {
            hasWins = false;
        }
    }
    
    console.log(`Total win: ${totalWin} (after ${tumbleCount} tumbles)`);
    console.log(`Balance before win: ${gameState.balance}`);
    
    // Calculate total multiplier from all multiplier symbols on screen (only in freespins)
    let totalMultiplier = 0;
    if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
        // Sum all multiplier values from grid
        for (let row = 0; row < GRID_ROWS; row++) {
            for (let col = 0; col < GRID_COLS; col++) {
                if (gameState.grid[row][col] === MULTIPLIER_SYMBOL) {
                    const multiplierKey = `${row}-${col}`;
                    const multiplierValue = gameState.multiplierValues[multiplierKey];
                    if (multiplierValue) {
                        totalMultiplier += multiplierValue;
                        console.log(`Multiplier found at [${row},${col}]: ${multiplierValue}x (Total: ${totalMultiplier}x)`);
                    }
                }
            }
        }
        
        // Apply multiplier to win (if any multipliers exist)
        if (totalMultiplier > 0) {
            const winBeforeMultiplier = totalWin;
            totalWin = Math.floor(totalWin * totalMultiplier);
            console.log(`Multiplier applied: ${winBeforeMultiplier} × ${totalMultiplier} = ${totalWin}`);
        }
        
        // Clear multiplier values after applying (end of tumble process)
        gameState.multiplierValues = {};
    }
    
    // Update RTP tracker (only for paid spins)
    if (!gameState.isFreeSpinMode && gameState.freeSpins === 0) {
        rtpTracker.totalWagered += gameState.bet;
        rtpTracker.totalWon += totalWin;
        rtpTracker.spinCount++;
    }
    
    // Update game state (all wins added after all tumbles complete)
    gameState.lastWin = totalWin;
    if (totalWin > 0) {
        gameState.totalWin += totalWin;
        gameState.balance += totalWin;
        
        // Track freespin session win
        if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
            gameState.freespinSessionWin += totalWin;
        }
        
        // Show win animation with effects
        if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
            showWinAnimation(totalWin, true); // Show freespin indicator
        } else {
            showWinAnimation(totalWin);
        }
        
        // Big shake for significant wins
        if (totalWin >= gameState.bet * 10) {
            shakeGrid();
        }
        
        // Confetti for big wins
        createConfetti(totalWin);
        
        console.log(`Balance updated: ${gameState.balance} (added ${totalWin})`);
    } else {
        console.log('No win this spin');
    }
    
    // Check for scatter wins to trigger freespins (can retrigger during freespins)
    const scatterCount = countScatterSymbols();
    if (scatterCount >= 4) {
        const awardedSpins = scatterCount === 4 ? 10 : scatterCount === 5 ? 15 : 20;
        gameState.freeSpins += awardedSpins;
        const wasInFreeSpinMode = gameState.isFreeSpinMode;
        if (!gameState.isFreeSpinMode) {
            gameState.isFreeSpinMode = true;
            gameState.freespinSessionWin = 0; // Reset freespin session win when starting new session
        }
        showFreespinNotification(awardedSpins);
        console.log(`Scatter retrigger! +${awardedSpins} freespins (Total: ${gameState.freeSpins})`);
        
        // Auto-start freespins if not already auto-spinning
        // Wait for notification to finish, then start auto-spin
        if (!gameState.isAutoSpinning) {
            setTimeout(() => {
                if (gameState.freeSpins > 0 && !gameState.isAutoSpinning) {
                    startAutoSpinFreespins();
                }
            }, 3500); // Wait for notification animation (3 seconds)
        }
    }
    
    // End freespin mode if no more freespins
    if (gameState.freeSpins === 0 && gameState.isFreeSpinMode) {
        const sessionWin = gameState.freespinSessionWin;
        gameState.isFreeSpinMode = false;
        gameState.freeSpinMultiplier = 1;
        gameState.isAutoSpinning = false; // Stop auto-spin when freespins end
        showFreespinEndNotification(sessionWin);
        gameState.freespinSessionWin = 0; // Reset after showing notification
    }
    
    // Adjust RTP dynamically (only for paid spins)
    if (!gameState.isFreeSpinMode && gameState.freeSpins === 0) {
        adjustRTP();
    }
    
    // Force UI update
    updateUI();
    console.log(`UI updated - Balance: ${gameState.balance}, Last Win: ${gameState.lastWin}, Total Win: ${gameState.totalWin}`);
    console.log(`Freespins: ${gameState.freeSpins}, Mode: ${gameState.isFreeSpinMode}`);
    if (!gameState.isFreeSpinMode && gameState.freeSpins === 0) {
        console.log(`Current RTP: ${rtpTracker.currentRTP.toFixed(2)}% (${rtpTracker.spinCount} spins)`);
    }
    
    spinBtn.classList.remove('spinning');
    spinBtn.disabled = false;
    gameState.isSpinning = false;
    
    // Auto-spin will continue automatically if isAutoSpinning is true
    // The startAutoSpinFreespins loop will handle the next spin
}

// Count scatter symbols on grid
function countScatterSymbols() {
    let count = 0;
    for (let row = 0; row < GRID_ROWS; row++) {
        for (let col = 0; col < GRID_COLS; col++) {
            if (gameState.grid[row][col] === SCATTER_SYMBOL) {
                count++;
            }
        }
    }
    return count;
}

// Show freespin end notification with beautiful UI
function showFreespinEndNotification(sessionWin = 0) {
    const modal = document.getElementById('freespinEndNotificationModal');
    const totalWinEl = document.getElementById('totalFreespinWin');
    const closeBtn = document.getElementById('closeFreespinEndBtn');
    
    if (!modal || !totalWinEl) return;
    
    const formatCurrency = (amount) => {
        return amount.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };
    
    // Use session win if provided, otherwise use lastWin
    const displayWin = sessionWin > 0 ? sessionWin : gameState.lastWin;
    totalWinEl.textContent = formatCurrency(displayWin) + ' ₺';
    
    // Remove any existing classes
    modal.classList.remove('show', 'hiding');
    
    // Reset totalWinEl to 0 for counting animation
    const initialText = totalWinEl.textContent;
    totalWinEl.textContent = '0,00 ₺';
    
    // Show modal
    requestAnimationFrame(() => {
        modal.classList.add('show');
        createNotificationParticles(modal);
        
        // Animate win amount counting up
        animateNotificationAmount(totalWinEl, displayWin, 1000);
    });
    
    // Close button handler
    if (closeBtn) {
        // Remove any existing handlers
        const newCloseBtn = closeBtn.cloneNode(true);
        closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);
        
        newCloseBtn.addEventListener('click', () => {
            modal.classList.add('hiding');
            setTimeout(() => {
                modal.classList.remove('show', 'hiding');
            }, 500);
        });
    }
    
    // Auto-close after 6 seconds
    setTimeout(() => {
        if (modal.classList.contains('show')) {
            modal.classList.add('hiding');
            setTimeout(() => {
                modal.classList.remove('show', 'hiding');
            }, 500);
        }
    }, 6000);
}

// Animate notification amount counting up
function animateNotificationAmount(element, targetAmount, duration) {
    const startAmount = 0;
    const startTime = performance.now();
    const formatCurrency = (amount) => {
        return amount.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };
    const formattedTarget = formatCurrency(targetAmount);
    
    function updateAmount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth counting
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentAmount = Math.floor(startAmount + (targetAmount - startAmount) * easeOut);
        const formattedCurrent = formatCurrency(currentAmount);
        
        element.textContent = formattedCurrent + ' ₺';
        
        if (progress < 1) {
            requestAnimationFrame(updateAmount);
        } else {
            // Ensure final value is exact
            element.textContent = formattedTarget + ' ₺';
        }
    }
    
    requestAnimationFrame(updateAmount);
}

// Show win animation with enhanced effects
function showWinAnimation(amount, isFreeSpin = false) {
    const winAnimation = document.getElementById('winAnimation');
    const winAmountEl = document.getElementById('winAmount');
    const winSubtitleEl = document.getElementById('winSubtitle');
    
    if (!winAnimation || !winAmountEl || !winSubtitleEl) return;
    
    // Remove any existing classes
    winAnimation.classList.remove('show', 'hiding');
    
    // Set subtitle based on win type
    if (isFreeSpin && gameState.freeSpinMultiplier > 1) {
        winSubtitleEl.textContent = `FREESPIN - ${gameState.freeSpinMultiplier}x ÇARPAN!`;
    } else if (isFreeSpin) {
        winSubtitleEl.textContent = 'FREESPIN KAZANCI!';
    } else {
        winSubtitleEl.textContent = 'TEBRİKLER!';
    }
    
    // Reset amount to 0 for counting animation
    winAmountEl.textContent = '0';
    
    // Show animation
    requestAnimationFrame(() => {
        winAnimation.classList.add('show');
        
        // Animate number counting up
        animateWinAmount(winAmountEl, amount, 800);
        
        // Create additional particles
        createWinParticles(winAnimation);
    });
    
    // Hide after animation completes (2.5s display time)
    setTimeout(() => {
        winAnimation.classList.add('hiding');
        setTimeout(() => {
            winAnimation.classList.remove('show', 'hiding');
        }, 500); // Wait for fade out animation
    }, 2500);
}

// Animate win amount counting up
function animateWinAmount(element, targetAmount, duration) {
    const startAmount = 0;
    const startTime = performance.now();
    const formattedTarget = targetAmount.toLocaleString('tr-TR');
    
    function updateAmount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth counting
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentAmount = Math.floor(startAmount + (targetAmount - startAmount) * easeOut);
        const formattedCurrent = currentAmount.toLocaleString('tr-TR');
        
        element.textContent = formattedCurrent;
        
        if (progress < 1) {
            requestAnimationFrame(updateAmount);
        } else {
            // Ensure final value is exact
            element.textContent = formattedTarget;
        }
    }
    
    requestAnimationFrame(updateAmount);
}

// Create win particles effect
function createWinParticles(container) {
    const particlesContainer = container.querySelector('.win-particles');
    if (!particlesContainer) return;
    
    // Clear existing particles
    particlesContainer.innerHTML = '';
    
    // Create multiple particles
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'win-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 15 + 5}px;
            height: ${Math.random() * 15 + 5}px;
            background: radial-gradient(circle, 
                rgba(255, 255, 255, ${Math.random() * 0.5 + 0.5}) 0%, 
                rgba(255, 215, 0, ${Math.random() * 0.3 + 0.2}) 50%, 
                transparent 100%);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: winParticleFloat ${Math.random() * 2 + 2}s ease-in-out infinite;
            animation-delay: ${Math.random() * 1}s;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Update UI
function updateUI() {
    const balanceEl = document.getElementById('balance');
    const betEl = document.getElementById('bet');
    const lastWinEl = document.getElementById('lastWin');
    
    // Update mobile elements
    const balanceMobileEl = document.getElementById('balanceMobile');
    const betMobileEl = document.getElementById('betMobile');
    const lastWinMobileEl = document.getElementById('lastWinMobile');
    const freespinInfoEl = document.getElementById('freespinInfo');
    const freespinCountEl = document.getElementById('freespinCount');
    const buyFreespinBtn = document.getElementById('buyFreespinBtn');
    const buyFreespinPriceEl = document.getElementById('buyFreespinPrice');
    const spinBtn = document.getElementById('spinBtn');
    
    // Format numbers with Turkish locale (comma for decimal, dot for thousands)
    const formatCurrency = (amount) => {
        return amount.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };
    
    if (balanceEl) balanceEl.textContent = formatCurrency(gameState.balance) + ' ₺';
    if (betEl) betEl.textContent = formatCurrency(gameState.bet) + ' ₺';
    if (lastWinEl) lastWinEl.textContent = formatCurrency(gameState.lastWin) + ' ₺';
    
    // Update mobile elements
    if (balanceMobileEl) balanceMobileEl.textContent = formatCurrency(gameState.balance) + ' ₺';
    if (betMobileEl) betMobileEl.textContent = formatCurrency(gameState.bet) + ' ₺';
    if (lastWinMobileEl) lastWinMobileEl.textContent = formatCurrency(gameState.lastWin) + ' ₺';
    
    // Update buy freespin price (desktop)
    if (buyFreespinPriceEl) {
        const buyPrice = gameState.bet * 100;
        buyFreespinPriceEl.textContent = formatCurrency(buyPrice) + ' ₺';
    }
    
    // Update buy freespin price (mobile)
    const buyFreespinPriceMobileEl = document.getElementById('buyFreespinPriceMobile');
    if (buyFreespinPriceMobileEl) {
        const buyPrice = gameState.bet * 100;
        buyFreespinPriceMobileEl.textContent = formatCurrency(buyPrice) + ' ₺';
    }
    
    // Update buy freespin button (desktop)
    if (buyFreespinBtn && buyFreespinPriceEl) {
        const buyPrice = gameState.bet * 100; // 100x bet for 10 freespins
        buyFreespinPriceEl.textContent = formatCurrency(buyPrice) + ' ₺';
        
        if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
            buyFreespinBtn.classList.add('disabled');
            buyFreespinBtn.style.opacity = '0.6';
            buyFreespinBtn.style.cursor = 'not-allowed';
        } else {
            if (gameState.balance < buyPrice || gameState.isSpinning) {
                buyFreespinBtn.classList.add('disabled');
                buyFreespinBtn.style.opacity = '0.6';
                buyFreespinBtn.style.cursor = 'not-allowed';
            } else {
                buyFreespinBtn.classList.remove('disabled');
                buyFreespinBtn.style.opacity = '1';
                buyFreespinBtn.style.cursor = 'pointer';
            }
        }
    }
    
    // Update buy freespin button (mobile)
    const buyFreespinBtnMobile = document.getElementById('buyFreespinBtnMobile');
    if (buyFreespinBtnMobile) {
        const buyPrice = gameState.bet * 100;
        if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
            buyFreespinBtnMobile.classList.add('disabled');
            buyFreespinBtnMobile.style.opacity = '0.5';
        } else {
            buyFreespinBtnMobile.classList.remove('disabled');
            if (gameState.balance < buyPrice || gameState.isSpinning) {
                buyFreespinBtnMobile.style.opacity = '0.5';
            } else {
                buyFreespinBtnMobile.style.opacity = '1';
            }
        }
    }
    
    // Update freespin info
    if (freespinInfoEl && freespinCountEl) {
        if (gameState.freeSpins > 0) {
            freespinInfoEl.style.display = 'block';
            freespinCountEl.textContent = gameState.freeSpins;
        } else {
            freespinInfoEl.style.display = 'none';
        }
    }
    
    // Update spin button (desktop) - no text change needed for new design, just disable/enable
    if (spinBtn) {
        if (gameState.isAutoSpinning) {
            spinBtn.disabled = false; // Allow stopping
        } else if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
            spinBtn.disabled = gameState.isSpinning;
        } else {
            spinBtn.disabled = gameState.isSpinning || gameState.balance < gameState.bet;
        }
    }
    
    // Update spin button (mobile)
    const spinBtnMobile = document.querySelector('.spin-button-mobile');
    if (spinBtnMobile) {
        if (gameState.isAutoSpinning) {
            spinBtnMobile.disabled = false; // Allow stopping
        } else if (gameState.isFreeSpinMode || gameState.freeSpins > 0) {
            spinBtnMobile.disabled = gameState.isSpinning;
        } else {
            spinBtnMobile.disabled = gameState.isSpinning || gameState.balance < gameState.bet;
        }
    }
}

// Buy freespins function
function buyFreespins() {
    if (gameState.isSpinning || gameState.isFreeSpinMode || gameState.freeSpins > 0) {
        return;
    }
    
    const buyPrice = gameState.bet * 100; // 100x bet for 10 freespins
    const freespinAmount = 10;
    
    if (gameState.balance < buyPrice) {
        alert(`Yetersiz bakiye! Freespin satın almak için ${buyPrice}₺ gerekli.`);
        return;
    }
    
    // Confirm purchase
    const confirmed = confirm(`${freespinAmount} freespin satın almak istiyor musunuz? Fiyat: ${buyPrice}₺`);
    if (!confirmed) {
        return;
    }
    
    gameState.balance -= buyPrice;
    gameState.freeSpins = freespinAmount;
    gameState.isFreeSpinMode = true;
    gameState.freeSpinMultiplier = 1;
    gameState.freespinSessionWin = 0; // Reset freespin session win
    
    updateUI();
    showFreespinNotification(freespinAmount);
    
    // Start auto-spinning freespins
    setTimeout(() => {
        startAutoSpinFreespins();
    }, 3500); // Wait for notification to finish (3 seconds)
}

// Start auto-spinning freespins
async function startAutoSpinFreespins() {
    if (gameState.isAutoSpinning) {
        return;
    }
    
    // Check if we have freespins to spin
    if (gameState.freeSpins === 0 && !gameState.isFreeSpinMode) {
        console.log('No freespins to auto-spin');
        return;
    }
    
    gameState.isAutoSpinning = true;
    updateUI();
    console.log(`Auto-spin freespins started (${gameState.freeSpins} remaining)`);
    
    // Auto-spin all remaining freespins
    while ((gameState.freeSpins > 0 || gameState.isFreeSpinMode) && gameState.isAutoSpinning) {
        // Wait if currently spinning (shouldn't happen, but safety check)
        while (gameState.isSpinning && gameState.isAutoSpinning) {
            await sleep(50); // Optimized: Reduced delay
        }
        
        // Stop if auto-spin was disabled
        if (!gameState.isAutoSpinning) {
            break;
        }
        
        // Check if we still have freespins
        if (gameState.freeSpins === 0 && !gameState.isFreeSpinMode) {
            break;
        }
        
        // Trigger spin - this will handle freespin deduction and all animations
        await spin();
        
        // Wait for spin to fully complete (including all animations)
        while (gameState.isSpinning && gameState.isAutoSpinning) {
            await sleep(50); // Optimized: Reduced delay
        }
        
        // Small delay before next spin for smooth experience
        if ((gameState.freeSpins > 0 || gameState.isFreeSpinMode) && gameState.isAutoSpinning) {
            await sleep(800); // Optimized: Reduced delay between auto spins (0.8s)
        }
    }
    
    // Auto-spin finished
    gameState.isAutoSpinning = false;
    updateUI();
    console.log('Auto-spin freespins completed');
}

// Stop auto-spinning
function stopAutoSpinFreespins() {
    gameState.isAutoSpinning = false;
    if (gameState.autoSpinTimeout) {
        clearTimeout(gameState.autoSpinTimeout);
        gameState.autoSpinTimeout = null;
    }
    updateUI();
}

// Show freespin notification with beautiful UI
function showFreespinNotification(count) {
    const modal = document.getElementById('freespinNotificationModal');
    const countNumberEl = document.getElementById('freespinCountNumber');
    
    if (!modal || !countNumberEl) return;
    
    // Remove any existing classes
    modal.classList.remove('show', 'hiding');
    
    // Reset count to 0 for animation
    countNumberEl.textContent = '0';
    
    // Show modal
    requestAnimationFrame(() => {
        modal.classList.add('show');
        
        // Animate count number
        animateFreespinCount(countNumberEl, count, 800);
        
        // Create particles
        createNotificationParticles(modal);
    });
    
    // Auto-hide after 3 seconds (before freespins start)
    setTimeout(() => {
        modal.classList.add('hiding');
        setTimeout(() => {
            modal.classList.remove('show', 'hiding');
        }, 500);
    }, 3000);
}

// Animate freespin count number
function animateFreespinCount(element, targetCount, duration) {
    const startCount = 0;
    const startTime = performance.now();
    
    function updateCount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function for smooth counting
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentCount = Math.floor(startCount + (targetCount - startCount) * easeOut);
        
        element.textContent = currentCount.toString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCount);
        } else {
            // Ensure final value is exact
            element.textContent = targetCount.toString();
        }
    }
    
    requestAnimationFrame(updateCount);
}

// Create notification particles
function createNotificationParticles(container) {
    const particlesContainer = container.querySelector('.notification-particles');
    if (!particlesContainer) return;
    
    // Clear existing particles
    particlesContainer.innerHTML = '';
    
    // Animation variants
    const animations = ['notificationParticleFloat', 'notificationParticleFloat2', 'notificationParticleFloat3'];
    
    // Create multiple particles
    const particleCount = 15;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 12 + 4;
        const opacity1 = Math.random() * 0.5 + 0.5;
        const opacity2 = Math.random() * 0.3 + 0.2;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const duration = Math.random() * 2 + 2;
        const delay = Math.random() * 1;
        const animation = animations[Math.floor(Math.random() * animations.length)];
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, 
                rgba(255, 255, 255, ${opacity1}) 0%, 
                rgba(255, 215, 0, ${opacity2}) 50%, 
                transparent 100%);
            border-radius: 50%;
            left: ${left}%;
            top: ${top}%;
            animation: ${animation} ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
            pointer-events: none;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Update time display
function updateTimeDisplay() {
    const timeDisplayEl = document.getElementById('timeDisplay');
    if (timeDisplayEl) {
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        timeDisplayEl.textContent = `${hours}:${minutes}`;
    }
}

// Setup event listeners
function setupEventListeners() {
    // Update time display every minute
    updateTimeDisplay();
    setInterval(updateTimeDisplay, 60000);
    
    // Spin button handlers (desktop and mobile)
    const spinBtn = document.getElementById('spinBtn');
    const spinBtnMobile = document.querySelector('.spin-button-mobile');
    
    const handleSpin = () => {
        // If auto-spinning, allow stopping
        if (gameState.isAutoSpinning) {
            stopAutoSpinFreespins();
            return;
        }
        
        // If in freespin mode and not auto-spinning, start auto-spin
        if ((gameState.isFreeSpinMode || gameState.freeSpins > 0) && !gameState.isAutoSpinning && !gameState.isSpinning) {
            startAutoSpinFreespins();
        } else if (!gameState.isFreeSpinMode && gameState.freeSpins === 0) {
            // Normal spin
            spin();
        }
    };
    
    if (spinBtn) {
        spinBtn.addEventListener('click', handleSpin);
    }
    if (spinBtnMobile) {
        spinBtnMobile.addEventListener('click', handleSpin);
    }
    
    // Bet control buttons (desktop and mobile)
    const decreaseBet = document.getElementById('decreaseBet');
    const increaseBet = document.getElementById('increaseBet');
    
    if (decreaseBet) {
        decreaseBet.addEventListener('click', () => {
            if (gameState.isSpinning) return;
            if (gameState.bet > MIN_BET) {
                gameState.bet = Math.max(gameState.bet - BET_STEP, MIN_BET);
                updateUI();
            }
        });
    }
    
    if (increaseBet) {
        increaseBet.addEventListener('click', () => {
            if (gameState.isSpinning) return;
            if (gameState.bet < MAX_BET) {
                gameState.bet = Math.min(gameState.bet + BET_STEP, MAX_BET);
                updateUI();
            }
        });
    }
    
    // Mobile bet controls
    if (decreaseBetMobile) {
        decreaseBetMobile.addEventListener('click', () => {
            if (gameState.isSpinning) return;
            if (gameState.bet > MIN_BET) {
                gameState.bet = Math.max(gameState.bet - BET_STEP, MIN_BET);
                updateUI();
            }
        });
    }
    
    if (increaseBetMobile) {
        increaseBetMobile.addEventListener('click', () => {
            if (gameState.isSpinning) return;
            if (gameState.bet < MAX_BET) {
                gameState.bet = Math.min(gameState.bet + BET_STEP, MAX_BET);
                updateUI();
            }
        });
    }
    
    if (spinBtnMobile) {
        spinBtnMobile.addEventListener('click', handleSpin);
    }
    
    // Buy freespin button (desktop)
    const buyFreespinBtn = document.getElementById('buyFreespinBtn');
    if (buyFreespinBtn) {
        buyFreespinBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!buyFreespinBtn.classList.contains('disabled')) {
                buyFreespins();
            }
        });
    }
    
    // Double win toggle button (desktop)
    const doubleWinToggleBtn = document.getElementById('doubleWinToggleBtn');
    if (doubleWinToggleBtn) {
        doubleWinToggleBtn.addEventListener('click', () => {
            // Placeholder for double win toggle functionality
            const toggleStatus = document.getElementById('toggleStatus');
            if (toggleStatus) {
                const isActive = doubleWinToggleBtn.classList.contains('active');
                if (isActive) {
                    doubleWinToggleBtn.classList.remove('active');
                    toggleStatus.textContent = 'KAPALI';
                } else {
                    doubleWinToggleBtn.classList.add('active');
                    toggleStatus.textContent = 'AÇIK';
                }
            }
        });
    }
    
    // Buy freespin button (mobile)
    const buyFreespinBtnMobile = document.getElementById('buyFreespinBtnMobile');
    if (buyFreespinBtnMobile) {
        buyFreespinBtnMobile.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!buyFreespinBtnMobile.classList.contains('disabled')) {
                buyFreespins();
            }
        });
    }
    
    // Double win toggle button (mobile) - placeholder for future feature
    const doubleWinToggleBtnMobile = document.getElementById('doubleWinToggleBtnMobile');
    if (doubleWinToggleBtnMobile) {
        doubleWinToggleBtnMobile.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const toggleStatusEl = document.getElementById('toggleStatusMobile');
            if (doubleWinToggleBtnMobile.classList.contains('active')) {
                doubleWinToggleBtnMobile.classList.remove('active');
                if (toggleStatusEl) {
                    toggleStatusEl.textContent = 'KAPALI';
                }
                // TODO: Disable double win feature
                console.log('Double win feature disabled');
            } else {
                doubleWinToggleBtnMobile.classList.add('active');
                if (toggleStatusEl) {
                    toggleStatusEl.textContent = 'AÇIK';
                }
                // TODO: Enable double win feature
                console.log('Double win feature enabled');
            }
        });
    }
    
    // Test button - creates a guaranteed winning grid
    const testBtn = document.getElementById('testBtn');
    if (testBtn) {
        testBtn.addEventListener('click', () => {
            if (gameState.isSpinning) return;
            
            // Create a grid with a guaranteed win (12 of same symbol)
            gameState.grid = [];
            const testSymbol = '5.png'; // Red Heart - highest value symbol
            
            // Fill with same symbol to create a win
            for (let row = 0; row < GRID_ROWS; row++) {
                gameState.grid[row] = [];
                for (let col = 0; col < GRID_COLS; col++) {
                    if (row < 2 && col < 6) {
                        // First 2 rows all same symbol (12 symbols)
                        gameState.grid[row][col] = testSymbol;
                    } else {
                        gameState.grid[row][col] = getRandomSymbol();
                    }
                }
            }
            
            renderGrid();
            
            // Check for wins
            const winningSymbols = findWinningSymbols();
            console.log('Test: Found winning symbols:', Object.keys(winningSymbols).length);
            Object.keys(winningSymbols).forEach(symbol => {
                const winInfo = winningSymbols[symbol];
                console.log(`Test ${symbol}: ${winInfo.count} symbols (${winInfo.multiplier}x)`);
            });
            
            // Calculate and apply win
            if (Object.keys(winningSymbols).length > 0) {
                const winAmount = calculateWin(winningSymbols);
                gameState.lastWin = winAmount;
                gameState.totalWin += winAmount;
                gameState.balance += winAmount;
                showWinAnimation(winAmount);
                updateUI();
                console.log(`Test: Win amount: ${winAmount}`);
            }
        });
    }
    
    // RTP calculation button
    const rtpBtn = document.getElementById('rtpBtn');
    if (rtpBtn) {
        rtpBtn.addEventListener('click', () => {
            if (gameState.isSpinning) return;
            rtpBtn.disabled = true;
            rtpBtn.textContent = '⏳ Hesaplanıyor...';
            
            // Run RTP calculation asynchronously to not block UI
            setTimeout(() => {
                const rtp = calculateRTP(50000); // Calculate over 50k spins for accuracy
                rtpBtn.disabled = false;
                rtpBtn.textContent = `📊 RTP: ${rtp.toFixed(2)}%`;
                
                // Reset button text after 5 seconds
                setTimeout(() => {
                    rtpBtn.textContent = '📊 RTP Hesapla';
                }, 5000);
            }, 100);
        });
    }
    
    // Disable bet buttons during spin
    const betButtons = document.querySelectorAll('.bet-button');
    betButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (gameState.isSpinning) {
                this.disabled = true;
                setTimeout(() => {
                    this.disabled = false;
                }, 100);
            }
        });
    });
}

// Utility function
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Initialize game when page loads
window.addEventListener('DOMContentLoaded', initGame);

