// 攻略対象の島のカード（.islc）の画像を押すと、島を 3D で見る窓を開く。データは island/v/<id>.bin（作り方は .claude/rules/tusbneo.md）。
// 「解説」はカードの「敵・報酬・仕掛け」の写し。
// 住所の #v254 で、その島の窓を開いた状態にできる。外部の部品は使わない（WebGL2）。
(function () {
  var cards = [].slice.call(document.querySelectorAll('.wk .islc')); if (!cards.length) return;
  var dlg, cv, gl, U, at = -1, seq = 0, D = null, M = null, cam = {}, spin = false, raf = 0, cutT = 0, bufs = [];
  var $ = function (s) { return dlg.querySelector(s); };
  cards.forEach(function (c, i) {
    var a = c.querySelector('a'); if (!a) return;
    a.classList.add('v3'); a.setAttribute('aria-label', c.querySelector('h3').textContent + 'を3Dで見る');
    a.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); open(i); });
  });

  function make() {
    dlg = document.createElement('dialog'); dlg.className = 'v3d';
    dlg.innerHTML = '<div class="v3h"><button type="button" data-k="prev" aria-label="前の島">◀</button><b></b><button type="button" data-k="next" aria-label="次の島">▶</button><button type="button" data-k="info" aria-expanded="false">解説</button><button type="button" data-k="close" aria-label="閉じる">✕</button></div>' +
      '<div class="v3b"><div class="v3s"><canvas tabindex="0" aria-label="島の3D。ドラッグで回す"></canvas><p class="v3m" role="status"></p></div><aside class="v3i" aria-label="島の解説"></aside></div>' +
      '<div class="v3f"><label>高さで切る <input type="range" min="0"><span class="v3y"></span></label><label><input type="checkbox">自動で回す</label><button type="button" data-k="reset">最初の向き</button><small>ドラッグで回す・ホイールや2本指で拡大・右ドラッグで動かす</small></div>';
    document.getElementById('wk').appendChild(dlg); cv = $('canvas');
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) return dlg.close();
      var k = e.target.dataset.k; if (k === 'close') dlg.close(); else if (k === 'prev') open(at - 1); else if (k === 'next') open(at + 1); else if (k === 'reset') home(); else if (k === 'info') info($('.v3i').hidden);
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft') open(at - 1); else if (e.key === 'ArrowRight') open(at + 1);
    });
    dlg.addEventListener('close', function () { seq++; free(); D = M = null; cancelAnimationFrame(raf); raf = 0; history.replaceState(null, '', '#' + cards[at].id); });
    $('input[type=range]').oninput = function () { $('.v3y').textContent = (+this.value + 1) + 'メートルまで'; clearTimeout(cutT); cutT = setTimeout(build, D && D.n > 150000 ? 120 : 20); };
    $('input[type=checkbox]').onchange = function () { spin = this.checked; draw(); };
    info(innerWidth > 900);
    drag(); new ResizeObserver(draw).observe(cv); init();
  }

  function info(on) { $('.v3i').hidden = !on; $('[data-k=info]').setAttribute('aria-expanded', on); }

  function open(i) {
    if (!dlg) make();
    i = (i + cards.length) % cards.length; at = i; var c = cards[i], id = c.id.slice(1), my = ++seq;
    $('b').textContent = c.querySelector('h3').textContent; var n = c.querySelector('.isli'), o = $('.v3i'); o.replaceChildren(); if (n) o.appendChild(n.cloneNode(true)); o.scrollTop = 0; msg('読み込んでいます…'); free(); D = M = null; draw();
    if (!dlg.open) dlg.showModal();
    history.replaceState(null, '', '#v' + id);
    if (!gl) return msg('このブラウザでは3Dを表示できません。');
    fetch('island/v/' + id + '.bin').then(function (r) { if (!r.ok) throw 0; return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).then(function (b) {
      if (my !== seq) return;
      var u = new Uint8Array(b), e = u.indexOf(10), h = JSON.parse(new TextDecoder().decode(u.subarray(0, e))), n = h.n, o = e + 1;
      function w() { var v = new Uint16Array(b.slice(o, o + n * 2)); o += n * 2; return v; }
      h.x = w(); h.z = w(); h.p = w(); h.y = u.subarray(o, o + n); h.m = u.subarray(o + n, o + 2 * n); D = h;
      var r = $('input[type=range]'); r.max = h.size[1] - 1; r.value = r.max; r.oninput(); clearTimeout(cutT); home(); build(); msg('');
    }).catch(function () { if (my === seq) msg('島を読み込めませんでした。通信を確かめて、もう一度押してください。'); });
  }
  function msg(t) { var m = $('.v3m'); m.textContent = t; m.hidden = !t; }

  // 見える面だけの頂点を作る。位置は 16 分の 1 ブロックの単位、4つ目は面の向き
  var F = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], Q = [[0, 0], [1, 0], [1, 1], [0, 1]], SH = [.68, .68, 1, .5, .84, .84], FULL = [[0, 0, 0, 16, 16, 16]];
  function build() {
    if (!D) return; var top = +$('input[type=range]').value, out = [part(0), part(1)]; free(); M = out.map(upload); draw();
    function part(t) {
      var pass, k = 0, P, C;
      for (pass = 0; pass < 2; pass++) {
        if (pass) { P = new Int16Array(k * 16); C = new Uint8Array(k * 16); k = 0; }
        for (var i = 0; i < D.n; i++) {
          var y = D.y[i]; if (y > top) continue; var q = D.pal[D.p[i]]; if ((q[1] > 0 ? 1 : 0) !== t) continue;
          var B = q[2] || FULL, m = D.m[i]; if (y === top) m &= ~4;
          for (var b = 0; b < B.length; b++) for (var f = 0, x = B[b]; f < 6; f++) {
            var a = f >> 1, s = !(f & 1), e = s ? x[a + 3] : x[a];
            if ((m >> f & 1) && e === (s ? 16 : 0)) continue;
            if (pass) put(P, C, k, i, x, f, a, e, q);
            k++;
          }
        }
      }
      return { P: P, C: C, n: k };
    }
  }
  function put(P, C, k, i, x, f, a, e, q) {
    var a1 = (a + 1) % 3, a2 = (a + 2) % 3, o = [D.x[i] * 16 - D.size[0] * 8, D.y[i] * 16 - D.size[1] * 8, D.z[i] * 16 - D.size[2] * 8];
    var h = (Math.imul(D.x[i] * 73856093 ^ D.y[i] * 19349663 ^ D.z[i] * 83492791, 2654435761) >>> 28) / 15, g = SH[f] * (.95 + .09 * h), c = q[0], v = [0, 0, 0];
    for (var j = 0; j < 4; j++) {
      v[a] = e; v[a1] = x[a1 + (Q[j][0] ? 3 : 0)]; v[a2] = x[a2 + (Q[j][1] ? 3 : 0)]; var w = (k * 4 + j) * 4;
      P[w] = o[0] + v[0]; P[w + 1] = o[1] + v[1]; P[w + 2] = o[2] + v[2]; P[w + 3] = a;
      C[w] = Math.min(255, (c >> 16) * g); C[w + 1] = Math.min(255, (c >> 8 & 255) * g); C[w + 2] = Math.min(255, (c & 255) * g); C[w + 3] = q[1] || 255;
    }
  }

  function init() {
    gl = cv.getContext('webgl2', { antialias: true }); if (!gl) return;
    var pr = gl.createProgram();
    [[gl.VERTEX_SHADER, '#version 300 es\nlayout(location=0)in vec4 p;layout(location=1)in vec4 c;uniform mat4 m;out vec4 v;out vec3 q;flat out int a;void main(){q=p.xyz/16.;a=int(p.w);v=c;gl_Position=m*vec4(q,1.);}'],
     [gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;in vec4 v;in vec3 q;flat in int a;uniform vec3 h;out vec4 o;void main(){vec3 r=q+h;vec2 u=a==0?r.yz:a==1?r.xz:r.xy;vec2 d=fwidth(u),f=abs(fract(u-.5)-.5);float e=1.-min(smoothstep(0.,d.x*1.4,f.x),smoothstep(0.,d.y*1.4,f.y));float z=clamp(1.2-max(d.x,d.y)*8.,0.,1.);o=vec4(v.rgb*(1.-.22*e*z),v.a);}']
    ].forEach(function (s) { var x = gl.createShader(s[0]); gl.shaderSource(x, s[1]); gl.compileShader(x); gl.attachShader(pr, x); });
    gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = null; return; }
    gl.useProgram(pr); U = { m: gl.getUniformLocation(pr, 'm'), h: gl.getUniformLocation(pr, 'h') };
    gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }
  function free() { if (gl) bufs.forEach(function (b) { b[0] ? gl.deleteVertexArray(b[1]) : gl.deleteBuffer(b[1]); }); bufs = []; M = null; }
  function upload(g) {
    var va = gl.createVertexArray(); bufs.push([1, va]); gl.bindVertexArray(va);
    function buf(t, d) { var b = gl.createBuffer(); bufs.push([0, b]); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); }
    buf(gl.ARRAY_BUFFER, g.P); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.SHORT, false, 0, 0);
    buf(gl.ARRAY_BUFFER, g.C); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 0, 0);
    var I = new Uint32Array(g.n * 6); for (var i = 0, j = 0, v = 0; i < g.n; i++, v += 4) { I[j++] = v; I[j++] = v + 1; I[j++] = v + 2; I[j++] = v; I[j++] = v + 2; I[j++] = v + 3; }
    buf(gl.ELEMENT_ARRAY_BUFFER, I); return { va: va, n: I.length };
  }

  function home() {
    if (!D) return; var s = D.size;
    cam = { a: (45 + 90 * D.yaw) * Math.PI / 180, e: .5, r: Math.hypot(s[0], s[1], s[2]) / 2 || 1, t: [0, 0, 0] }; cam.d = cam.r * 2.35 + 2; draw();
  }
  function draw() { if (!raf && dlg && dlg.open && gl) raf = requestAnimationFrame(frame); }
  function frame() {
    raf = 0; var r = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * r), h = Math.round(cv.clientHeight * r);
    if (!w || !h) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    gl.viewport(0, 0, w, h); gl.clearColor(.612, .78, .91, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (!D || !M) return;
    if (spin) cam.a += .006;
    var ca = Math.cos(cam.a), sa = Math.sin(cam.a), ce = Math.cos(cam.e), se = Math.sin(cam.e), as = w / h, f = 2.4 * Math.min(1, as), t = cam.t;
    var X = [ca, 0, -sa], Z = [ce * sa, se, ce * ca], Y = [-se * sa, ce, -se * ca], E = [t[0] + Z[0] * cam.d, t[1] + Z[1] * cam.d, t[2] + Z[2] * cam.d];
    var fr = cam.d + cam.r * 2 + Math.hypot(t[0], t[1], t[2]), nr = Math.max(.1, Math.min(fr / 3000 + .1, 4)), A = (fr + nr) / (nr - fr), B = 2 * fr * nr / (nr - fr), m = new Float32Array(16);
    var tx = -dot(X, E), ty = -dot(Y, E), tz = -dot(Z, E);
    for (var i = 0; i < 3; i++) { m[i * 4] = X[i] * f / as; m[i * 4 + 1] = Y[i] * f; m[i * 4 + 2] = Z[i] * A; m[i * 4 + 3] = -Z[i]; }
    m[12] = tx * f / as; m[13] = ty * f; m[14] = tz * A + B; m[15] = -tz;
    gl.uniformMatrix4fv(U.m, false, m); gl.uniform3f(U.h, D.size[0] / 2, D.size[1] / 2, D.size[2] / 2);
    M.forEach(function (g, i) { if (!g.n) return; i ? gl.enable(gl.BLEND) : gl.disable(gl.BLEND); gl.depthMask(!i); gl.bindVertexArray(g.va); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_INT, 0); });
    cam.X = X; cam.Y = Y; if (spin) draw();
  }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }

  function drag() {
    var P = new Map(), btn = 0;
    function zoom(k) { cam.d = Math.max(2, Math.min(cam.r * 8 + 10, cam.d * k)); }
    function pan(x, y) { if (!cam.X) return; var k = cam.d / cv.clientHeight / 1.2; for (var i = 0; i < 3; i++) cam.t[i] += (-x * cam.X[i] + y * cam.Y[i]) * k; }
    cv.oncontextmenu = function (e) { e.preventDefault(); };
    cv.onpointerdown = function (e) { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); btn = e.button; };
    cv.onpointermove = function (e) {
      var p = P.get(e.pointerId); if (!p || !D) return; var x = e.clientX - p[0], y = e.clientY - p[1];
      if (P.size > 1) {
        var o; P.forEach(function (v, k) { if (k !== e.pointerId) o = v; });
        zoom(Math.hypot(p[0] - o[0], p[1] - o[1]) / Math.max(1, Math.hypot(e.clientX - o[0], e.clientY - o[1]))); pan(x / 2, y / 2);
      } else if (btn === 2 || e.shiftKey) pan(x, y);
      else { cam.a -= x * .008; cam.e = Math.max(-1.5, Math.min(1.5, cam.e + y * .008)); }
      P.set(e.pointerId, [e.clientX, e.clientY]); draw();
    };
    cv.onpointerup = cv.onpointercancel = function (e) { P.delete(e.pointerId); };
    cv.addEventListener('wheel', function (e) { e.preventDefault(); if (D) { zoom(Math.exp(Math.max(-200, Math.min(200, e.deltaY)) * .0012)); draw(); } }, { passive: false });
  }

  function hash() { var m = location.hash.match(/^#v(\d+)$/), i = m ? cards.findIndex(function (c) { return c.id === 'i' + m[1]; }) : -1; if (i >= 0) { cards[i].scrollIntoView(); open(i); } }
  window.addEventListener('hashchange', hash); hash();
})();
