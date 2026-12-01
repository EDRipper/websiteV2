// The doodles that move on hover: the Jansen linkage, the Turing patterns, the windmill,
// the plane, the sticker, the video, the letters and the agent. Each
// runs while its row is hovered or focused; on touch screens, while the row sits
// in the middle band of the screen. Everything else on the list is a still drawing.

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = matchMedia('(hover: hover)').matches;

type Player = { play(): void; stop(): void };
const players = new Map<Element, Player[]>();

const NS = 'http://www.w3.org/2000/svg';

/* ── Jansen linkage: the strandbeest leg, solved live from Theo Jansen's holy numbers ── */
function linkage(svg: SVGSVGElement): Player {
	const g = svg.querySelector('.linkage')!;
	const L = { a: 38, b: 41.5, c: 39.3, d: 40.1, e: 55.8, f: 39.4, g: 36.7, h: 65.7, i: 49, j: 50, k: 61.9, l: 7.8, m: 15 };
	type P = { x: number; y: number };
	const cc = (p: P, r1: number, q: P, r2: number, s: number): P => {
		const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
		const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
		const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
		const mx = p.x + (a * dx) / d, my = p.y + (a * dy) / d;
		return { x: mx - (s * h * dy) / d, y: my + (s * h * dx) / d };
	};
	const solve = (t: number) => {
		const O = { x: 0, y: 0 }, A = { x: -L.a, y: -L.l };
		const C = { x: L.m * Math.cos(t), y: L.m * Math.sin(t) };
		// A–E is d (40.1) and B–E is e (55.8). Branches checked by rendering the
		// whole cycle: B above the pivot, D below, E out to the left, foot at the
		// bottom, every bar holding its length.
		const B = cc(A, L.b, C, L.j, 1), D = cc(A, L.c, C, L.k, -1);
		const E = cc(A, L.d, B, L.e, 1), F = cc(E, L.f, D, L.g, -1), G = cc(F, L.h, D, L.i, -1);
		return { O, A, B, C, D, E, F, G };
	};
	// Fit the whole sweep into the 64×44 box (y flipped: maths is up, SVG is down).
	let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
	const foot: P[] = [];
	for (let t = 0; t < Math.PI * 2; t += 0.05) {
		const p = solve(t);
		foot.push(p.G);
		for (const q of Object.values(p)) {
			x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, -q.y); y1 = Math.max(y1, -q.y);
		}
	}
	const s = Math.min(60 / (x1 - x0), 41 / (y1 - y0));
	const ox = 32 - ((x0 + x1) / 2) * s, oy = 22 - ((y0 + y1) / 2) * s;
	const X = (p: P) => (ox + p.x * s).toFixed(2), Y = (p: P) => (oy - p.y * s).toFixed(2);

	const mk = (tag: string, cls = '') => {
		const el = document.createElementNS(NS, tag);
		if (cls) el.setAttribute('class', cls);
		g.appendChild(el);
		return el;
	};
	const trace = mk('path', 'faint dash');
	trace.setAttribute('d', 'M' + foot.map((p) => `${X(p)} ${Y(p)}`).join(' L') + 'Z');
	const pairs = ['AB', 'BC', 'AD', 'CD', 'AE', 'BE', 'EF', 'DF', 'FG', 'DG', 'OC'] as const;
	const bars = pairs.map(() => mk('line', 'thin'));
	const pivots = [mk('circle', 'paper'), mk('circle', 'paper')];
	pivots.forEach((c) => c.setAttribute('r', '1.3'));
	const toe = mk('circle', 'me');
	toe.setAttribute('r', '1.9');

	let t = 2.2, raf = 0, last = 0;
	const draw = () => {
		const p = solve(t) as Record<string, P>;
		pairs.forEach(([a, b], i) => {
			bars[i].setAttribute('x1', X(p[a])); bars[i].setAttribute('y1', Y(p[a]));
			bars[i].setAttribute('x2', X(p[b])); bars[i].setAttribute('y2', Y(p[b]));
		});
		[p.O, p.A].forEach((q, i) => { pivots[i].setAttribute('cx', X(q)); pivots[i].setAttribute('cy', Y(q)); });
		toe.setAttribute('cx', X(p.G)); toe.setAttribute('cy', Y(p.G));
	};
	draw();
	const tick = (now: number) => {
		const dt = Math.min(0.05, (now - last) / 1000 || 0);
		last = now;
		t -= dt * 2.6; // ~2.4s per crank turn
		draw();
		raf = requestAnimationFrame(tick);
	};
	return {
		play() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } },
		stop() { cancelAnimationFrame(raf); raf = 0; }
	};
}

/* ── Turing patterns: Gray–Scott reaction–diffusion. Each play flips spots ⇄ stripes. ── */
function turing(canvas: HTMLCanvasElement): Player {
	const W = canvas.width, H = canvas.height, N = W * H;
	let u = new Float32Array(N).fill(1), v = new Float32Array(N);
	let u2 = new Float32Array(N), v2 = new Float32Array(N);
	const REGIMES = [
		{ f: 0.0367, k: 0.0649 }, // spots
		{ f: 0.029, k: 0.057 } // stripes
	];
	let regime = 0;
	const ctx = canvas.getContext('2d')!;
	const img = ctx.createImageData(W, H);
	let ink = [27, 26, 24];
	const readInk = () => {
		const c = getComputedStyle(canvas).color.match(/\d+/g);
		if (c) ink = c.slice(0, 3).map(Number);
	};
	const seed = (cx: number, cy: number, r = 3) => {
		for (let y = -r; y <= r; y++)
			for (let x = -r; x <= r; x++) {
				const i = ((cy + y + H) % H) * W + ((cx + x + W) % W);
				v[i] = 0.5 + Math.random() * 0.2; u[i] = 0.5;
			}
	};
	for (let n = 0; n < 9; n++) seed((Math.random() * W) | 0, (Math.random() * H) | 0, 2);

	const step = () => {
		const { f, k } = REGIMES[regime];
		for (let y = 0; y < H; y++) {
			const yu = ((y - 1 + H) % H) * W, yd = ((y + 1) % H) * W, yc = y * W;
			for (let x = 0; x < W; x++) {
				const xl = (x - 1 + W) % W, xr = (x + 1) % W, i = yc + x;
				const lu = 0.2 * (u[yc + xl] + u[yc + xr] + u[yu + x] + u[yd + x]) + 0.05 * (u[yu + xl] + u[yu + xr] + u[yd + xl] + u[yd + xr]) - u[i];
				const lv = 0.2 * (v[yc + xl] + v[yc + xr] + v[yu + x] + v[yd + x]) + 0.05 * (v[yu + xl] + v[yu + xr] + v[yd + xl] + v[yd + xr]) - v[i];
				const uvv = u[i] * v[i] * v[i];
				u2[i] = u[i] + (1.0 * lu - uvv + f * (1 - u[i]));
				v2[i] = v[i] + (0.5 * lv + uvv - (k + f) * v[i]);
			}
		}
		[u, u2] = [u2, u]; [v, v2] = [v2, v];
	};
	const paint = () => {
		const d = img.data;
		for (let i = 0; i < N; i++) {
			const a = Math.max(0, Math.min(1, (v[i] - 0.17) * 14));
			d[i * 4] = ink[0]; d[i * 4 + 1] = ink[1]; d[i * 4 + 2] = ink[2]; d[i * 4 + 3] = a * 255;
		}
		ctx.putImageData(img, 0, 0);
	};
	readInk();
	matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readInk(); paint(); });

	// Grow a first pattern in idle time, so it has something to show at rest.
	let warm = 0;
	const warmup = () => {
		for (let n = 0; n < 150; n++) step();
		paint();
		if ((warm += 150) < 2400) requestIdleCallback ? requestIdleCallback(warmup) : setTimeout(warmup, 16);
	};
	const io = new IntersectionObserver((es) => {
		if (es[0].isIntersecting) { io.disconnect(); warmup(); }
	}, { rootMargin: '400px' });
	io.observe(canvas);

	// Once it starts changing it plays out in full (spots all the way to stripes, or
	// back), even if you've moved on. Hovering again mid-change doesn't restart it.
	const RUN = 3000; // steps for the new pattern to settle
	let raf = 0, left = 0;
	const tick = () => {
		const n = Math.min(15, left);
		for (let i = 0; i < n; i++) step();
		left -= n;
		paint();
		raf = left > 0 ? requestAnimationFrame(tick) : 0;
	};
	return {
		play() {
			if (raf) return;
			regime = 1 - regime;
			for (let n = 0; n < 4; n++) seed((Math.random() * W) | 0, (Math.random() * H) | 0, 2);
			left = RUN;
			raf = requestAnimationFrame(tick);
		},
		stop() {}
	};
}

/* ── Windmill: hover and the sails pick up speed; leave and they coast to a stop ── */
function windmill(svg: SVGSVGElement): Player {
	const sails = svg.querySelector('.sails')!;
	const TOP = 120; // degrees per second at full speed
	let angle = 18, speed = 0, target = 0, raf = 0, last = 0;
	const tick = (now: number) => {
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		// Heavy sails: slow to get going, slower still to stop.
		speed += (target - speed) * (1 - Math.exp(-dt * (target ? 1.6 : 0.9)));
		angle = (angle + speed * dt) % 360;
		sails.setAttribute('transform', `rotate(${angle.toFixed(2)} 32 15)`);
		raf = target || speed > 0.5 ? requestAnimationFrame(tick) : 0;
	};
	const go = () => {
		if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
	};
	return {
		play() { target = TOP; go(); },
		stop() { target = 0; go(); }
	};
}

// Fellowship: the plane I flew out on. Hover and it hits turbulence: bumps and
// wobbles from a few out-of-step waves plus the odd sudden drop, easing in and
// settling back to level flight when you leave. Never loops the same way twice.
function flight(svg: SVGSVGElement): Player {
	const plane = svg.querySelector<SVGGElement>('.plane')!;
	const wind = svg.querySelector<SVGGElement>('.wind')!;
	const gusts = [...wind.querySelectorAll<SVGPathElement>('path')];
	const lag = [0, 13, 24]; // so the gusts don't arrive in step
	let k = 0, target = 0, t = 0, drop = 0, nextDrop = 0.5, last = 0, raf = 0;
	const tick = (now: number) => {
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		t += dt;
		k += (target - k) * (1 - Math.exp(-dt * (target ? 3 : 2)));
		nextDrop -= dt;
		if (target && nextDrop <= 0) {
			drop = 1.6 + Math.random() * 1.6; // a pocket of air: down fast...
			nextDrop = 0.5 + Math.random() * 1.1;
		}
		drop *= Math.exp(-dt * 5); // ...then it claws back up
		const y = k * (1.1 * Math.sin(t * 7.3) + 0.7 * Math.sin(t * 12.9 + 1.3) + 0.4 * Math.sin(t * 23 + 0.4)) + drop * k;
		const a = k * (2.4 * Math.sin(t * 5.1 + 0.5) + 1.3 * Math.sin(t * 11.3) + 0.6 * Math.sin(t * 19.7 + 2));
		const x = k * 0.7 * Math.sin(t * 3.1);
		plane.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${a.toFixed(2)} 34 21)`);
		// Wind streaming past, faster in a gust (when it drops).
		wind.style.opacity = (k * 0.9).toFixed(3);
		const run = t * (38 + drop * 14);
		gusts.forEach((g, i) => (g.style.strokeDashoffset = (-(run + lag[i]) % 40).toFixed(2)));
		raf = target || k > 0.01 ? requestAnimationFrame(tick) : 0;
		if (!raf) {
			plane.removeAttribute('transform');
			wind.style.opacity = '0';
		}
	};
	const go = () => {
		if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
	};
	return {
		play() { target = 1; go(); },
		stop() { target = 0; go(); }
	};
}

// A loop that, when asked to stop, plays out to the end of its cycle first, so
// nothing freezes mid-air. render(t) draws time t in [0, period).
function cycle(period: number, render: (t: number) => void, onWrap?: () => void): Player {
	let t = 0, playing = false, raf = 0, last = 0;
	const tick = (now: number) => {
		t += Math.min(0.05, (now - last) / 1000);
		last = now;
		if (t >= period) {
			t -= period;
			onWrap?.();
			if (!playing) {
				t = 0;
				render(0);
				raf = 0;
				return;
			}
		}
		render(t);
		raf = requestAnimationFrame(tick);
	};
	return {
		play() {
			playing = true;
			if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
		},
		stop() { playing = false; }
	};
}
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => { v = clamp01(v); return v * v * (3 - 2 * v); };

// Stickers: the corner peels further back while you're over it, fluttering a
// little, and lays flat again when you leave.
function sticker(svg: SVGSVGElement): Player {
	const body = svg.querySelector<SVGPathElement>('.peel-body')!;
	const flap = svg.querySelector<SVGPathElement>('.peel-flap')!;
	const draw = (d: number) => {
		body.setAttribute('d', `M${15 + d} 40 H40 Q49 40 49 31 V13 Q49 4 40 4 H24 Q15 4 15 13 V${40 - d}`);
		flap.setAttribute('d', `M15 ${40 - d} L${15 + d} 40 Q${15 + d * 0.98} ${40 - d * 0.62} ${15 + d} ${40 - d} Q${15 + d * 0.38} ${40 - d * 0.98} 15 ${40 - d} Z`);
	};
	let k = 0, target = 0, t = 0, last = 0, raf = 0;
	const tick = (now: number) => {
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		t += dt;
		k += (target - k) * (1 - Math.exp(-dt * (target ? 5 : 4)));
		draw(9 + k * (11 + 0.8 * Math.sin(t * 8.5) + 0.4 * Math.sin(t * 13.7)));
		raf = target || k > 0.005 ? requestAnimationFrame(tick) : 0;
		if (!raf) draw(9);
	};
	const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
	return { play() { target = 1; go(); }, stop() { target = 0; go(); } };
}

// Flagship: hover plays the video. The scrubber runs along the bar and the
// button turns to pause; leave and it pauses right where it got to.
function video(svg: SVGSVGElement): Player {
	const tri = svg.querySelector<SVGPathElement>('.play-tri')!;
	const pause = svg.querySelector<SVGPathElement>('.pause')!;
	const prog = svg.querySelector<SVGPathElement>('.prog')!;
	const scrub = svg.querySelector<SVGCircleElement>('.scrub')!;
	let x = 31, hold = 0, playing = false, raf = 0, last = 0;
	const draw = () => {
		prog.setAttribute('d', `M14 39 H${x.toFixed(2)}`);
		scrub.setAttribute('cx', x.toFixed(2));
	};
	const tick = (now: number) => {
		const dt = Math.min(0.05, (now - last) / 1000);
		last = now;
		if (hold > 0) {
			hold -= dt;
			if (hold <= 0) x = 14; // the end: back to the start
		} else {
			x += dt * 4.2;
			if (x >= 50) { x = 50; hold = 0.7; }
		}
		draw();
		raf = playing ? requestAnimationFrame(tick) : 0;
	};
	const show = (on: boolean) => {
		tri.setAttribute('opacity', on ? '0' : '1');
		pause.setAttribute('opacity', on ? '1' : '0');
	};
	return {
		play() {
			playing = true;
			show(true);
			if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
		},
		stop() { playing = false; show(false); }
	};
}

// You Ship, We Ship: the letters get sent, front to back, flying up and away;
// a fresh one drops into each place behind them.
function post(svg: SVGSVGElement): Player {
	const envs = [...svg.querySelectorAll<SVGGElement>('.env')];
	const centre = [[23, 24], [38, 22.5], [29, 34]];
	const order = [2, 1, 0];
	const P = 2.5;
	return cycle(P, (t) => {
		order.forEach((i, j) => {
			const u = (t - (0.05 + j * 0.55)) / 1.05;
			const g = envs[i];
			if (u <= 0 || u >= 1) { g.removeAttribute('transform'); g.removeAttribute('opacity'); return; }
			const [cx, cy] = centre[i];
			if (u < 0.5) {
				const v = (u / 0.5) ** 2; // accelerating away
				g.setAttribute('transform', `translate(${(v * 32).toFixed(2)} ${(-v * 15).toFixed(2)}) rotate(${(v * 18).toFixed(2)} ${cx} ${cy})`);
				g.setAttribute('opacity', (1 - v).toFixed(3));
			} else {
				const w = smooth((u - 0.5) / 0.5);
				g.setAttribute('transform', `translate(0 ${((1 - w) * 6).toFixed(2)})`);
				g.setAttribute('opacity', w.toFixed(3));
			}
		});
	});
}

// AI experiments: my dot presses Allow, it ticks, and the conversation moves on
// to the next request (two messages taking turns).
function agent(svg: SVGSVGElement): Player {
	const msgs = [...svg.querySelectorAll<SVGGElement>('.msg')];
	let cur = 0;
	const P = 2.8;
	const pressAt = (g: SVGGElement, s: number) => {
		const tf = s === 1 ? '' : `translate(20.5 23.5) scale(${s.toFixed(3)}) translate(-20.5 -23.5)`;
		for (const el of [g.querySelector('.allow')!, g.querySelector('.tap')!]) tf ? el.setAttribute('transform', tf) : el.removeAttribute('transform');
	};
	const render = (t: number) => {
		const a = msgs[cur], b = msgs[1 - cur];
		const pr = clamp01((t - 0.35) / 0.35);
		pressAt(a, 1 - 0.13 * Math.sin(Math.PI * pr));
		a.querySelector('.tick')!.setAttribute('opacity', smooth((t - 0.55) / 0.2).toFixed(3));
		const u = smooth((t - 1.05) / 0.5);
		a.setAttribute('transform', `translate(0 ${(-14 * u).toFixed(2)})`);
		a.setAttribute('opacity', (1 - u).toFixed(3));
		b.setAttribute('transform', `translate(0 ${(14 * (1 - u)).toFixed(2)})`);
		b.setAttribute('opacity', u.toFixed(3));
		pressAt(b, 1);
		b.querySelector('.tick')!.setAttribute('opacity', '0');
	};
	return cycle(P, render, () => { cur = 1 - cur; });
}

for (const row of document.querySelectorAll<HTMLElement>('[data-row]')) {
	const list: Player[] = [];
	const el = row.querySelector<SVGSVGElement | HTMLCanvasElement>('[data-doodle]');
	if (!el) continue;
	const kind = el.dataset.doodle;
	if (kind === 'linkage') list.push(linkage(el as SVGSVGElement));
	else if (kind === 'turing') list.push(turing(el as HTMLCanvasElement));
	else if (kind === 'windmill') list.push(windmill(el as SVGSVGElement));
	else if (kind === 'flight') list.push(flight(el as SVGSVGElement));
	else if (kind === 'sticker') list.push(sticker(el as SVGSVGElement));
	else if (kind === 'jump') list.push(video(el as SVGSVGElement));
	else if (kind === 'post') list.push(post(el as SVGSVGElement));
	else if (kind === 'agent') list.push(agent(el as SVGSVGElement));
	else continue;
	players.set(row, list);
}

function setPlaying(row: Element, on: boolean) {
	if (reduce) return;
	row.classList.toggle('play', on);
	players.get(row)?.forEach((p) => (on ? p.play() : p.stop()));
}

if (canHover) {
	for (const row of players.keys()) {
		row.addEventListener('pointerenter', () => setPlaying(row, true));
		row.addEventListener('pointerleave', () => setPlaying(row, false));
		row.addEventListener('focusin', () => setPlaying(row, true));
		row.addEventListener('focusout', () => setPlaying(row, false));
	}
} else {
	const io = new IntersectionObserver(
		(entries) => entries.forEach((e) => setPlaying(e.target, e.isIntersecting)),
		{ rootMargin: '-38% 0px -38% 0px' }
	);
	for (const row of players.keys()) io.observe(row);
}
