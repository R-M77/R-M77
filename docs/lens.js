// A synthetic, normalized grid. Map an output location back to its source.
function sampleAt(x, y, k) {
  const scale = 1 - k * (x*x + y*y);
  return [x * scale, y * scale];
}

function startLens() {
  const get = id => document.getElementById(id);
  const input = get("strength");
  const board = get("corrected");
  let x = 0.75, y = -0.5;
  const pair = (u, v) => "(" + u.toFixed(3) + ", " + v.toFixed(3) + ")";

  function draw(grid, k, point) {
    // Draw each complete line using samples of the same map as the probe.
    const path = [];
    for (const vertical of [false, true]) {
      for (let i = -4; i <= 4; i++) {
        for (let j = -32; j <= 32; j++) {
          const u = i / 4, v = j / 32;
          const [a, b] = vertical ? sampleAt(u, v, k) : sampleAt(v, u, k);
          path.push(j === -32 ? "M" : "L", (100*a).toFixed(2), (100*b).toFixed(2));
        }
      }
    }
    const line = document.createElementNS(grid.namespaceURI, "path");
    line.setAttribute("d", path.join(" "));
    line.setAttribute("stroke", "#88e4ff");
    line.setAttribute("fill", "none");
    const dot = document.createElementNS(grid.namespaceURI, "circle");
    dot.setAttribute("cx", 100*point[0]);
    dot.setAttribute("cy", 100*point[1]);
    dot.setAttribute("r", 6);
    dot.setAttribute("fill", "#ffab40");
    dot.setAttribute("stroke", "#0a1b39");
    grid.replaceChildren(line, dot);
  }

  function update() {
    const k = input.valueAsNumber;
    const source = sampleAt(x, y, k);
    get("k").value = k.toFixed(2);
    get("target").textContent = pair(x, y);
    get("source").textContent = pair(...source);
    draw(get("camera"), k, source);
    draw(board, 0, [x, y]);
    const shift = Math.hypot(source[0]-x, source[1]-y);
    get("readout").textContent = "Sampling offset of " + shift.toFixed(3) +
      " in normalized coordinates. Use the arrow keys on the corrected grid to move the point.";
  }

  const clamp = v => Math.max(-1, Math.min(1, v));
  function pick(event) {
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(board.getScreenCTM().inverse());
    x = clamp(p.x / 100);
    y = clamp(p.y / 100);
    update();
  }
  // A keyboard-accessible two-axis control with numeric text beside each grid.
  board.removeAttribute("aria-hidden");
  board.setAttribute("tabindex", "0");
  board.setAttribute("role", "group");
  board.setAttribute("aria-label", "Corrected grid. Move with arrow keys. Home returns to the center.");
  board.setAttribute("aria-describedby", "target source");
  board.onpointerdown = event => {
    board.setPointerCapture(event.pointerId);
    pick(event);
  };
  board.onpointermove = event => {
    if (board.hasPointerCapture(event.pointerId)) pick(event);
  };
  board.onkeydown = event => {
    switch (event.key) {
      case "ArrowLeft": x = clamp(x - 0.05); break;
      case "ArrowRight": x = clamp(x + 0.05); break;
      case "ArrowUp": y = clamp(y - 0.05); break;
      case "ArrowDown": y = clamp(y + 0.05); break;
      case "Home": x = y = 0; break;
      default: return;
    }
    event.preventDefault();
    update();
  };
  input.oninput = update;
  get("reset").onclick = () => {
    x = 0.75;
    y = -0.5;
    input.value = input.defaultValue;
    update();
  };
  update();
}

if (typeof module !== "undefined") module.exports = { sampleAt };
