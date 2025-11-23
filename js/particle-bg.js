let parentDiv;
const Particles = [];
let time = 0;

const deg = a => Math.PI / 180 * a;
const rand = (v1, v2) => Math.floor(v1 + Math.random() * (v2 - v1));

const opt = {
  particles: 600,
  noiseScale: 0.009,
  angle: deg(-90),
  h1: rand(0, 360),
  h2: rand(0, 360),
  s1: rand(20, 90),
  s2: rand(20, 90),
  l1: rand(30, 80),
  l2: rand(30, 80),
  strokeWeight: 1.2,
  tail: 82,
};

document.addEventListener("DOMContentLoaded", () => {
  parentDiv = document.getElementById("coverImageContainer");
});

document.body.addEventListener('click', () => {
  opt.h1 = rand(0, 360);
  opt.h2 = rand(0, 360);
  opt.s1 = rand(20, 90);
  opt.s2 = rand(20, 90);
  opt.l1 = rand(30, 80);
  opt.l2 = rand(30, 80);
  opt.angle += deg(random(-60, 60));

  for (let p of Particles) p.randomize();
});

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.lx = x;
    this.ly = y;
    this.vx = 0;
    this.vy = 0;
    this.ax = 0;
    this.ay = 0;
    this.randomize();
  }

  randomize() {
    this.hueSemen = Math.random();
    this.hue = this.hueSemen > 0.5 ? 20 + opt.h1 : 20 + opt.h2;
    this.sat = this.hueSemen > 0.5 ? opt.s1 : opt.s2;
    this.light = this.hueSemen > 0.5 ? opt.l1 : opt.l2;
    this.maxSpeed = this.hueSemen > 0.5 ? 3 : 2;
  }

  follow() {
    let angle = noise(this.x * opt.noiseScale, this.y * opt.noiseScale, time * opt.noiseScale) * Math.PI * 0.5 + opt.angle;
    this.ax += Math.cos(angle);
    this.ay += Math.sin(angle);
  }

  update() {
    this.follow();
    this.vx += this.ax;
    this.vy += this.ay;

    const p = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    const a = Math.atan2(this.vy, this.vx);
    const m = Math.min(this.maxSpeed, p);
    this.vx = Math.cos(a) * m;
    this.vy = Math.sin(a) * m;

    this.x += this.vx;
    this.y += this.vy;
    this.ax = 0;
    this.ay = 0;
    this.edges();
  }

  edges() {
    if (this.x < 0) { this.x = width; this.updatePrev(); }
    if (this.x > width) { this.x = 0; this.updatePrev(); }
    if (this.y < 0) { this.y = height; this.updatePrev(); }
    if (this.y > height) { this.y = 0; this.updatePrev(); }
  }

  updatePrev() {
    this.lx = this.x;
    this.ly = this.y;
  }

  render() {
    stroke(`hsla(${this.hue}, ${this.sat}%, ${this.light}%, .5)`);
    line(this.x, this.y, this.lx, this.ly);
    this.updatePrev();
  }
}

function setup() {
  const canvas = createCanvas(parentDiv.offsetWidth, parentDiv.offsetHeight);
  canvas.parent("coverImageContainer"); // 👈 attaches canvas inside the div
  strokeWeight(opt.strokeWeight);

  for (let i = 0; i < opt.particles; i++) {
    Particles.push(new Particle(random(width), random(height)));
  }
}

function draw() {
  time++;
  background(0, 100 - opt.tail);
  for (let p of Particles) {
    p.update();
    p.render();
  }
}

function windowResized() {
  resizeCanvas(parentDiv.offsetWidth, parentDiv.offsetHeight);
}
