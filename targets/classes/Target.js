class Target {
  constructor(y, size = 40, speed = 5, col="red") {
    this.x = 0;
    this.y = y;
    this.size = size;
    this.speed = speed;
    this.col = col;
    this.alive = true;
  }
  update() {
    if (this.x < width + this.size) {
      this.x += this.speed;
    } else {
      this.alive = false;
    }
  }
  draw() {
    fill(this.col);
    noStroke();
    circle(this.x, this.y, this.size);
  }
}