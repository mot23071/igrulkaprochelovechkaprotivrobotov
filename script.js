// ========================================================
// [COMMENTED] GENERAL GAME SETUP (Images, Controls, Player)
// ========================================================
/*
const canvas = ...
const player = ...
...
*/

// ========================================================
// ACTIVE CODE: LEVEL 5 INITIALIZATION
// ========================================================
// Replace your existing initLevel(level) logic with this:

function initLevel(level) {
    // [COMMENTED] Resetting variables for lower levels...
    /* platforms = []; enemies = []; ... */

    // ===== LEVEL 5: BOSS ARENA =====
    if (level === 5) {
        levelWidth = 2400;

        // Ground floor
        platforms.push({ x: 0, y: canvas.height - 60, w: levelWidth, h: 60 });

        // Left Side Climbing Stairs
        platforms.push({ x: 200, y: canvas.height - 220, w: 250, h: 20 });
        platforms.push({ x: 400, y: canvas.height - 380, w: 250, h: 20 });
        
        // Center High Platform (Sniper Spot)
        platforms.push({ x: 900, y: canvas.height - 480, w: 600, h: 20 });

        // Right Side Climbing Stairs
        platforms.push({ x: 1750, y: canvas.height - 380, w: 250, h: 20 });
        platforms.push({ x: 1950, y: canvas.height - 220, w: 250, h: 20 });

        boss = {
            x: 1600,
            y: canvas.height - 280,
            w: 180,
            h: 220,
            hp: 1200,
            maxHp: 1200,
            dir: -1,
            speed: 3,
            attackTimer: 0
        };

        // Portal sits on the top-center platform
        portal.x = 1170;
        portal.y = canvas.height - 570; 
        portal.active = false; // Hidden until boss dies
    }
}

// ========================================================
// ACTIVE CODE: BOSS AI SYSTEM
// ========================================================

function updateBoss() {
    if (!boss) return;

    // Boss looks at player
    boss.dir = player.x > boss.x ? 1 : -1;

    // ENRAGE MECHANIC: Boss gets faster/deadlier at < 50% Health
    const isEnraged = boss.hp < (boss.maxHp / 2);
    const currentSpeed = isEnraged ? boss.speed * 1.6 : boss.speed;
    const attackCooldown = isEnraged ? 18 : 40; 

    // Movement
    boss.x += boss.dir * currentSpeed;

    // Shooting Logic
    boss.attackTimer++;
    if (boss.attackTimer > attackCooldown) {
        bullets.push({
            x: boss.dir === 1 ? boss.x + boss.w : boss.x,
            y: boss.y + boss.h / 3,
            vx: boss.dir * (isEnraged ? 14 : 9),
            vy: 0
        });
        boss.attackTimer = 0;
    }

    // Checking Player Melee Hits on Boss
    if (player.isAttacking) {
        const hitRange = 90;
        const attackX = player.dir === 1 ? player.x + player.w : player.x - hitRange;
        if (
            attackX < boss.x + boss.w &&
            attackX + hitRange > boss.x &&
            player.y < boss.y + boss.h &&
            player.y + player.h > boss.y
        ) {
            boss.hp -= isEnraged ? 3 : 5; // Boss has more armor when enraged
        }
    }

    // Checking Player Bullet Hits on Boss
    for (let i = playerBullets.length - 1; i >= 0; i--) {
        let pb = playerBullets[i];
        if (
            pb.x < boss.x + boss.w &&
            pb.x + 12 > boss.x &&
            pb.y < boss.y + boss.h &&
            pb.y + 6 > boss.y
        ) {
            boss.hp -= 15;
            playerBullets.splice(i, 1);
        }
    }

    // Death Logic
    if (boss.hp <= 0) {
        boss = null;
        portal.active = true; // Open the portal to finish the game
    }
}

// ========================================================
// [COMMENTED] UPDATE LOOP & DRAWING
// ========================================================
/*
function update() {
    ...
    if (currentLevel === 5) updateBoss();
    ...
}
function draw() { ... }
*/