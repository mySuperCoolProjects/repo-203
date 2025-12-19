const lerp = (a, b, t) => a + (b - a) * t;
const rand = (min, max) => min + Math.random() * (max - min);
const mapRange = (v, x1, y1, x2, y2) => ((v - x1) * (y2 - x2)) / (y1 - x1) + x2;

class Line {
  constructor(obj) {
    Object.assign(this, obj);
    this.ctx = this.canvas.getContext('2d');
    this.init();
  }

  init() {
    const points = [];
    for (let i = 0; i < this.linePoints; i++) {
      const segment = this.lineLength / this.linePoints;
      if (i === 0) {
        points.push({
          x: 40,
          y: -40
        });
      } else {
        points.push({
          x: rand(segment * (i - 1), 30 + segment * i),
          y: rand(-this.maxDistortion, this.maxDistortion)
        });
      }
    }
    this.points = points;
    this.draw();
  }

  draw() {
    this.ctx.save();
    this.ctx.globalCompositeOperation = 'screen';
    this.ctx.translate(this.canvas.width * 0.5, this.canvas.height * 0.5);
    this.ctx.rotate(this.angle);

    // Line
    this.ctx.strokeStyle = `hsla(${Math.round(
      rand(this.hue, this.hue + 50)
    )}, 70%, 70%, ${this.opacity})`;
    this.ctx.beginPath();
    this.ctx.moveTo(this.points[0].x, this.points[0].y);
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';

    for (let i = 1; i < this.points.length - 1; i++) {
      const xc = lerp(this.points[i].x, this.points[i + 1].x, 0.5);
      const yc = lerp(this.points[i].y, this.points[i + 1].y, 0.5);
      this.ctx.lineWidth = mapRange(
        i,
        1,
        this.points.length,
        this.lineWidthMax,
        this.lineWidthMin
      );
      this.ctx.quadraticCurveTo(this.points[i].x, this.points[i].y, xc, yc);
      this.ctx.stroke();
    }

    this.ctx.lineTo(
      this.points[this.points.length - 1].x,
      this.points[this.points.length - 1].y
    );
    this.ctx.stroke();

    this.ctx.beginPath();
    this.ctx.lineWidth = 1 - this.opacity;
    this.ctx.arc(
      this.points[this.points.length - 1].x,
      this.points[this.points.length - 1].y,
      3 * this.opacity,
      0,
      2 * Math.PI
    );
    this.ctx.stroke();
    this.ctx.restore();
  }
}

const init = () => {
  canvas.width = window.innerWidth * 2;
  canvas.height = window.innerHeight * 2;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  let maxLines = 400;
  let hue = rand(0, 320);
  for (let i = 0; i < maxLines; i++) {
    line = new Line({
      canvas: canvas,
      lineLength: rand(0, window.innerWidth * 0.5),
      linePoints: rand(4, 10),
      maxDistortion: rand(10, 20),
      lineWidthMax: 0.1,
      lineWidthMin: 0.1,
      angle: (i / maxLines) * (Math.PI * 2),
      opacity: rand(0, 1),
      hue
    });
  }

  maxLines = 20;
  for (let i = 0; i < maxLines; i++) {
    line = new Line({
      canvas: canvas,
      lineLength: rand(0, window.innerWidth),
      linePoints: rand(4, 10),
      maxDistortion: rand(10, 20),
      lineWidthMax: 0.1,
      lineWidthMin: 0.1,
      angle: (i / maxLines) * (Math.PI * 2),
      hue: hue,
      opacity: rand(0, 1)
    });
  }
};
init();

window.addEventListener('resize', init);
canvas.addEventListener('click', init);
