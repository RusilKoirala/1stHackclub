// btw i use prettier it does my formatting so it looks cleannn :)

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let width, height;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

// just making a runway in middle for funnn yayyyy
const runway = {
  length: 220,
  w: 36,
  angle: -0.3,
};

function drawRunway() {
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(runway.angle);
  ctx.fillStyle = "#000000";
  ctx.fillRect(-runway.length / 2, -runway.w / 2, runway.length, runway.w);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(-runway.length / 2 + 10, 0);
  ctx.lineTo(runway.length / 2 - 10, 0);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#56f08f";
  ctx.fillRect(-runway.length / 2, -runway.w / 2, 6, runway.w);
  ctx.restore();
}

// backgroundd time babyyy

function drawBackground() {
  ctx.fillStyle = "#040806";

  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(74,222,128,0.08)";

  ctx.lineWidth = 1;

  for (let r = 100; r < Math.max(width, height); r += 100) {
    ctx.beginPath();

    ctx.arc(width / 2, height / 2, r, 0, Math.PI * 2);

    ctx.stroke();
  }
}

// adding planee

let planes = [];

const PLANE_SPEED = 40;
const PLANE_SIZE = 14;
const TURN_SPEED = 3;

function spawnPlane() {
  const side = Math.floor(Math.random() * 4);
  let x, y;
  const margin = 30;

  if (side === 0) {
    x = Math.random() * width;
    y = -margin;
  } else if (side === 1) {
    x = width + margin;
    y = Math.random() * height;
  } else if (side === 2) {
    x = Math.random() * width;
    y = height + margin;
  } else {
    x = -margin;
    y = Math.random() * height;
  }

  const targetX = width / 2 + (Math.random() - 0.5) * width * 0.5;
  const targetY = height / 2 + (Math.random() - 0.5) * height * 0.5;

  const angle = Math.atan2(targetY - y, targetX - x);

  planes.push({
    x,
    y,
    angle,
    path: [],
  });
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function updatePlanes(dt) {
  // aw yes some math and yes i know what dt is i have made games in unity and godot
  for (const p of planes) {
    if (p.path.length > 0) {
      const target = p.path[0];
      const dx = target.x - p.x;
      const dy = target.y - p.y;

      if (Math.hypot(dx, dy) < 8) {
        p.path.shift();
      } else {
        const wanted = Math.atan2(dy, dx);
        const diff = wrapAngle(wanted - p.angle);
        const maxTurn = TURN_SPEED * dt;

        if (Math.abs(diff) < maxTurn) p.angle = wanted;
        else p.angle += Math.sign(diff) * maxTurn;
      }
    }
    p.x += Math.cos(p.angle) * PLANE_SPEED * dt;
    p.y += Math.sin(p.angle) * PLANE_SPEED * dt;
  }

  // looks complex YESS but its soo simpllee just checking iff height, height not beyond 100 omgg
  planes = planes.filter(
    (p) => p.x > -100 && p.x < width + 100 && p.y > -100 && p.y < height + 100,
  );
}

function drawPlane(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);

  ctx.fillStyle = "#facc15";
  ctx.beginPath();
  ctx.moveTo(PLANE_SIZE, 0);
  ctx.lineTo(-PLANE_SIZE * 0.7, -PLANE_SIZE * 0.6);
  ctx.lineTo(-PLANE_SIZE * 0.4, 0);
  ctx.lineTo(-PLANE_SIZE * 0.7, PLANE_SIZE * 0.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPath(p) {
  if (p.path.length === 0) return;

  ctx.strokeStyle = "rgba(250,204,21,0.5)";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
  for (const pt of p.path) ctx.lineTo(pt.x, pt.y);
  ctx.stroke();
  ctx.setLineDash([]);
}

// taking inputtt
let drawingPlane = null;
const GRAB_RADIUS = 30;
const MIN_POINT_GAP = 10;

function findPlaneAt(x, y) {
  let closest = null;
  let closestDist = GRAB_RADIUS;

  for (const p of planes) {
    const d = Math.hypot(p.x - x, p.y - y);
    if (d < closestDist) {
      closest = p;
      closestDist = d;
    }
  }
  return closest;
}

canvas.addEventListener("pointerdown", (e) => {
  const p = findPlaneAt(e.clientX, e.clientY);
  if (p) {
    drawingPlane = p;
    p.path = [];
  }
});

canvas.addEventListener("pointermove", (e) => {
  if (!drawingPlane) return;

  const path = drawingPlane.path;
  const last = path.length > 0 ? path[path.length - 1] : drawingPlane;
  if (Math.hypot(e.clientX - last.x, e.clientY - last.y) > MIN_POINT_GAP) {
    path.push({
      x: e.clientX,
      y: e.clientY,
    });
  }
});

function stopDrawing() {
  drawingPlane = null;
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("pointerleave", stopDrawing);

let lastTime = performance.now();
let spawnTimer = 0;
const SPAWN_EVEERYY = 4;

let score = 0;
let gameOver = false;
let popups = [];

const DANGEr_DIST = 60;
const CRASH_DIST = 20;
const LAND_DiST = 20;

function getLandingPoint() {
  return {
    x: width / 2 + Math.cos(runway.angle) * (-runway.length / 2),
    y: height / 2 + Math.sin(runway.angle) * (-runway.length / 2),
  };
}

function checkLandings() {
  const land = getLandingPoint();
  planes = planes.filter((p) => {
    const d = Math.hypot(p.x - land.x, p.y - land.y);

    const facing = Math.abs(wrapAngle(p.angle - runway.angle));

    if (d < LAND_DiST && facing < 0.7) {
      score++;
      popups.push({
        x: p.x,
        y: p.y,
        life: 1,
      });
    }

    return true;
  });
}

function loop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.1);
  lastTime = now;

  spawnTimer += dt;

  if (spawnTimer >= SPAWN_EVEERYY) {
    spawnTimer = 0;
    spawnPlane();
  }

  updatePlanes(dt);

  drawBackground();
  drawRunway();

  for (const p of planes) drawPath(p);
  for (const p of planes) drawPlane(p);

  requestAnimationFrame(loop);
}

spawnPlane();
requestAnimationFrame(loop);
