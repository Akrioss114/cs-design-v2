// Gradient blinds, adapted for the static site. CSS paints the still version.
(() => {
  const canvas = document.querySelector('.studio-light');
  if (!canvas || !window.IntersectionObserver) return;
  const banner = canvas.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const vertex = `#version 300 es
    void main() {
      vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
      gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
    }`;
  const fragment = `#version 300 es
    precision highp float;
    uniform vec2 resolution, pointer;
    uniform vec3 wave, ink, orange;
    uniform float time, hover, count;
    out vec4 color;
    float hash(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * .1031);
      q += dot(q, q.yzx + 33.33);
      return fract((q.x + q.y) * q.z);
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / resolution;
      float aspect = resolution.x / resolution.y;
      float mobile = 1.0 - smoothstep(.87, 1.35, aspect);
      vec2 center = mix(vec2(.78, .56),vec2(.64,.86),mobile);
      center += vec2(.06*sin(.54*time), .08*cos(.43*time));
      center = mix(center,pointer,.43*hover);
      vec2 delta = (uv-center)*vec2(1.5,1.0+mobile);
      float spot = exp(-3.4*dot(delta,delta));
      float phase = (uv.x - .364*(uv.y-.5)/aspect)*count;
      float slat = floor(phase);
      float edge = fract(phase);
      float tilt = .26*sin(time*.9+slat*.55)+hover*spot*.75;
      float d = length((uv-wave.xy)*vec2(aspect,1));
      float ring = exp(-pow(abs(d-wave.z)*6.,2.))*max(0.,1.-wave.z);
      float ramp = pow(edge,exp(tilt+ring));
      float sheen = exp(-pow(abs(edge-.03)*19.,2.));
      float light = smoothstep(.02,.8,spot)*(1.-.91*ramp);
      light += .2*ring + sheen*(.035+.34*spot);
      light += (hash(gl_FragCoord.xy)-.5)*.035;
      color = vec4(mix(ink,orange,clamp(light,0.,1.)),1.);
    }`;
  let draw, visible = false, frame = 0, last = 0;
  function init() {
    const gl = canvas.getContext('webgl2', { antialias:false, alpha:false, powerPreference:'low-power' });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [kind, source] of [[gl.VERTEX_SHADER,vertex], [gl.FRAGMENT_SHADER,fragment]]) {
      const shader = gl.createShader(kind);
      gl.shaderSource(shader,source);
      gl.compileShader(shader);
      gl.attachShader(program,shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    gl.useProgram(program);
    const at = key => gl.getUniformLocation(program,key);
    // Use the same two sRGB endpoints as the static background and type.
    const style = getComputedStyle(banner);
    for (const [key, value] of [['ink',style.backgroundColor], ['orange',style.color]]) {
      gl.uniform3fv(at(key), value.match(/\d+/g).slice(0,3).map(n => Number(n)/255));
    }
    const size = at('resolution'), light = at('pointer'), clock = at('time');
    const hover = at('hover'), wave = at('wave'), count = at('count');
    let strength = 0;
    return now => {
      const w = banner.clientWidth, h = banner.clientHeight;
      const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(1100000/(w*h)));
      const width = Math.round(w*scale), height = Math.round(h*scale);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0,0,width,height);
        gl.uniform2f(size,width,height);
        gl.uniform1f(count,Math.min(16,Math.max(6,w/65)));
      }
      strength += (target-strength)*.12;
      gl.uniform1f(clock,now*.001);
      gl.uniform1f(hover,strength);
      gl.uniform2f(light,x,y);
      gl.uniform3f(wave,ox,oy,(now-start)*.0009);
      gl.drawArrays(gl.TRIANGLES,0,3);
    };
  }
  let x=.78, y=.55, target=0, ox=0, oy=0, start=-5000;
  function move(event) {
    const box = banner.getBoundingClientRect();
    x = (event.clientX-box.left)/box.width;
    y = 1-(event.clientY-box.top)/box.height;
    target=1;
  }
  banner.addEventListener('pointermove',move);
  banner.addEventListener('pointerdown',event=>{
    move(event);
    ox=x; oy=y; start=performance.now();
  });
  for (const type of ['pointerleave','pointercancel']) banner.addEventListener(type,()=>{ target=0; });
  function tick(now) {
    if (now-last >= 32) { draw(now); last=now; }
    frame=requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    canvas.hidden=true;
    if (!visible || reduced.matches || document.hidden) return;
    if (draw === undefined) draw=init();
    if (draw) {
      canvas.hidden=false;
      tick(performance.now());
    }
  }
  new IntersectionObserver(([entry])=>{ visible=entry.isIntersecting; update(); }).observe(banner);
  reduced.addEventListener('change',update);
  document.addEventListener('visibilitychange',update);
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    draw=null;
    update();
  });
  canvas.addEventListener('webglcontextrestored',()=>{ draw=undefined; update(); });
})();
