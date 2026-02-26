let targets = [];
let score = 0;

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(50);
  text(frameCount, 10, 10);
  text(score, 700, 10);
  let size = random(20, 50);
  if (frameCount % 50 === 1)targets.push(new Target(random(size/2, height - size/2), size, random(3, 5)));
  for (let i = 0; i < targets.length; i++) {
    targets[i].update();
    targets[i].draw();
    if (!targets[i].alive)targets.splice(i, 1);
  }
  console.log(targets)
}