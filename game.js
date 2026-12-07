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
