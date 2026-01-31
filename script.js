const step = 5;

const setup = () => {
  createCanvas(1600, 900);
  background(142, 46, 139);
  colorMode(HSB);

  const xStart = random(10);
  let yNoise = random(10);

  for (let y = 0; y <= height; y += step) {
    yNoise += 0.1;
    let xNoise = xStart;

    for (let x = 0; x <= width; x += step) {
      xNoise += 0.1;
      drawPoint(x, y, noise(xNoise, yNoise));
    }
  }
};

const drawPoint = (x, y, n) => {
  push();
  translate(x, y);
  rotate(n * TWO_PI);
  stroke(x * 0.1 + 20, 50, 138);
  line(0, 0, 7, 0);
  pop();
};
