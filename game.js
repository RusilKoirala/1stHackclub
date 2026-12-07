// btw i use prettier it does my formatting so it looks cleannn :)

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let width, height;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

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
  } else {
    x = -margin;
  }

  const targetX = width / 2 + (Math.random() - 0.5) * width * 0.5;
  const targetY = height / 2 + (Math.random() - 0.5) * height * 0.5;

  const angle = Math.atan2(targetY - y, targetX - x);

  planes.push({
    x,
    y,
    angle,
  });
}

function updatePlanes(dt) {
  // aw yes some math and yes i know what dt is i have made games in unity and godot
  for (const p of planes) {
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

let lastTime = performance.now();
let spawnTimer = 0;
const SPAWN_EVEERYY = 4;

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

  for (const p of planes) drawPlane(p);

  requestAnimationFrame(loop);
}

spawnPlane();
requestAnimationFrame(loop);
