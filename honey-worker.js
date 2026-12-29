// Project a staggered lattice of rounded tiles onto a moving height field.
// The palette and lighting are baked once so a frame only needs sprite draws.
// Adapt pixel count before reducing the cadence on slower devices.
let ratio, canvas, ctx, atlas, width, height, pitch, frame, last, steps = 0, elapsed = 0;
let time = 0, quality = 1, interval = 1000 / 60, ready = false;
const size = 72, levels = 256;
function makeAtlas() {
  const sheet = new OffscreenCanvas(size * 16, size * 16);
  const c = sheet.getContext('2d');
  const colors = [[255,99,69],[255,135,105],[255,177,143],[255,214,178],[255,241,222]];
  for (let k = 0; k < levels; k++) {
    const value = k / (levels - 1) * 4;
    const n = Math.min(3, Math.floor(value));
    const rgb = colors[n].map((v,i) => v + (colors[n+1][i]-v)*(value-n));
    const tint = (r,g,b) => 'rgb(' + (rgb[0]+r) + ',' + (rgb[1]+g) + ',' + (rgb[2]+b) + ')';
    c.save();
    c.translate((k % 16)*size, (k >> 4)*size);
    c.scale(size, size);
    const light = c.createLinearGradient(.2,.08,.82,.39);
    light.addColorStop(0, tint(0,7,0));
    light.addColorStop(.38, tint(-2,-6,5));
    light.addColorStop(1, tint(0,8,6));
    c.fillStyle = light;
    c.beginPath();
    c.moveTo(.01,.99);
    c.lineTo(.01,.58);
    c.lineTo(.29,.103);
    c.bezierCurveTo(.36,-.012,.64,-.012,.71,.103);
    c.lineTo(.99,.58);
    c.lineTo(.99,.99);
    c.fill();
    c.restore();
  }
  return sheet;
}
function resize() {
  const scale = Math.min(1.25, ratio, Math.sqrt(410000 / (width * height))) * quality;
  canvas.width = Math.max(1,Math.round(width * scale));
  canvas.height = Math.max(1,Math.round(height * scale));
  pitch = Math.max(canvas.width / 11.1, canvas.height / 7.3);
}
function paint() {
  const w = canvas.width, h = canvas.height, d = pitch;
  const tw = 1.25*d, th = 1.13*d;
  const row = .258*d;
  const t = time;
  // Position changes and colour share one continuous wave, with no loop seam.
  for (let j = -5; j*row < h + .5*d; j++) {
    const cy = j*row;
    const y = (cy - .34*h) / d;
    for (let cx = (j%2 ? -.5 : 0)*d; cx < w+.65*d; cx += d) {
      const x = (cx - .8*w) / d;
      const warp = .44 * Math.sin(.56*x + .55*y - .32*t);
      const wave = .385 + .36*Math.cos(.83*x - .57*y + .61*t + warp) +
                   .255*Math.cos(.47*x + .93*y - .46*t) +
                   .13*Math.sin(.82*x + .40*y + .36*t + 1.65);
      const shade = Math.min(255,Math.max(0,Math.round(wave*255)));
      ctx.drawImage(atlas, (shade%16)*size, (shade>>4)*size, size, size*.71,
        cx-tw*.5, cy + d*(wave-.5)*.57, tw, th*.71);
    }
  }
}

function tick(now) {
  frame = requestAnimationFrame(tick);
  if (last && now-last < interval-1.2) return;
  const delta = last ? now-last : 0;
  last = now;
  time += Math.min(50,delta)*.001;
  paint();
  if (!ready) { ready = true; postMessage('ready'); }
  elapsed += delta;
  if (++steps >= 24) {
    if (elapsed/steps > interval*1.36 && interval < 30) {
      if (quality > .68) { quality *= .8; resize(); paint(); }
      else interval = 1000/30;
    }
    steps = elapsed = 0;
  }
}
onmessage = ({data}) => {
  if (data.surface) {
    canvas = data.surface;
    ctx = canvas.getContext('2d', {alpha:false});
    if (!ctx || !self.requestAnimationFrame) postMessage('unsupported');
    return;
  }
  if (!ctx || !self.requestAnimationFrame) return;
  if (!data.run) {
    if (frame) cancelAnimationFrame(frame);
    frame = last = steps = elapsed = 0;
    return;
  }
  if (width !== data.w || height !== data.h || ratio !== data.dpr) {
    width = data.w;
    height = data.h;
    ratio = data.dpr;
    resize();
  }
  if (!atlas) atlas = makeAtlas();
  if (!frame) frame = requestAnimationFrame(tick);
};
