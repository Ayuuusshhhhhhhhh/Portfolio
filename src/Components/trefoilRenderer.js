// Same tube radius, sampling density and initial orientation as the original study.
const RINGS = 174;
const SIDES = 28;
const TAU = 2 * Math.PI;
const unit = (v) => {
  const length = Math.hypot(...v);
  return v.map((x) => x / length);
};

function createMesh() {
  const vertices = [];
  const indices = [];
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (let i = 0; i <= RINGS; i++) {
    const t = (TAU * i) / RINGS;
    const r = 2 + 0.73 * Math.cos(3 * t);
    const dr = -2.19 * Math.sin(3 * t);
    const c = Math.cos(2 * t),
      s = Math.sin(2 * t);
    const [tx, ty, tz] = unit([
      dr * c - 2 * r * s,
      dr * s + 2 * r * c,
      2.97 * Math.cos(3 * t),
    ]);
    const [nx, ny] = unit([ty, -tx]);
    const binormal = [-tz * ny, tz * nx, tx * ny - ty * nx];
    for (let j = 0; j <= SIDES; j++) {
      const u = 0.48 * Math.cos((TAU * j) / SIDES);
      const v = 0.48 * Math.sin((TAU * j) / SIDES);
      const x = r * c + nx * u + binormal[0] * v;
      const y = r * s + ny * u + binormal[1] * v;
      const z = 0.99 * Math.sin(3 * t) + binormal[2] * v;
      const h = 0.8 * y - 0.6 * z;
      const px = 0.93 * x - 0.365 * h,
        py = 0.365 * x + 0.93 * h;
      vertices.push(px, py, 0.6 * y + 0.8 * z, i, j);
      minX = Math.min(minX, px);
      maxX = Math.max(maxX, px);
      minY = Math.min(minY, py);
      maxY = Math.max(maxY, py);
      if (i < RINGS && j < SIDES) {
        const a = i * (SIDES + 1) + j,
          b = a + SIDES + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
  }
  for (let k = 0; k < vertices.length; k += 5) {
    vertices[k] -= (minX + maxX) / 2;
    vertices[k + 1] -= (minY + maxY) / 2;
  }
  return {
    vertices: new Float32Array(vertices),
    indices: new Uint16Array(indices),
    scale: Math.min(650 / (maxX - minX), 505 / (maxY - minY)),
  };
}

const vertexSource = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec2 grid;
uniform vec2 angles;
uniform vec2 scale;
uniform float lift;
out vec2 cell;
out float depth;
void main() {
  vec2 c = cos(angles), s = sin(angles);
  vec3 p = vec3(c.y*position.x + s.y*position.z, position.y, -s.y*position.x + c.y*position.z);
  p.yz = mat2(c.x, s.x, -s.x, c.x) * p.yz;
  gl_Position = vec4(scale * (p.xy + vec2(0., lift)), -p.z / 8., 1.);
  cell = grid;
  depth = p.z;
}`;

// Shade the two tube coordinates on the opaque surface itself. The depth buffer
// hides rear wires, and screen-space derivatives antialias the quadrilateral grid.
const fragmentSource = `#version 300 es
precision highp float;
in vec2 cell;
in float depth;
uniform float lineWidth;
out vec4 color;
void main() {
  vec2 distancePx = abs(fract(cell + .5) - .5) / max(fwidth(cell), vec2(.0001));
  float wire = 1. - smoothstep(max(0., lineWidth-.5), lineWidth+.5, min(distancePx.x, distancePx.y));
  float tone = clamp((depth+2.8)/5.3, .12, 1.);
  vec3 copper = (vec3(90.,57.,40.) + tone*vec3(157.,116.,92.))/255.;
  color = vec4(mix(vec3(24.,22.,21.)/255., copper, wire), 1.);
}`;

export function createRenderer(gl) {
  const shaders = [],
    buffers = [];
  const program = gl.createProgram();
  function dispose() {
    buffers.forEach((buffer) => gl.deleteBuffer(buffer));
    gl.useProgram(null);
    gl.deleteProgram(program);
    shaders.forEach((shader) => gl.deleteShader(shader));
  }
  try {
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ]) {
      const shader = gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error("Trefoil shader linking failed");
    gl.useProgram(program);
    const mesh = createMesh();
    function upload(target, data) {
      const buffer = gl.createBuffer();
      buffers.push(buffer);
      gl.bindBuffer(target, buffer);
      gl.bufferData(target, data, gl.STATIC_DRAW);
    }
    upload(gl.ARRAY_BUFFER, mesh.vertices);
    upload(gl.ELEMENT_ARRAY_BUFFER, mesh.indices);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);
    const uniform = (name) => gl.getUniformLocation(program, name);
    const scale = uniform("scale"),
      lift = uniform("lift"),
      angles = uniform("angles"),
      lineWidth = uniform("lineWidth");
    const count = mesh.indices.length;
    const modelScale = mesh.scale;
    return {
      dispose,
      resize(width, height, dpr) {
        gl.canvas.width = Math.max(1, Math.round(width * dpr));
        gl.canvas.height = Math.max(1, Math.round(height * dpr));
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        const fit = Math.min(width / 700, height / 550);
        gl.uniform2f(
          scale,
          (2 * modelScale * fit) / width,
          (2 * modelScale * fit) / height,
        );
        gl.uniform1f(lineWidth, Math.max(0.38, fit * 0.59) * dpr);
      },
      draw(seconds, cursorX, cursorY) {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(
          angles,
          0.045 * Math.sin(seconds * 0.45) + cursorY * 0.07,
          (seconds * TAU) / 23 + cursorX * 0.1,
        );
        gl.uniform1f(lift, 0.045 * Math.sin(seconds * 0.8));
        gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
      },
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
