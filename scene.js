let { min: l, max: r, exp: i } = Math, n = 2 * Math.PI, o = (e) => r(0, l(1, e)), s = (e, t, a) => e + (t - e) * a;
function f(e, t, a) {
  let l2 = o((a - e) / (t - e));
  return l2 * l2 * (3 - 2 * l2);
}
let c = (e) => i(-e * e);
function h(e) {
  return () => ((e = Math.imul(e, 1664525) + 1013904223 | 0) >>> 0) / 4294967296;
}
function d(e, t) {
  let a = document.createElement("canvas");
  return a.width = Math.ceil(e), a.height = Math.ceil(t), a.getContext("2d");
}
function u(e, t, a, l2, r2, i2) {
  e.fillStyle = i2, e.beginPath(), e.ellipse(t, a, l2, r2, 0, 0, n), e.fill();
}
function g(e, ...t) {
  for (let [a, l2] of t) e.addColorStop(a, l2);
  return e;
}
function p(e, t, a, l2, r2, i2, n2) {
  n2 < 1e-3 || (e.save(), e.translate(t, a), e.scale(l2, r2), e.globalAlpha *= o(n2), e.fillStyle = g(e.createRadialGradient(0, 0, 0, 0, 0, 1), [0, i2], [0.43, i2 + "9c"], [1, i2 + "00"]), e.fillRect(-1, -1, 2, 2), e.restore());
}
let m = Math.PI / 180, b = [2.2, 1.4, 1.65, 2.1];
class v {
  drawMove() {
    this.remaining.length || (this.remaining = b.map((e2, t2) => t2));
    let e = this.remaining.filter((e2) => e2 !== this.previous), t = e[Math.floor(Math.random() * e.length)];
    return this.remaining.splice(this.remaining.indexOf(t), 1), t;
  }
  play(e) {
    if (void 0 === e || Number.isInteger(e) && !(e < 0) && !(e >= b.length)) {
      if (-1 !== this.move) return void this.queued.push(e);
      void 0 !== e && (this.remaining = []), this.move = e ?? this.drawMove(), this.previous = this.move, this.time = 0;
    }
  }
  stop() {
    this.move = -1, this.queued.length = 0, this.time = 0;
  }
  lower(e) {
    let t = this.last;
    if (!t || e >= 0.25) {
      this.last = void 0;
      return;
    }
    let a = 1 - f(0, 0.25, e);
    return { ...t, x: s(954, t.x, a), y: s(987, t.y, a), step: t.step * a, crouch: t.crouch * a, turn: t.turn * a, lean: t.lean * a, nod: t.nod * a, roll: t.roll * a, focus: t.focus * a, projection: s(0.14, t.projection, a), opacity: a, dust: t.dust > 0 ? t.dust + e : 0 };
  }
  advance(e, t) {
    return -1 !== this.move && (this.time += e, this.time >= b[this.move] && (this.move = -1, this.time = 0, this.queued.length && this.play(this.queued.shift()))), this.last = (function(e2, t2, a, l2) {
      let r2 = (e3, a2, l3, r3) => f(e3, a2, t2) * (1 - f(l3, r3, t2)), i2 = e2 < 0 ? 0 : r2(0, 0.16, b[e2] - 0.5, b[e2]), n2 = Math.sin(1.73 * a) * (1 - i2), o2 = 932 + 7 * n2, c2 = 964 - Math.sin(2.66 * a - 0.6) * (1 - i2) * 9, h2 = 160 + 1.6 * n2, d2 = 0, u2 = 0.011 * n2, g2 = 0, p2 = 0, v2 = 0, M2 = 0, L2 = 1, w2 = 0, y2 = 0;
      switch (e2) {
        case 0: {
          let e3 = r2(0, 0.1, 0.1, 0.25), t3 = r2(0.04, 0.29, 1.62, 2.1), a2 = r2(0.1, 0.29, 0.29, 0.5), l3 = r2(0.5, 1.55, 1.65, 2.05);
          d2 = -18 * e3 + 86 * a2 + 151 * l3, u2 += 0.046 * t3 + 0.073 * a2 + 0.093 * l3, g2 = 0.055 * t3 + 0.041 * e3 + 0.035 * a2 + 0.025 * l3, p2 = 0.066 * t3, v2 = 0.36 * t3, o2 += -83 * e3 + 45 * t3 + 132 * a2 + 234 * l3, c2 -= 102 * t3 + 42 * a2 + 60 * l3, h2 += 184 * t3 + 17 * a2 + 14 * l3, L2 -= 0.38 * Math.sin(Math.PI * t3), M2 = 0.42 * t3, w2 = r2(0.55, 0.8, 1.45, 1.65);
          break;
        }
        case 1: {
          let e3 = r2(0, 0.25, 0.98, 1.4), t3 = r2(0.16, 0.41, 0.72, 0.97), a2 = Math.sin(Math.PI * t3), l3 = r2(0.29, 0.5, 0.7, 0.98);
          u2 += -0.066 * e3 + 0.148 * l3, p2 = 0.115 * e3 - 0.066 * l3, g2 = 0.044 * e3 + 0.028 * l3, v2 = 0.31 * e3, o2 -= 161 * e3 - 209 * t3, c2 -= 91 * e3 + 43 * a2, h2 += 24 * e3 + 176 * t3 - 29 * l3, M2 = -0.49 * e3 + 1.28 * t3, L2 -= 0.52 * a2;
          break;
        }
        case 2: {
          let e3 = r2(0, 0.35, 0.88, 1.65), a2 = r2(0, 0.38, 0.43, 0.68), l3 = r2(0.35, 0.65, 0.97, 1.55), i3 = r2(0.48, 0.73, 0.91, 1.45);
          d2 = 213 * l3 - 32 * a2, g2 = 0.154 * e3 - 0.045 * l3, u2 += -0.066 * a2 + 0.154 * l3, p2 = 0.093 * a2 + 0.041 * l3, v2 = 0.67 * e3, o2 += -195 * a2 + 172 * i3, c2 -= 166 * a2 + 76 * i3, h2 += 81 * e3 + 12 * a2 + 131 * i3, L2 -= 0.24 * a2 + 0.28 * Math.sin(Math.PI * i3), M2 = -0.35 * a2 + 0.56 * i3, y2 = t2 - 0.38;
          break;
        }
        case 3: {
          let e3 = r2(0.04, 0.65, 1.48, 2.05), t3 = r2(0.74, 1.08, 1.18, 1.55);
          o2 -= 158 * e3, c2 -= 139 * e3 - 12 * t3, h2 += 108 * e3, M2 = -0.39 * e3, u2 += -0.024 * e3 + 0.053 * t3, v2 = 1.48 * t3, g2 = 0.034 * t3;
        }
      }
      if (0 === e2 || 2 === e2) {
        let a2 = 0 === e2 ? f(1.62, 2.1, t2) : f(0.91, 1.45, t2), l3 = Math.sin(a2 * Math.PI);
        h2 += 360 * a2, L2 = s(L2, 0.32, l3), c2 -= 55 * l3;
      }
      return { dark: l2, x: o2, y: c2, angle: h2 * m, roll: M2, projection: L2, step: d2, lean: u2, turn: p2, crouch: g2, nod: v2, focus: i2, ripple: w2, dust: y2, t: t2, opacity: 1 };
    })(this.move, this.time, t, this.dark), this.last;
  }
  constructor() {
    this.move = -1, this.time = 0, this.dark = false, this.previous = -1, this.remaining = [], this.queued = [];
  }
}
function M(e) {
  let t = d(800, 200);
  t.translate(150, 88);
  let a = (e2, a2) => {
    t.fillStyle = a2, t.fill(new Path2D(e2));
  }, l2 = g(t.createLinearGradient(0, -45, 0, 45), [0, "#ffefb9"], [0.21, "#c98649"], [0.42, "#ffdf9f"], [0.62, "#75442e"], [0.9, "#432010"], [1, "#e3a763"]), r2 = new Path2D(e ? "M124 -30 L160 -45 L389 -38 L536 0 L357 41 L167 49 L124 28Z" : "M126 -27 Q148 -27 170 -39 C301 -68 507 -62 620 49 C483 -14 332 54 171 42 L126 31Z");
  if (t.lineJoin = "round", t.lineWidth = 10, t.strokeStyle = "#1b120e94", t.stroke(r2), t.fillStyle = e ? g(t.createLinearGradient(0, -46, 0, 51), [0, "#95a3a6"], [0.31, "#394450"], [1, "#0c0d11"]) : g(t.createLinearGradient(202, -56, 231, 42), [0, "#fff7deed"], [0.36, "#e0fcffe6"], [0.54, "#fffdf9e0"], [0.77, "#abc8ceb8"], [1, "#fff4d6cd"]), t.fill(r2), t.lineWidth = 4, t.strokeStyle = e ? "#d2e2e8" : "#fffbee", t.stroke(r2), e) a("M149 1 L389 -38 L536 0 L353 30Z", "#11151c"), a("M150 1 L536 0 L357 41 L167 49Z", "#202732"), a("M150 1 L326 -17 L536 0Z", "#70777b"), a("M167 49 L359 28 L536 0 L357 41Z", "#d8c3a3"), a("M160 -45 L193 -14 L389 -38Z", "#535c65"), a("M165 -22 L185 0 L165 21 L153 0Z", l2);
  else {
    a("M138 6 Q376 -67 585 31 Q421 -20 196 26Z", "#ffffff87"), a("M172 -38 Q447 -93 620 49 C456 -52 267 -39 172 -24Z", "#fffdf9"), a("M171 42 C327 43 477 -38 620 49 C483 -14 332 54 171 42Z", "#fffdf6"), a("M142 -16 Q256 -49 382 -34 Q247 -31 174 -4Z", "#b6c6c860");
    for (let e2 = 0; e2 < 4; e2++) t.fillStyle = "#987b52a6", t.fillRect(165 + 11 * e2, -7 - 2 * e2, 4, 17 - 2 * e2);
  }
  a("M-128 -24 H122 V24 H-128Z", "#181419");
  for (let e2 = -130; e2 <= 99; e2 += 16) t.save(), t.translate(e2, 0), a("M0 -24 L13 -24 L27 24 H14Z", g(t.createLinearGradient(0, -24, 0, 24), [0, "#836755"], [0.35, "#423737"], [0.72, "#241e22"], [1, "#58413a"])), t.restore();
  return a("M-141 -28 L-125 -33 L-119 31 L-139 27Z M107 -44 L125 -55 L139 44 L119 51Z", l2), a("M90 -27 H97 V27 H90Z M-111 -26 H-105 V26 H-111Z", l2), { image: t.canvas, tip: e ? [536, 0] : [620, 49] };
}
let L = h(47), w = Array.from({ length: 56 }, () => [L(), L(), L(), L()]);
function y(e, t, a, l2, r2) {
  if (!(r2 <= 0) && !(r2 >= 1.1)) {
    for (let [i2, n2, s2, f2] of (e.save(), e.translate(t, a), e.scale(l2 / 100, l2 / 100), w)) {
      let t2 = o((r2 - 0.22 * i2) / (0.44 + 0.42 * n2));
      if (!t2 || t2 >= 1) continue;
      let a2 = 13 - 16 * i2 + (12 + 38 * s2) * t2, l3 = -4 * t2 * (1 - t2) * (1 + 15 * f2 * f2);
      e.globalAlpha = 0.82 * (1 - t2), u(e, a2, l3, 0.64 + 0.66 * n2, 0.24 + 0.44 * f2, n2 > 0.4 ? "#f7bf7f" : "#b47040");
    }
    e.restore();
  }
}
let x = 7.54, { sin: I, cos: T, exp: k, PI: C, min: P, max: Z, abs: S, sqrt: A, atan2: Q } = Math, G = h(321), R = Array.from({ length: 390 }, () => [G(), G(), G(), G(), G(), G()]), D = (e) => -11 + 1.65 * I(0.053 * e) + 2.1 * I(0.101 * e + 0.4) + 0.8 * I(0.25 * e);
function q(e, t) {
  let a = d(e * t, 150 * t);
  a.scale(t, t), a.translate(0, 150);
  let l2 = h(65), r2 = (t2, l3) => {
    a.beginPath(), a.moveTo(0, 1);
    for (let l4 = 0; l4 <= e + 1; l4 += 0.65) a.lineTo(l4, t2(l4));
    a.lineTo(e + 1, 1), a.closePath(), a.fillStyle = l3, a.fill();
  };
  a.fillStyle = g(a.createLinearGradient(0, -133, 0, 0), [0, "#b2793b00"], [0.53, "#d9964814"], [1, "#e29447a3"]), a.fillRect(0, -135, e, 136);
  for (let e2 = 0; e2 < 3; e2++) r2((t2) => -34 + 10 * e2 + (8 - 2 * e2) * I(0.016 * t2 + 2.8 * e2) + 4 * I(0.03 * t2 + 2 * e2) + 0.8 * I(0.047 * t2) + 0.42 * l2(), g(a.createLinearGradient(0, -46 + 10 * e2, 0, -8 + 4 * e2), [0, ["#e9b47770", "#e6a55699", "#ecae63"][e2]], [1, ["#9e5b2629", "#9047209e", "#874425"][e2]]));
  r2((e2) => D(e2) + 0.95 * l2(), g(a.createLinearGradient(0, -16, 0, 0), [0, "#e6a355"], [0.42, "#ac642e"], [1, "#63341e"]));
  for (let t2 = 0; t2 < 20 * e; t2++) {
    let t3 = l2() * e, r3 = -(29 * l2() ** 2);
    a.globalAlpha = (0.07 + 0.48 * l2()) * (1 - f(-16, -33, r3)), a.fillStyle = l2() > 0.52 ? "#ffd797" : "#55210e", a.fillRect(t3, r3, 0.35 + 0.95 * l2(), 0.34 + 0.44 * l2());
  }
  return a.canvas;
}
function z(e) {
  let t = Z(0, e - 2.08), a = o(t / 0.92);
  return (t - 0.46 + 0.46 * (1 - a) ** 2 + 0.042 * (1 - T(5.03 * t)) * a * a) / 4.35;
}
function H(e, t) {
  return t - 189 + 24 * (1 - f(0.47, 1.45, e)) + 10 * c((e - 1.97) / 0.23) - (t + 220) * z(e);
}
function O(e, t) {
  let a = f(2.08, 3, e), l2 = z(e), r2 = H(e, t), i2 = f(0.34, 1.1, e), n2 = 4.36 * (e - 2.08) + 0.8 * Z(0, e - 2.08), s2 = I(n2);
  function h2(t2) {
    let r3 = o(t2 / 106), s3 = Z(0, t2 - 108), h3 = 285e-5 * t2, d3 = 1 - f(0.32 + h3, 1.13 + h3, e), u3 = e - 1.63 - 2e-3 * S(t2 - 105), g3 = 10 * c((u3 - 0.098) / 0.096) - 4.7 * c((u3 - 0.29) / 0.138);
    return -59 + s3 * s3 * 376e-5 - 13 * (1 - r3) ** 2 + 161 * d3 + i2 * ((6.1 + 8.2 * a) * I(n2 - 0.02 * t2) + 4.9 * I(0.58 * n2 - 0.012 * t2) + 6.3 * a * I(1.24 * n2 - 0.037 * t2) * f(118, 220, t2)) - 13 * c((e - 0.99 - h3) / 0.21) + g3 * c((t2 - 105) / 80) + 8 * c((e - 2.04 - 0.43 * h3) / 0.2) - 7 * c((e - 2.46 - 0.55 * h3) / 0.22) + 31 * f(0.79, 0.99, l2);
  }
  let d2 = [], u2 = 12;
  for (let e2 = 0; e2 < 31; e2++) {
    let t2 = u2 + 4.3 * I(n2 - 0.29 * e2) * a, l3 = h2(t2), r3 = Q(h2(t2 + 15) - h2(t2 - 15), 30), i3 = (56.5 - 0.024 * t2 - 17e-5 * t2 * t2 + 1.55 * T(0.94 * e2)) * (1 + 0.019 * I(n2 - 0.021 * t2 - 0.8)), o2 = 0.99 - 0.071 * f(20, 176, t2);
    u2 += (13.6 + 1.25 * T(1.57 * e2)) * (1 - 0.45 * (1 - T(r3))), d2.push({ u: t2, y: l3, r: i3, a: r3, q: o2 });
  }
  let g2 = 0.74 * Q(h2(23) - h2(0), 23) + 0.04 * s2, p2 = 0.95 + 0.105 * c((e - 1.07) / 0.25) - 0.1 * c((e - 1.92) / 0.27) + 0.07 * I(n2 - 0.1), m2 = 58 + 1.75 * I(n2 - 0.35);
  function b2(e2) {
    let t2 = 1 / 0;
    for (let { u: a2, y: l3, r: r3, a: i3, q: n3 } of d2) {
      if (S(a2 - e2) > r3) continue;
      let o2 = T(i3), s3 = I(i3), f2 = r3 * n3 * 0.652, c2 = f2 * f2 * o2 * o2 + r3 * r3 * s3 * s3;
      (e2 - a2) ** 2 < c2 && (t2 = P(t2, l3 + (f2 * f2 - r3 * r3) * s3 * o2 * (e2 - a2) / c2 - f2 * r3 * A(c2 - (e2 - a2) ** 2) / c2));
    }
    return t2;
  }
  let v2 = (e2) => (b2(e2 - 10) + b2(e2 + 10) + 2 * b2(e2 - 5) + 2 * b2(e2 + 5) + 3 * b2(e2)) / 9, M2 = v2(97), L2 = v2(129);
  return { x: r2, y: h2(0), pitch: g2, gape: p2, radius: m2, spine: d2, seat: 113, seatY: (M2 + L2) * 0.5 + 2, angle: Q(L2 - M2, 32), speed: a, theta: n2 };
}
function N(e, t, a, l2, r2, i2, n2) {
  let { x: h2, seat: d2, seatY: u2, angle: g2, speed: p2, theta: m2 } = i2, b2 = o((e - 0.87) / 0.76), v2 = 4 * b2 * (1 - b2), M2 = f(0, 1, b2), L2 = c((e - 0.78) / 0.101), w2 = c((e - 0.96) / 0.09), y2 = c((e - 1.711) / 0.079), x2 = c((e - 1.87) / 0.112), k2 = c((e - 2.12) / 0.2), C2 = c((e - 2.47) / 0.25), P2 = s(t + (r2 ? 94 * (1 - (1 - (1 - o((e - 0.02) / 0.54)) ** 3)) : 0), h2 + d2, b2 * (1.29 - 0.29 * b2)), Z2 = s(-16, s(-106, u2, f(1.51, 1.63, e)), b2) - 84 * v2, S2 = I(2.66 * n2.now), A2 = 0.195 * L2 - 0.088 * w2 + 0.2 * y2 - 0.055 * x2 + 0.075 * k2 - 0.044 * C2 + 0.032 * p2 * I(m2 - 1.2) - 0.011 * S2, Q2 = 0.07 * L2 + 0.08 * y2 + 0.02 * x2 - 0.065 * k2 + 0.1 * C2 + 0.07 * p2, G2 = 0.083 * L2 - 0.08 * w2 - 0.11 * v2 + 0.094 * y2 - 0.09 * x2 + 0.066 * p2 * I(m2 - 2.47) + 0.044 * p2 + 0.043 * n2.x, R2 = 20 * L2 - 22 * w2 + 36 * y2 - 19 * x2 - 8 * S2 + 15 * p2 * I(m2 - 2.1), D2 = c((e - 0.74) / 0.044) + c((e - 1.69) / 0.054) + c((e - 3.53) / 0.062), q2 = s(n2.x, 0.94 - 0.31 * v2, f(0, 0.38, e)), z2 = s(n2.y, -0.23 * c((e - 0.59) / 0.21) + 0.85 * v2 + 0.37 * y2 + 0.11 * T(m2), f(0, 0.46, e));
  return { x: P2, y: Z2, size: s(l2 / a, 94, M2), angle: g2 * f(1.38, 1.65, e) - 0.106 * v2 + 0.05 * L2 - 0.057 * C2, squeeze: A2, bend: Q2, tilt: G2, dip: R2, lookX: q2, lookY: z2, open: o(1 - D2 - 0.14 * p2) * (1 - n2.blink) };
}
function V(e, t, a) {
  let l2 = t.guard;
  a && (e.tilt = 0.059 * t.x + 0.019 * I(1.73 * t.now)), l2 && (e.x -= l2.step * e.size / 1254, e.squeeze += l2.crouch, e.bend += l2.lean, e.tilt = e.tilt * (1 - l2.focus) + 0.096 * l2.nod, e.dip += 43 * l2.nod, e.lookX = s(t.x, 0.84, l2.focus), e.lookY = s(t.y, 0.6 * l2.nod - 0.25, l2.focus), e.open = s(e.open, 0.9 - 0.18 * l2.nod, l2.focus));
}
function W(e, t = 280) {
  let a = (function(e2, t2) {
    let a2, l3 = d(1254, 1254), r3 = d(1254, 1254), i3 = d(1254, 1254);
    i3.drawImage(e2, 0, 0);
    let n3 = i3.getImageData(390, 485, 630, 225), s2 = n3.data;
    for (let e3 = 0; e3 < s2.length; e3 += 4) {
      let t3 = s2[e3 + 2] - s2[e3];
      s2[e3 + 3] = 255 * o((t3 - 4) / 25);
    }
    i3.putImageData(n3, 390, 485);
    let c2 = new Path2D("M0 0H1254V865L990 855 Q967 853 941 831 Q902 800 823 813 Q736 802 671 807 Q544 838 395 832 Q355 835 306 849 L0 890Z");
    for (let t3 of (l3.save(), l3.clip(c2), l3.drawImage(e2, 0, 0), l3.restore(), l3.save(), l3.beginPath(), l3.moveTo(425, 570), l3.lineTo(550, 500), l3.lineTo(800, 442), l3.lineTo(979, 571), l3.lineTo(985, 698), l3.lineTo(761, 686), l3.quadraticCurveTo(550, 695, 425, 570), l3.clip(), [593, 845])) {
      l3.save(), l3.translate(t3, 604), l3.scale(1.38, 1);
      let e3 = l3.createRadialGradient(0, 0, 62, 0, 0, 122);
      e3.addColorStop(0, "#030203"), e3.addColorStop(0.55, "#030203"), e3.addColorStop(1, "#03020300"), l3.fillStyle = e3, l3.fillRect(-130, -130, 260, 260), l3.restore();
    }
    function u2(e3) {
      let a3 = Math.min(1254, 1.5 * t2), l4 = d(a3, a3), r4 = d(t2, t2);
      return l4.imageSmoothingQuality = "high", l4.drawImage(e3.canvas, 0, 0, a3, a3), r4.drawImage(l4.canvas, 0, 0, t2, t2), r4.canvas;
    }
    l3.restore(), r3.drawImage(e2, 0, 0), r3.globalCompositeOperation = "destination-out", r3.translate(0, -48), r3.fill(c2), r3.resetTransform(), r3.fillRect(0, 0, 1254, 738), r3.fillRect(0, 0, 308, 854), r3.fillRect(0, 0, 267, 890), r3.fillRect(966, 0, 300, 854), r3.fill(new Path2D("M0 750H360L268 896H0Z")), r3.globalCompositeOperation = "destination-over", r3.fillStyle = "#281913", r3.fill(new Path2D("M272 914 Q255 825 400 781L804 771 Q944 785 962 907Z")), r3.globalCompositeOperation = "source-over";
    let m3 = u2(l3), b3 = u2(r3);
    return (t3, l4, r4) => {
      let n4, s3, c3, u3, v2;
      r4 && !a2 && ((n4 = d(164, 180)).translate(-872, -890), n4.clip(new Path2D("M880 967 Q883 910 943 895 C1022 884 1053 974 1006 1035 Q961 1087 895 1045 Q874 1003 880 967Z")), n4.drawImage(e2, 0, 0), s3 = d(b3.width, b3.height), c3 = b3.width / 1254, s3.beginPath(), s3.moveTo(0, 0), s3.lineTo(b3.width, 0), s3.lineTo(b3.width, 880 * c3), s3.lineTo(957 * c3, 880 * c3), s3.bezierCurveTo(894 * c3, 889 * c3, 875 * c3, 973 * c3, 905 * c3, 1062 * c3), s3.lineTo(b3.width, 1085 * c3), s3.lineTo(b3.width, b3.height), s3.lineTo(0, b3.height), s3.clip(), s3.drawImage(b3, 0, 0), u3 = (function() {
        let e3 = d(360, 160), t4 = e3.createImageData(360, 160), a3 = t4.data, l5 = h(128);
        for (let e4 = 0; e4 < 160; e4++) for (let t5 = 0; t5 < 360; t5++) {
          let r5 = (e4 - 80) / 70, i4 = Math.max(0, 78 - t5) / 72, n5 = Math.sqrt(Math.max(0, 1 - r5 * r5 - i4 * i4));
          if (!n5) continue;
          let s4 = Math.sin(0.29 * (t5 + 32 * n5 + 0.16 * e4)), c4 = Math.pow(0.5 + 0.5 * s4, 6), h2 = (16 + 35 * n5 - 18 * r5 + 8 * s4 - 33 * c4 + (18 * (l5() - 0.5) + 4 * Math.sin(0.77 * t5 - 1.6 * e4))) * (1 - 0.48 * i4), d2 = 122 * f(0.69, 1, -r5), u4 = (360 * e4 + t5) * 4;
          a3[u4] = h2 + 9 + d2, a3[u4 + 1] = 0.85 * h2 + 0.63 * d2, a3[u4 + 2] = 0.79 * h2 + 0.32 * d2, a3[u4 + 3] = 255 * o(6 * n5);
        }
        return e3.putImageData(t4, 0, 0), e3.canvas;
      })(), v2 = [M(false), M(true)], a2 = { body: s3.canvas, draw: function(e3, t4) {
        let a3 = t4.x - 851, l5 = t4.y - 954, r5 = Math.hypot(a3, l5);
        e3.save(), e3.translate(851, 954), e3.rotate(Math.atan2(l5, a3)), e3.drawImage(u3, 0, 0, 78 + Math.min(280, r5), 160, -78, -80, 78 + r5, 160), e3.restore(), e3.save(), e3.translate(t4.x, t4.y), p(e3, -14, 34, 124, 98, "#0e0705", 0.72);
        let i4 = v2[Number(t4.dark)];
        e3.save(), e3.globalAlpha *= t4.opacity, e3.rotate(t4.angle), e3.scale(t4.projection, 1), e3.drawImage(i4.image, -150, -88), t4.ripple > 0 && (e3.translate(i4.tip[0], i4.tip[1]), (function(e4, t5, a4) {
          e4.save(), e4.globalAlpha *= a4, e4.rotate(0.17), p(e4, 0, 0, 111, 125, "#75d7ff", 0.36), p(e4, 7, 0, 57, 67, "#ffd797", 0.8);
          for (let l6 = 0; l6 < 3; l6++) {
            let r6 = (2 * t5 + l6 / 3) % 1, i5 = 18 + 124 * r6;
            e4.globalAlpha = a4 * Math.sin(Math.PI * r6) * 0.93, e4.lineWidth = 7 - 4 * r6, e4.strokeStyle = g(e4.createLinearGradient(0, -i5, 0, i5), [0, "#53d6ffee"], [0.48, "#b9faffb5"], [0.71, "#ffecbe"], [1, "#fba153"]), e4.beginPath(), e4.ellipse(0, 0, 0.39 * i5, i5, -0.16, 0.06 * l6, 6.14), e4.stroke();
          }
          e4.restore();
        })(e3, t4.t, t4.ripple * t4.opacity)), e3.restore(), e3.rotate(t4.roll), e3.drawImage(n4.canvas, -82, -91), e3.restore();
      } });
      let { x: L2, y: w2, size: y2, angle: x2, squeeze: I2, bend: T2, tilt: k2, lookX: C2, lookY: P2, open: S2 } = l4;
      for (let e3 of (t3.save(), t3.translate(L2, w2), t3.rotate(x2), t3.scale(-y2 / 1254, y2 / 1254), t3.transform(1 + 0.24 * I2 - (r4?.turn ?? 0), 0, -T2, 1 - I2, 0, 0), t3.translate(-627, -1182), t3.drawImage(r4 && a2 ? a2.body : b3, 0, 0, 1254, 1254), t3.save(), t3.translate(620 + 17 * C2, 812 + 11 * P2 + l4.dip), t3.rotate(k2), t3.scale(1, 1 + 0.42 * I2), t3.translate(-620, -803), t3.drawImage(m3, 0, 0, 1254, 1254), [-1, 1])) {
        let a3 = e3 < 0 ? 593 : 846, l5 = e3 < 0 ? 223 : 196;
        t3.save(), t3.translate(a3 + 23 * C2, 605 + 16 * P2), t3.rotate(0.09 * e3 * P2), t3.globalCompositeOperation = "lighter", t3.scale(1, Z(0.05, S2)), t3.drawImage(i3.canvas, a3 - l5 / 2, 508, l5, 166, -l5 / 2, -97, l5, 166), t3.restore();
      }
      t3.restore(), r4 && a2 && a2.draw(t3, r4), t3.restore();
    };
  })(e.mascot, t), l2 = O(0, 0), r2 = d(940, 600), i2 = d(88, 88);
  p(i2, 44, 44, 44, 44, "#efb46d", 0.56);
  let n2 = i2.canvas;
  function m2(e2, t2, a2, l3, r3, i3) {
    let h2 = [];
    for (let e3 = 0; e3 < 16; e3++) h2.push(H(t2 - 0.056 * e3, l3));
    let d2 = f(0, 0.15, t2);
    for (let [g2, p2, m3, b3, v2, M2] of R) {
      if (M2 < 0.56 !== i3) continue;
      let L2 = 0.46 + 0.34 * m3, w2 = (t2 / L2 + g2) % 1, y2 = w2 * L2, x2 = t2 - y2;
      if (x2 < 0) continue;
      let I2 = c((x2 - 0.75) / 0.27), T2 = c((x2 - 1.75) / 0.13), k2 = c((x2 - 0.88) / 0.09), C2 = f(0.14, 0.48, x2) * (0.31 + 1.08 * I2 + 0.53 * T2 + 0.69 * r3.speed), P2 = y2 / 0.056, Z2 = Math.floor(P2), S2 = s(h2[Z2], h2[Z2 + 1], P2 - Z2), A2 = p2 < 0.22 && x2 < 1.1, Q2 = A2 ? k2 : C2;
      if (Q2 < 0.01) continue;
      let G2 = A2 ? l3 + (v2 - 0.5) * 41 : S2 + (v2 < 0.29 ? -36 + 268 * v2 : 65 + 154 * v2) - 46 * I2, R2 = D(G2 += (A2 ? (v2 - 0.5) * 2 : v2 < 0.27 ? -1 : 1) * (1 - (1 - w2) ** 2) * (A2 ? 20 : 36 + 40 * I2 + 44 * r3.speed) * (0.34 + b3)) + 6 * (p2 - 0.55) - 4 * w2 * (1 - w2) * (0.8 + m3 * m3 * (A2 ? 22 : 24 + 71 * I2 + 34 * T2 + 43 * r3.speed)) * Q2;
      if (!(G2 < -70) && !(G2 > a2 + 70)) if (e2.globalAlpha = o(Q2 * (1 - w2) * d2 * (0.5 + 0.6 * b3)), b3 < 0.25) {
        let t3 = (0.35 + m3) * (0.42 + w2) * 48;
        e2.globalAlpha *= 0.41, e2.drawImage(n2, G2 - t3, R2 - 0.63 * t3, 2 * t3, 1.26 * t3);
      } else {
        let t3 = (0.23 + 0.83 * b3) * (1 - 0.54 * w2);
        u(e2, G2, R2, 1.25 * t3, t3, v2 > 0.37 ? "#ffdb97" : "#aa5c22");
      }
    }
    e2.globalAlpha = 1;
  }
  function b2(e2, t2, a2, l3) {
    e2.lineCap = "round", e2.beginPath(), l3(), e2.lineWidth = a2, e2.strokeStyle = t2, e2.stroke();
  }
  return function(t2, i3, s2, c2, h2, d2, v2, M2) {
    let L2 = i3 - c2 / (2 * s2) - 15 / s2;
    if (d2 < 0) {
      if (h2) return;
      let e2 = N(-1, L2, s2, c2, false, l2, v2);
      V(e2, v2, true), p(t2, e2.x + 5, -14, 0.47 * e2.size, 7, "#1a0a04", 0.21), p(t2, e2.x, -15, 29, 3.5, "#100805", 0.42), a(t2, e2, v2.guard), v2.guard && y(t2, L2, e2.y, e2.size, v2.guard.dust);
      return;
    }
    if (d2 > x || !M2) return;
    let w2 = O(d2, L2), P2 = N(d2, L2, s2, c2, h2, w2, v2);
    v2.guard && V(P2, v2, false);
    let S2 = f(0.01, 0.62, d2) * (1 - f(6.53, x, d2));
    t2.save(), t2.globalAlpha = S2, t2.drawImage(M2, 0, -150, i3, 150);
    let A2 = f(0.38, 0.98, d2);
    p(t2, w2.x + 101, -11, 204, 20, "#351606", 0.69 * A2), p(t2, w2.x + 13, -16, 85, 19, "#1b0806", 0.96 * A2), p(t2, w2.x + 9, -13, 55, 8, "#1b0806", 0.92 * A2), p(t2, w2.x + 111, -9, 147, 8, "#2a0c02", 0.86 * A2), p(t2, w2.x + 167, -14, 98, 18, "#190a06", 0.88 * A2), p(t2, w2.x + 81, -23, 192, 30, "#663518", 0.21 * A2), t2.restore();
    let Q2 = o((-P2.y - 16) / 109);
    if (p(t2, P2.x + 4 + 32 * Q2, -14, 49 + 22 * Q2, 7 + 7 * Q2, "#1a0a04", (0.21 + 0.46 * S2) * (1 - Q2)), p(t2, P2.x, -15, 32, 4.5, "#110704", (0.41 + 0.49 * S2) * k(-(11 * Q2))), m2(t2, d2, i3, L2, w2, false), w2.x > -380) {
      t2.save(), t2.beginPath(), t2.moveTo(-1, -250), t2.lineTo(i3 + 1, -250);
      for (let e2 = i3 + 1; e2 >= -2; e2 -= 1) t2.lineTo(e2, D(e2) + 1.2 * I(1.43 * e2) + 0.45 * I(2.59 * e2));
      t2.closePath(), t2.clip(), (function(t3, a2, l3, i4) {
        let { x: n3, y: o2, spine: s3, pitch: c3, gape: h3, radius: d3, theta: m3, seatY: v3, angle: M3 } = a2;
        function L3(e2, t4 = 1) {
          r2.drawImage(e2, -1.32 * t4, -1.32 * t4, 2.64 * t4, 2.64 * t4);
        }
        r2.setTransform(2, 0, 0, 2, 192, 406), r2.clearRect(-96, -203, 470, 300);
        for (let t4 = s3.length - 1; t4 >= 0; t4--) {
          let { u: a3, y: l4, r: i5, a: n4, q: o3 } = s3[t4];
          l4 - i5 > 0 || (r2.save(), r2.translate(a3, l4), r2.rotate(n4), r2.scale(i5 * o3, i5), u(r2, 0, 0, 0.624, 0.97, "#24120e"), L3(e["band" + t4 % 4]), r2.restore());
        }
        r2.save(), r2.translate(0, o2), r2.rotate(c3), r2.scale(d3 * h3, d3);
        let w3 = g(r2.createRadialGradient(0.095, 0.01, 0.17, -0.116, 0, 0.97), [0, "#060405"], [0.43, "#130807"], [0.77, "#42200f"], [1, "#25150f"]);
        u(r2, -0.096, 0, 0.596, 0.924, w3);
        for (let t4 = 2; t4 >= 0; t4--) r2.save(), r2.translate(0.025 * t4 + 0.016 * I(m3 - 0.4 * t4), 0.015 * t4 * I(m3 - 0.25 * t4)), r2.scale(1 + 0.03 * t4 * I(m3 - 0.6 * t4), 1 + 0.037 * t4 * I(m3 - 0.6 * t4)), L3(e["tooth" + t4]), r2.restore();
        L3(e.collar), r2.restore(), r2.save(), r2.globalCompositeOperation = "source-atop", (function(e2, t4) {
          let { u: a3, y: l4, r: r3, a: i5, q: n4 } = t4.spine[2];
          e2.save(), e2.translate(a3, l4), e2.rotate(i5), e2.scale(n4 * r3 / 55, r3 / 55);
          let o3 = () => {
            e2.ellipse(0, 0, 35.6, 55.5, 0, -1.8, 1.68);
          }, s4 = g(e2.createLinearGradient(0, -56, 0, 27), [0, "#e5974e"], [0.05, "#975631"], [0.36, "#49271a"], [1, "#130c0a"]);
          e2.save(), e2.translate(3, 1), b2(e2, "#190b0877", 10, o3), e2.restore(), b2(e2, "#1b0b08", 6.9, o3), b2(e2, s4, 5.4, o3), e2.save(), e2.translate(-1, -1), b2(e2, "#eeb47370", 0.76, o3), e2.restore(), e2.translate(29.43, -30.53), p(e2, 1, 4, 10, 8, "#150b07", 0.8), u(e2, 0, 0, 4.9, 4.9, "#200e05"), u(e2, 0, 0, 4, 4, g(e2.createLinearGradient(-2, -4, 2, 4), [0, "#ffdda2"], [0.42, "#f8ae4f"], [0.69, "#79441a"], [1, "#f7a943"])), u(e2, 0.5, 0.5, 2.65, 2.65, "#34160b"), u(e2, -2, -2, 0.9, 0.9, "#ffe198"), e2.restore();
        })(r2, a2);
        let y2 = g(r2.createLinearGradient(0, -57, 0, -5), [0, "#1e0b0300"], [0.52, "#1b090642"], [0.86, "#3a170c99"], [1, "#d48d45cc"]);
        r2.fillStyle = y2, r2.fillRect(-89, -57, 455, 70);
        let x2 = Z(0, v3 - l3.y), T2 = f(1.05, 1.63, i4);
        for (let e2 of (r2.save(), r2.translate(l3.x - n3, v3), r2.rotate(M3), p(r2, 18 + 0.2 * x2, 12, 51 + 0.33 * x2, 18 + 0.15 * x2, "#21120b", 0.72 * T2), p(r2, 6, 4, 38 + 0.21 * x2, 10 + 0.06 * x2, "#130905", 0.83 * T2 * k(-x2 / 26)), [-14, 14])) p(r2, e2, 1, 13, 4.6, "#080608", T2 * k(-x2 / 5));
        p(r2, -8, 5, 30, 6, "#3ebad9", 0.085 * T2), r2.restore(), r2.restore(), t3.drawImage(r2.canvas, -96 + n3, -203, 470, 300);
      })(t2, w2, P2, d2), (function(e2, t3, a2, l3) {
        let { x0: r3, y0: i4 } = (function(e3) {
          let { u: t4, y: a3, r: l4, a: r4, q: i5 } = e3.spine[2], n4 = 0.535 * i5 * l4, o3 = -0.555 * l4;
          return { x0: e3.x + t4 + T(r4) * n4 - I(r4) * o3, y0: a3 + I(r4) * n4 + T(r4) * o3 };
        })(t3), n3 = f(1.47, 1.63, l3), o2 = -a2.size * (0.225 + 0.162 * a2.bend), s3 = a2.size * (-0.158 * (1 - a2.squeeze)), c3 = a2.x + T(a2.angle) * o2 - I(a2.angle) * s3, h3 = a2.y + I(a2.angle) * o2 + T(a2.angle) * s3, d3 = 8 + 5 * I(t3.theta - 2.1) * t3.speed + 14 * (1 - n3);
        e2.save(), e2.globalAlpha = n3;
        let u2 = () => {
          e2.moveTo(r3, i4), e2.quadraticCurveTo((r3 + c3) / 2 + d3, (i4 + h3) / 2 + d3, c3, h3);
        };
        e2.save(), e2.translate(3, 4), b2(e2, "#1a090665", 2.7, u2), e2.restore(), b2(e2, "#26130a", 2.5, u2), e2.translate(-0.5, -0.6), b2(e2, "#e2ac6b", 0.82, u2), e2.restore();
      })(t2, w2, P2, d2), t2.restore();
    }
    let G2 = f(0.47, 0.86, d2) * (1 - f(5.94, 6.64, d2));
    for (let e2 = 0; e2 < 95; e2++) {
      let [a2, l3, r3, i4, o2] = R[e2], s3 = w2.x - 51 + 301 * a2, f2 = D(s3), c3 = I(C * a2) ** 0.45 * (0.7 + 0.3 * T(22 * a2 - 5 * d2)), h3 = (8 + 16 * l3) * c3;
      t2.globalAlpha = G2 * c3 * (0.13 + 0.084 * l3), h3 > 0.4 && t2.drawImage(n2, s3 - h3, f2 - 0.96 * h3, 2 * h3, 1.28 * h3), t2.globalAlpha = G2;
      for (let e3 = 0; e3 < 3; e3++) {
        let a3 = (i4 + 0.33 * e3 + d2 * (1 + o2)) % 1;
        t2.globalAlpha = G2 * (1 - a3) * c3 * 0.84, u(t2, s3 + 17 * a3, f2 + 2 - 4 * a3 * (1 - a3) * c3 * (5 + 12 * o2), 0.37 + r3, 0.34 + 0.48 * r3, l3 > 0.46 ? "#fdc47b" : "#974f1c");
      }
    }
    t2.globalAlpha = 1, P2.x > -75 && a(t2, P2, v2.guard), v2.guard && y(t2, L2, P2.y, P2.size, v2.guard.dust), m2(t2, d2, i3, L2, w2, true);
  };
}
export {
  v as Duel,
  x as duration,
  q as makeGround,
  W as makeScene
};
