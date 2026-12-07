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
