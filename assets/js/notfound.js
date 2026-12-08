// 404 page: "404" drawn with maroon and gold dots (like the homepage banner).
// The dots fly in from random places, move away from the mouse or finger, and
// scatter on a click before settling back. Styles: _sass/_custom.scss ("404 page").
(function () {
  "use strict";

  var canvas = document.querySelector(".notfound-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var GOLD = "#e0b000";
  var dots = [];
  var W = 0;
  var H = 0;
  var dpr = 1;
  var radius = 2;
  var pointer = { x: -1e4, y: -1e4 };
  var color = "#500000";
  var running = false;
  var burst = 0; // frames left of a click burst, when the dots fly loose

  function themeColor() {
    var c = getComputedStyle(document.documentElement).getPropertyValue("--global-theme-color").trim();
    return c || "#500000";
  }

  // Dot targets: cells of a square grid that fall inside the text "404".
  function targets() {
    var off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    var o = off.getContext("2d");
    o.fillStyle = "#000";
    o.textAlign = "center";
    o.textBaseline = "middle";
    var size = H * 0.95;
    o.font = "900 " + size + "px Roboto, 'Helvetica Neue', Arial, sans-serif";
    var w = o.measureText("404").width;
    if (w > W * 0.9) {
      size *= (W * 0.9) / w;
      o.font = "900 " + size + "px Roboto, 'Helvetica Neue', Arial, sans-serif";
    }
    o.fillText("404", W / 2, H / 2 + size * 0.04);
    var data = o.getImageData(0, 0, W, H).data;

    var step = Math.max(5, Math.round(W / 125));
    var pts = [];
    for (;;) {
      pts = [];
      for (var y = step / 2; y < H; y += step) {
        for (var x = step / 2; x < W; x += step) {
          if (data[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 128) pts.push([x, y]);
        }
      }
      if (pts.length <= 1400) break;
      step += 1;
    }
    radius = step * 0.36;
    return pts;
  }

  function layout() {
    var box = canvas.parentElement.getBoundingClientRect();
    W = Math.max(280, Math.round(box.width));
    H = Math.round(Math.min(260, Math.max(150, W * 0.36)));
    dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var pts = targets();
    var old = dots;
    dots = pts.map(function (p, i) {
      var d = old[i];
      return {
        x: d ? d.x : Math.random() * W,
        y: d ? d.y : Math.random() * H,
        vx: 0,
        vy: 0,
        tx: p[0],
        ty: p[1],
        gold: Math.random() < 0.09,
        delay: d ? 0 : Math.random() * 30 + (p[0] / W) * 25, // frames; a left-to-right sweep
      };
    });
    if (reduceMotion) {
      dots.forEach(function (d) {
        d.x = d.tx;
        d.y = d.ty;
      });
      draw();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = color;
    ctx.beginPath();
    dots.forEach(function (d) {
      if (d.gold) return;
      ctx.moveTo(d.x + radius, d.y);
      ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
    });
    ctx.fill();
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    dots.forEach(function (d) {
      if (!d.gold) return;
      ctx.moveTo(d.x + radius, d.y);
      ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
    });
    ctx.fill();
  }

  var frame = 0;
  function tick() {
    frame++;
    if (frame % 30 === 0) color = themeColor();
    var R = Math.max(50, W * 0.09);
    var moving = burst > 0;
    var k = burst > 0 ? 0.006 : 0.045; // spring toward the letters
    var damp = burst > 0 ? 0.93 : 0.84;
    if (burst > 0) burst--;
    dots.forEach(function (d) {
      if (d.delay > 0) {
        d.delay--;
        moving = true;
        return;
      }
      var ax = (d.tx - d.x) * k;
      var ay = (d.ty - d.y) * k;
      var dx = d.x - pointer.x;
      var dy = d.y - pointer.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < R && dist > 0.01) {
        var push = (1 - dist / R) * 2.6;
        ax += (dx / dist) * push;
        ay += (dy / dist) * push;
      }
      d.vx = (d.vx + ax) * damp;
      d.vy = (d.vy + ay) * damp;
      d.x += d.vx;
      d.y += d.vy;
      if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(d.tx - d.x) + Math.abs(d.ty - d.y) > 0.3) moving = true;
    });
    draw();
    // Sleep when everything has settled; pointer moves and clicks wake it up.
    if (moving) requestAnimationFrame(tick);
    else running = false;
  }

  function wake() {
    if (reduceMotion || running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function setPointer(e) {
    var r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
    wake();
  }

  function start() {
    color = themeColor();
    layout();
    var timer;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        layout();
        wake();
      }, 150);
    });
    // Redraw in the new color when the theme changes.
    new MutationObserver(function () {
      color = themeColor();
      if (!running) draw();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    if (reduceMotion) return;
    canvas.addEventListener("pointermove", setPointer);
    canvas.addEventListener("pointerdown", setPointer);
    canvas.addEventListener("pointerleave", function () {
      pointer.x = pointer.y = -1e4;
      wake();
    });
    canvas.addEventListener("click", function (e) {
      var r = canvas.getBoundingClientRect();
      var cx = e.clientX - r.left;
      var cy = e.clientY - r.top;
      dots.forEach(function (d) {
        var dx = d.x - cx;
        var dy = d.y - cy;
        var dist = Math.sqrt(dx * dx + dy * dy) + 1;
        var kick = 10 + Math.random() * 12;
        d.vx += (dx / dist) * kick;
        d.vy += (dy / dist) * kick;
      });
      burst = 32;
      wake();
    });
    wake();
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
  else start();
})();
