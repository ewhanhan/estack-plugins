import { $ZodBoolean as e, $ZodObject as t, $ZodOptional as n, $ZodString as r, $ZodType as i, $constructor as a, _boolean as o, _string as s, clone as c, installLazyProp as l, normalizeParams as u, own as d, parse as f, parseAsync as p, safeParse as m, safeParseAsync as h } from "./part08.js";
const g = a(`ZodMiniType`, (e, t) => {
	if (!e._zod) throw Error(`Uninitialized schema in ZodMiniType.`);
	i.init(e, t), e.def = t, e.type = t.type;
}, {
	get with() {
		return this.check;
	},
	set with(e) {
		d(this, `with`, e);
	},
	parse(e, t) {
		return f(this, e, t, { callee: this.parse });
	},
	parseAsync(e, t) {
		return p(this, e, t, { callee: this.parseAsync });
	},
	safeParse(e, t) {
		return m(this, e, t);
	},
	safeParseAsync(e, t) {
		return h(this, e, t);
	},
	check(...e) {
		let t = this.def;
		return this.clone({
			...t,
			checks: [...t.checks ?? [], ...e.map((e) => typeof e == `function` ? { _zod: {
				check: e,
				def: { check: `custom` },
				onattach: []
			} } : e)]
		}, { parent: !0 });
	},
	clone(e, t) {
		return c(this, e, t);
	},
	brand() {
		return this;
	},
	register(e, t) {
		return e.add(this, t), this;
	},
	apply(e, ...t) {
		return t.length === 0 ? e(this) : e(this, ...t);
	}
}), _ = a(`ZodMiniString`, (e, t) => {
	r.init(e, t), g.init(e, t);
});
function v(e) {
	return s(_, e);
}
const y = a(`ZodMiniBoolean`, (t, n) => {
	e.init(t, n), g.init(t, n);
});
function b(e) {
	return o(y, e);
}
const x = a(`ZodMiniObject`, (e, n) => {
	t.init(e, n), g.init(e, n), l(e, `shape`, (e) => e._zod.def.shape, !1);
});
function S(e, t) {
	let n = {
		type: `object`,
		shape: e ?? {},
		...u(t)
	};
	return new x(n);
}
const C = a(`ZodMiniOptional`, (e, t) => {
	n.init(e, t), g.init(e, t);
});
function w(e) {
	return new C({
		type: `optional`,
		innerType: e
	});
}
var T = Uint8Array, E = Uint16Array, D = Int32Array, ee = new T([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	2,
	2,
	2,
	2,
	3,
	3,
	3,
	3,
	4,
	4,
	4,
	4,
	5,
	5,
	5,
	5,
	0,
	0,
	0,
	0
]), te = new T([
	0,
	0,
	0,
	0,
	1,
	1,
	2,
	2,
	3,
	3,
	4,
	4,
	5,
	5,
	6,
	6,
	7,
	7,
	8,
	8,
	9,
	9,
	10,
	10,
	11,
	11,
	12,
	12,
	13,
	13,
	0,
	0
]), O = new T([
	16,
	17,
	18,
	0,
	8,
	7,
	9,
	6,
	10,
	5,
	11,
	4,
	12,
	3,
	13,
	2,
	14,
	1,
	15
]), k = function(e, t) {
	for (var n = new E(31), r = 0; r < 31; ++r) n[r] = t += 1 << e[r - 1];
	for (var i = new D(n[30]), r = 1; r < 30; ++r) for (var a = n[r]; a < n[r + 1]; ++a) i[a] = a - n[r] << 5 | r;
	return {
		b: n,
		r: i
	};
}, A = k(ee, 2), j = A.b, M = A.r;
j[28] = 258, M[258] = 28;
var N = k(te, 0);
N.b;
for (var P = N.r, F = new E(32768), I = 0; I < 32768; ++I) {
	var L = (I & 43690) >> 1 | (I & 21845) << 1;
	L = (L & 52428) >> 2 | (L & 13107) << 2, L = (L & 61680) >> 4 | (L & 3855) << 4, F[I] = ((L & 65280) >> 8 | (L & 255) << 8) >> 1;
}
for (var R = (function(e, t, n) {
	for (var r = e.length, i = 0, a = new E(t); i < r; ++i) e[i] && ++a[e[i] - 1];
	var o = new E(t);
	for (i = 1; i < t; ++i) o[i] = o[i - 1] + a[i - 1] << 1;
	var s;
	if (n) {
		s = new E(1 << t);
		var c = 15 - t;
		for (i = 0; i < r; ++i) if (e[i]) for (var l = i << 4 | e[i], u = t - e[i], d = o[e[i] - 1]++ << u, f = d | (1 << u) - 1; d <= f; ++d) s[F[d] >> c] = l;
	} else for (s = new E(r), i = 0; i < r; ++i) e[i] && (s[i] = F[o[e[i] - 1]++] >> 15 - e[i]);
	return s;
}), z = new T(288), I = 0; I < 144; ++I) z[I] = 8;
for (var I = 144; I < 256; ++I) z[I] = 9;
for (var I = 256; I < 280; ++I) z[I] = 7;
for (var I = 280; I < 288; ++I) z[I] = 8;
for (var B = new T(32), I = 0; I < 32; ++I) B[I] = 5;
var ne = R(z, 9, 0), V = R(B, 5, 0), re = function(e) {
	return (e + 7) / 8 | 0;
}, ie = function(e, t, n) {
	return (t == null || t < 0) && (t = 0), (n == null || n > e.length) && (n = e.length), new T(e.subarray(t, n));
}, ae = [
	`unexpected EOF`,
	`invalid block type`,
	`invalid length/literal`,
	`invalid distance`,
	`stream finished`,
	`no stream handler`,
	,
	`no callback`,
	`invalid UTF-8 data`,
	`invalid extra field`,
	`date not in range 1980-2099`,
	`filename too long`,
	`stream finishing`,
	`invalid zip data`,
	`comment too long`
], H = function(e, t, n) {
	var r = Error(t || ae[e]);
	if (r.code = e, Error.captureStackTrace && Error.captureStackTrace(r, H), !n) throw r;
	return r;
}, U = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8;
}, W = function(e, t, n) {
	n <<= t & 7;
	var r = t / 8 | 0;
	e[r] |= n, e[r + 1] |= n >> 8, e[r + 2] |= n >> 16;
}, oe = function(e, t) {
	for (var n = [], r = 0; r < e.length; ++r) e[r] && n.push({
		s: r,
		f: e[r]
	});
	var i = n.length, a = n.slice();
	if (i <= 1) {
		var o = i && n[0].s, s = new T(o + 1);
		return s[o] = 1, {
			t: s,
			l: 1
		};
	}
	n.sort(function(e, t) {
		return e.f - t.f;
	}), n.push({
		s: -1,
		f: 25001
	});
	var c = n[0], l = n[1], u = 0, d = 1, f = 2;
	for (n[0] = {
		s: -1,
		f: c.f + l.f,
		l: c,
		r: l
	}; d != i - 1;) c = n[n[u].f < n[f].f ? u++ : f++], l = n[u != d && n[u].f < n[f].f ? u++ : f++], n[d++] = {
		s: -1,
		f: c.f + l.f,
		l: c,
		r: l
	};
	for (var p = a[0].s, r = 1; r < i; ++r) a[r].s > p && (p = a[r].s);
	var m = new E(p + 1), h = G(n[d - 1], m, 0);
	if (h > t) {
		var r = 0, g = 0, _ = h - t, v = 1 << _;
		for (a.sort(function(e, t) {
			return m[t.s] - m[e.s] || e.f - t.f;
		}); r < i; ++r) {
			var y = a[r].s;
			if (m[y] > t) g += v - (1 << h - m[y]), m[y] = t;
			else break;
		}
		for (g >>= _; g > 0;) {
			var b = a[r].s;
			m[b] < t ? g -= 1 << t - m[b]++ - 1 : ++r;
		}
		for (; r >= 0 && g; --r) {
			var x = a[r].s;
			m[x] == t && (--m[x], ++g);
		}
		h = t;
	}
	return {
		t: new T(m),
		l: h
	};
}, G = function(e, t, n) {
	return e.s == -1 ? Math.max(G(e.l, t, n + 1), G(e.r, t, n + 1)) : t[e.s] = n;
}, se = function(e) {
	for (var t = e.length; t && !e[--t];);
	for (var n = new E(++t), r = 0, i = e[0], a = 1, o = function(e) {
		n[r++] = e;
	}, s = 1; s <= t; ++s) if (e[s] == i && s != t) ++a;
	else {
		if (!i && a > 2) {
			for (; a > 138; a -= 138) o(32754);
			a > 2 && (o(a > 10 ? a - 11 << 5 | 28690 : a - 3 << 5 | 12305), a = 0);
		} else if (a > 3) {
			for (o(i), --a; a > 6; a -= 6) o(8304);
			a > 2 && (o(a - 3 << 5 | 8208), a = 0);
		}
		for (; a--;) o(i);
		a = 1, i = e[s];
	}
	return {
		c: n.subarray(0, r),
		n: t
	};
}, K = function(e, t) {
	for (var n = 0, r = 0; r < t.length; ++r) n += e[r] * t[r];
	return n;
}, ce = function(e, t, n) {
	var r = n.length, i = re(t + 2);
	e[i] = r, e[i + 1] = r >> 8, e[i + 2] = e[i] ^ 255, e[i + 3] = e[i + 1] ^ 255;
	for (var a = 0; a < r; ++a) e[i + a + 4] = n[a];
	return (i + 4 + r) * 8;
}, q = function(e, t, n, r, i, a, o, s, c, l, u) {
	U(t, u++, n), ++i[256];
	for (var d = oe(i, 15), f = d.t, p = d.l, m = oe(a, 15), h = m.t, g = m.l, _ = se(f), v = _.c, y = _.n, b = se(h), x = b.c, S = b.n, C = new E(19), w = 0; w < v.length; ++w) ++C[v[w] & 31];
	for (var w = 0; w < x.length; ++w) ++C[x[w] & 31];
	for (var T = oe(C, 7), D = T.t, k = T.l, A = 19; A > 4 && !D[O[A - 1]]; --A);
	var j = l + 5 << 3, M = K(i, z) + K(a, B) + o, N = K(i, f) + K(a, h) + o + 14 + 3 * A + K(C, D) + 2 * C[16] + 3 * C[17] + 7 * C[18];
	if (c >= 0 && j <= M && j <= N) return ce(t, u, e.subarray(c, c + l));
	var P, F, I, L;
	if (U(t, u, 1 + (N < M)), u += 2, N < M) {
		P = R(f, p, 0), F = f, I = R(h, g, 0), L = h;
		var re = R(D, k, 0);
		U(t, u, y - 257), U(t, u + 5, S - 1), U(t, u + 10, A - 4), u += 14;
		for (var w = 0; w < A; ++w) U(t, u + 3 * w, D[O[w]]);
		u += 3 * A;
		for (var ie = [v, x], ae = 0; ae < 2; ++ae) for (var H = ie[ae], w = 0; w < H.length; ++w) {
			var G = H[w] & 31;
			U(t, u, re[G]), u += D[G], G > 15 && (U(t, u, H[w] >> 5 & 127), u += H[w] >> 12);
		}
	} else P = ne, F = z, I = V, L = B;
	for (var w = 0; w < s; ++w) {
		var q = r[w];
		if (q > 255) {
			var G = q >> 18 & 31;
			W(t, u, P[G + 257]), u += F[G + 257], G > 7 && (U(t, u, q >> 23 & 31), u += ee[G]);
			var le = q & 31;
			W(t, u, I[le]), u += L[le], le > 3 && (W(t, u, q >> 5 & 8191), u += te[le]);
		} else W(t, u, P[q]), u += F[q];
	}
	return W(t, u, P[256]), u + F[256];
}, le = new D([
	65540,
	131080,
	131088,
	131104,
	262176,
	1048704,
	1048832,
	2114560,
	2117632
]), ue = new T(0), de = function(e, t, n, r, i, a) {
	var o = a.z == null ? e.length : a.z, s = new T(r + o + 5 * (1 + Math.ceil(o / 7e3)) + i), c = s.subarray(r, s.length - i), l = a.l, u = (a.r || 0) & 7, d = a.w || 0;
	if (t) {
		u && (c[0] = a.r >> 3);
		for (var f = le[t - 1], p = f >> 13, m = f & 8191, h = (1 << n) - 1, g = a.p || new E(32768), _ = a.h || new E(h + 1), v = Math.ceil(n / 3), y = 2 * v, b = function(t) {
			return (e[t] ^ e[t + 1] << v ^ e[t + 2] << y) & h;
		}, x = new D(25e3), S = new E(288), C = new E(32), w = 0, O = 0, k = a.i || 0, A = 0, j = d; k + 2 < o; ++k) {
			var N = b(k), F = k & 32767, I = _[N];
			if (g[F] = I, _[N] = F, d <= k) {
				var L = o - k;
				if ((w > 7e3 || A > 24576) && (L > 423 || !l)) {
					u = q(e, c, 0, x, S, C, O, A, j, k - j, u), A = w = O = 0, j = k;
					for (var R = 0; R < 286; ++R) S[R] = 0;
					for (var R = 0; R < 30; ++R) C[R] = 0;
				}
				var z = 2, B = 0, ne = m, V = F - I & 32767;
				if (L > 2 && N == b(k - V)) for (var ae = Math.min(p, L) - 1, H = Math.min(32767, k), U = Math.min(258, L); V <= H && --ne && F != I;) {
					if (e[k + z] == e[k + z - V]) {
						for (var W = 0; W < U && e[k + W] == e[k + W - V]; ++W);
						if (W > z) {
							if (z = W, B = V, W > ae) break;
							for (var oe = Math.min(V, W - 2), G = 0, R = 0; R < oe; ++R) {
								var se = k - V + R & 32767, K = se - g[se] & 32767;
								K > G && (G = K, I = se);
							}
						}
					}
					F = I, I = g[F], V += F - I & 32767;
				}
				if (B) {
					x[A++] = 268435456 | M[z] << 18 | P[B];
					var ue = M[z] & 31, de = P[B] & 31;
					O += ee[ue] + te[de], ++S[257 + ue], ++C[de], d = k + z, ++w;
				} else x[A++] = e[k], ++S[e[k]];
			}
		}
		for (k = Math.max(k, d); k < o; ++k) x[A++] = e[k], ++S[e[k]];
		u = q(e, c, l, x, S, C, O, A, j, k - j, u), l || (a.r = u & 7 | c[u / 8 | 0] << 3, u -= 7, a.h = _, a.p = g, a.i = k);
	} else {
		for (var et = Math.max(o, d + l), k = d; k < et; k += 65535) {
			var tt = k + 65535;
			tt >= o && (c[u / 8 | 0] = l, tt = o), u = ce(c, u + 1, e.subarray(k, tt));
		}
		a.i = o;
	}
	return ie(s, 0, r + re(u) + i);
}, et = function() {
	var e = 1, t = 0;
	return {
		p: function(n) {
			for (var r = e, i = t, a = n.length | 0, o = 0; o != a;) {
				for (var s = Math.min(o + 2655, a); o < s; ++o) i += r += n[o];
				r = (r & 65535) + 15 * (r >> 16), i = (i & 65535) + 15 * (i >> 16);
			}
			e = r, t = i;
		},
		d: function() {
			return e %= 65521, t %= 65521, (e & 255) << 24 | (e & 65280) << 8 | (t & 255) << 8 | t >> 8;
		}
	};
}, tt = function(e, t, n, r, i) {
	if (!i && (i = { l: 1 }, t.dictionary)) {
		var a = t.dictionary.subarray(-32768), o = new T(a.length + e.length);
		o.set(a), o.set(e, a.length), e = o, i.w = a.length;
	}
	return de(e, t.level == null ? 6 : t.level, t.mem == null ? i.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(e.length))) * 1.5) : 20 : 12 + t.mem, n, r, i);
}, nt = function(e, t, n) {
	for (; n; ++t) e[t] = n, n >>>= 8;
}, rt = function(e, t) {
	var n = t.level, r = n == 0 ? 0 : n < 6 ? 1 : n == 9 ? 3 : 2;
	if (e[0] = 120, e[1] = r << 6 | (t.dictionary && 32), e[1] |= 31 - (e[0] << 8 | e[1]) % 31, t.dictionary) {
		var i = et();
		i.p(t.dictionary), nt(e, 2, i.d());
	}
}, it = function() {
	function e(e, t) {
		if (typeof e == `function` && (t = e, e = {}), this.ondata = t, this.o = e || {}, this.s = {
			l: 0,
			z: 0
		}, this.b = new T(98304), this.o.dictionary) {
			var n = this.o.dictionary.subarray(-32768);
			this.b.set(n), this.s.z = this.s.w = n.length;
		}
	}
	return e.prototype.p = function(e, t) {
		this.ondata(tt(e, this.o, 0, 0, this.s), t);
	}, e.prototype.push = function(e, t) {
		this.ondata || H(5), this.s.l && H(4);
		var n = e.length + this.s.z;
		if (n > this.b.length) {
			if (n > 2 * this.b.length - 32768) {
				var r = new T(n & -32768);
				r.set(this.b.subarray(0, this.s.z)), this.b = r;
			}
			var i = this.b.length - this.s.z;
			this.b.set(e.subarray(0, i), this.s.z), this.s.z = this.b.length, this.p(this.b, !1), this.b.set(this.b.subarray(-32768)), this.b.set(e.subarray(i), 32768), this.s.z = e.length - i + 32768, this.s.i = 32766, this.s.w = 32768;
		} else this.b.set(e, this.s.z), this.s.z += e.length;
		this.s.l = t & 1, (this.s.z > this.s.w + 8191 || t) && (this.p(this.b, t || !1), this.s.w = this.s.i, this.s.i -= 2), t && (this.s = this.o = { l: 1 }, this.b = ue);
	}, e.prototype.flush = function(e) {
		if (this.ondata || H(5), this.s.l && H(4), this.p(this.b, !1), this.s.w = this.s.i, this.s.i -= 2, e) {
			var t = new T(6);
			t[0] = this.s.r >> 3;
			var n = ce(t, (this.s.r & 7) + 1, ue);
			this.s.r = 0, this.ondata(t.subarray(0, n >> 3), !1);
		}
	}, e;
}(), at = function() {
	function e(e, t) {
		this.c = et(), this.v = 1, it.call(this, e, t);
	}
	return e.prototype.push = function(e, t) {
		this.c.p(e), it.prototype.push.call(this, e, t);
	}, e.prototype.p = function(e, t) {
		var n = tt(e, this.o, this.v && (this.o.dictionary ? 6 : 2), t && 4, this.s);
		this.v &&= (rt(n, this.o), 0), t && nt(n, n.length - 4, this.c.d()), this.ondata(n, t);
	}, e.prototype.flush = function(e) {
		it.prototype.flush.call(this, e);
	}, e;
}(), ot = typeof TextDecoder < `u` && new TextDecoder();
try {
	ot.decode(ue, { stream: !0 });
} catch {}
var J, Y = Array(128).fill(void 0);
Y.push(void 0, null, !0, !1);
var st = Y.length;
function X(e) {
	st === Y.length && Y.push(Y.length + 1);
	let t = st;
	return st = Y[t], Y[t] = e, t;
}
function Z(e) {
	return Y[e];
}
function Q(e) {
	let t = Z(e);
	return function(e) {
		e < 132 || (Y[e] = st, st = e);
	}(e), t;
}
var ct = 0, lt = null;
function ut() {
	return (lt === null || lt.byteLength === 0) && (lt = new Uint8Array(J.memory.buffer)), lt;
}
var dt = typeof TextEncoder < `u` ? new TextEncoder(`utf-8`) : { encode: () => {
	throw Error(`TextEncoder not available`);
} }, en = typeof dt.encodeInto == `function` ? function(e, t) {
	return dt.encodeInto(e, t);
} : function(e, t) {
	let n = dt.encode(e);
	return t.set(n), {
		read: e.length,
		written: n.length
	};
};
function tn(e, t, n) {
	if (n === void 0) {
		let n = dt.encode(e), r = t(n.length, 1) >>> 0;
		return ut().subarray(r, r + n.length).set(n), ct = n.length, r;
	}
	let r = e.length, i = t(r, 1) >>> 0, a = ut(), o = 0;
	for (; o < r; o++) {
		let t = e.charCodeAt(o);
		if (t > 127) break;
		a[i + o] = t;
	}
	if (o !== r) {
		o !== 0 && (e = e.slice(o)), i = n(i, r, r = o + e.length * 3, 1) >>> 0;
		let t = ut().subarray(i + o, i + r), a = en(e, t);
		o += a.written, i = n(i, r, o, 1) >>> 0;
	}
	return ct = o, i;
}
function nn(e) {
	return e == null;
}
var rn = null;
function $() {
	return (rn === null || rn.byteLength === 0) && (rn = new Int32Array(J.memory.buffer)), rn;
}
var an = typeof TextDecoder < `u` ? new TextDecoder(`utf-8`, {
	ignoreBOM: !0,
	fatal: !0
}) : { decode: () => {
	throw Error(`TextDecoder not available`);
} };
typeof TextDecoder < `u` && an.decode();
function on(e, t) {
	return e >>>= 0, an.decode(ut().subarray(e, e + t));
}
function sn(e, t) {
	if (!(e instanceof t)) throw Error(`expected instance of ${t.name}`);
	return e.ptr;
}
var cn = typeof FinalizationRegistry > `u` ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((e) => J.__wbg_bbox_free(e >>> 0)), ln = class e {
	static __wrap(t) {
		t >>>= 0;
		let n = Object.create(e.prototype);
		return n.__wbg_ptr = t, cn.register(n, n.__wbg_ptr, n), n;
	}
	__destroy_into_raw() {
		let e = this.__wbg_ptr;
		return this.__wbg_ptr = 0, cn.unregister(this), e;
	}
	free() {
		let e = this.__destroy_into_raw();
		J.__wbg_bbox_free(e);
	}
	get x() {
		return J.__wbg_get_bbox_x(this.__wbg_ptr);
	}
	set x(e) {
		J.__wbg_set_bbox_x(this.__wbg_ptr, e);
	}
	get y() {
		return J.__wbg_get_bbox_y(this.__wbg_ptr);
	}
	set y(e) {
		J.__wbg_set_bbox_y(this.__wbg_ptr, e);
	}
	get width() {
		return J.__wbg_get_bbox_width(this.__wbg_ptr);
	}
	set width(e) {
		J.__wbg_set_bbox_width(this.__wbg_ptr, e);
	}
	get height() {
		return J.__wbg_get_bbox_height(this.__wbg_ptr);
	}
	set height(e) {
		J.__wbg_set_bbox_height(this.__wbg_ptr, e);
	}
}, un = typeof FinalizationRegistry > `u` ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((e) => J.__wbg_renderedimage_free(e >>> 0)), dn = class e {
	static __wrap(t) {
		t >>>= 0;
		let n = Object.create(e.prototype);
		return n.__wbg_ptr = t, un.register(n, n.__wbg_ptr, n), n;
	}
	__destroy_into_raw() {
		let e = this.__wbg_ptr;
		return this.__wbg_ptr = 0, un.unregister(this), e;
	}
	free() {
		let e = this.__destroy_into_raw();
		J.__wbg_renderedimage_free(e);
	}
	get width() {
		return J.renderedimage_width(this.__wbg_ptr) >>> 0;
	}
	get height() {
		return J.renderedimage_height(this.__wbg_ptr) >>> 0;
	}
	asPng() {
		try {
			let n = J.__wbindgen_add_to_stack_pointer(-16);
			J.renderedimage_asPng(n, this.__wbg_ptr);
			var e = $()[n / 4 + 0], t = $()[n / 4 + 1];
			if ($()[n / 4 + 2]) throw Q(t);
			return Q(e);
		} finally {
			J.__wbindgen_add_to_stack_pointer(16);
		}
	}
	get pixels() {
		return Q(J.renderedimage_pixels(this.__wbg_ptr));
	}
}, er = typeof FinalizationRegistry > `u` ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((e) => J.__wbg_resvg_free(e >>> 0)), tr = class {
	__destroy_into_raw() {
		let e = this.__wbg_ptr;
		return this.__wbg_ptr = 0, er.unregister(this), e;
	}
	free() {
		let e = this.__destroy_into_raw();
		J.__wbg_resvg_free(e);
	}
	constructor(e, t, n) {
		try {
			let s = J.__wbindgen_add_to_stack_pointer(-16);
			var r = nn(t) ? 0 : tn(t, J.__wbindgen_malloc, J.__wbindgen_realloc), i = ct;
			J.resvg_new(s, X(e), r, i, nn(n) ? 0 : X(n));
			var a = $()[s / 4 + 0], o = $()[s / 4 + 1];
			if ($()[s / 4 + 2]) throw Q(o);
			return this.__wbg_ptr = a >>> 0, this;
		} finally {
			J.__wbindgen_add_to_stack_pointer(16);
		}
	}
	get width() {
		return J.resvg_width(this.__wbg_ptr);
	}
	get height() {
		return J.resvg_height(this.__wbg_ptr);
	}
	render() {
		try {
			let n = J.__wbindgen_add_to_stack_pointer(-16);
			J.resvg_render(n, this.__wbg_ptr);
			var e = $()[n / 4 + 0], t = $()[n / 4 + 1];
			if ($()[n / 4 + 2]) throw Q(t);
			return dn.__wrap(e);
		} finally {
			J.__wbindgen_add_to_stack_pointer(16);
		}
	}
	toString() {
		let e, t;
		try {
			let i = J.__wbindgen_add_to_stack_pointer(-16);
			J.resvg_toString(i, this.__wbg_ptr);
			var n = $()[i / 4 + 0], r = $()[i / 4 + 1];
			return e = n, t = r, on(n, r);
		} finally {
			J.__wbindgen_add_to_stack_pointer(16), J.__wbindgen_free(e, t, 1);
		}
	}
	innerBBox() {
		let e = J.resvg_innerBBox(this.__wbg_ptr);
		return e === 0 ? void 0 : ln.__wrap(e);
	}
	getBBox() {
		let e = J.resvg_getBBox(this.__wbg_ptr);
		return e === 0 ? void 0 : ln.__wrap(e);
	}
	cropByBBox(e) {
		sn(e, ln), J.resvg_cropByBBox(this.__wbg_ptr, e.__wbg_ptr);
	}
	imagesToResolve() {
		try {
			let n = J.__wbindgen_add_to_stack_pointer(-16);
			J.resvg_imagesToResolve(n, this.__wbg_ptr);
			var e = $()[n / 4 + 0], t = $()[n / 4 + 1];
			if ($()[n / 4 + 2]) throw Q(t);
			return Q(e);
		} finally {
			J.__wbindgen_add_to_stack_pointer(16);
		}
	}
	resolveImage(e, t) {
		try {
			let r = J.__wbindgen_add_to_stack_pointer(-16), i = tn(e, J.__wbindgen_malloc, J.__wbindgen_realloc), a = ct;
			J.resvg_resolveImage(r, this.__wbg_ptr, i, a, X(t));
			var n = $()[r / 4 + 0];
			if ($()[r / 4 + 1]) throw Q(n);
		} finally {
			J.__wbindgen_add_to_stack_pointer(16);
		}
	}
};
async function nr(e, t) {
	if (typeof Response == `function` && e instanceof Response) {
		if (typeof WebAssembly.instantiateStreaming == `function`) try {
			return await WebAssembly.instantiateStreaming(e, t);
		} catch (t) {
			if (e.headers.get(`Content-Type`) != `application/wasm`) console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", t);
			else throw t;
		}
		let n = await e.arrayBuffer();
		return await WebAssembly.instantiate(n, t);
	}
	{
		let n = await WebAssembly.instantiate(e, t);
		return n instanceof WebAssembly.Instance ? {
			instance: n,
			module: e
		} : n;
	}
}
function rr() {
	let e = {};
	return e.wbg = {}, e.wbg.__wbg_new_28c511d9baebfa89 = function(e, t) {
		return X(Error(on(e, t)));
	}, e.wbg.__wbindgen_memory = function() {
		return X(J.memory);
	}, e.wbg.__wbg_buffer_12d079cc21e14bdb = function(e) {
		return X(Z(e).buffer);
	}, e.wbg.__wbg_newwithbyteoffsetandlength_aa4a17c33a06e5cb = function(e, t, n) {
		return X(new Uint8Array(Z(e), t >>> 0, n >>> 0));
	}, e.wbg.__wbindgen_object_drop_ref = function(e) {
		Q(e);
	}, e.wbg.__wbg_new_63b92bc8671ed464 = function(e) {
		return X(new Uint8Array(Z(e)));
	}, e.wbg.__wbg_values_839f3396d5aac002 = function(e) {
		return X(Z(e).values());
	}, e.wbg.__wbg_next_196c84450b364254 = function() {
		return function(e, t) {
			try {
				return e.apply(this, t);
			} catch (e) {
				J.__wbindgen_exn_store(X(e));
			}
		}(function(e) {
			return X(Z(e).next());
		}, arguments);
	}, e.wbg.__wbg_done_298b57d23c0fc80c = function(e) {
		return Z(e).done;
	}, e.wbg.__wbg_value_d93c65011f51a456 = function(e) {
		return X(Z(e).value);
	}, e.wbg.__wbg_instanceof_Uint8Array_2b3bbecd033d19f6 = function(e) {
		let t;
		try {
			t = Z(e) instanceof Uint8Array;
		} catch {
			t = !1;
		}
		return t;
	}, e.wbg.__wbindgen_string_get = function(e, t) {
		let n = Z(t), r = typeof n == `string` ? n : void 0;
		var i = nn(r) ? 0 : tn(r, J.__wbindgen_malloc, J.__wbindgen_realloc), a = ct;
		$()[e / 4 + 1] = a, $()[e / 4 + 0] = i;
	}, e.wbg.__wbg_new_16b304a2cfa7ff4a = function() {
		return X([]);
	}, e.wbg.__wbindgen_string_new = function(e, t) {
		return X(on(e, t));
	}, e.wbg.__wbg_push_a5b05aedc7234f9f = function(e, t) {
		return Z(e).push(Z(t));
	}, e.wbg.__wbg_length_c20a40f15020d68a = function(e) {
		return Z(e).length;
	}, e.wbg.__wbg_set_a47bac70306a19a7 = function(e, t, n) {
		Z(e).set(Z(t), n >>> 0);
	}, e.wbg.__wbindgen_throw = function(e, t) {
		throw Error(on(e, t));
	}, e;
}
async function ir(e) {
	if (J !== void 0) return J;
	e === void 0 && (e = new URL(`index_bg.wasm`, void 0));
	let t = rr();
	(typeof e == `string` || typeof Request == `function` && e instanceof Request || typeof URL == `function` && e instanceof URL) && (e = fetch(e));
	let { instance: n, module: r } = await nr(await e, t);
	return function(e, t) {
		return J = e.exports, ir.__wbindgen_wasm_module = t, lt = rn = null, J;
	}(n, r);
}
var ar = ir, or = !1, sr = async (e) => {
	if (or) throw Error("Already initialized. The `initWasm()` function can be used only once.");
	await ar(await e), or = !0;
}, cr = class extends tr {
	constructor(e, t) {
		if (!or) throw Error("Wasm has not been initialized. Call `initWasm()` function.");
		let n = t?.font;
		if (n && lr(n)) {
			let r = {
				...t,
				font: {
					...n,
					fontBuffers: void 0
				}
			};
			super(e, JSON.stringify(r), n.fontBuffers);
		} else super(e, JSON.stringify(t));
	}
};
function lr(e) {
	return Object.prototype.hasOwnProperty.call(e, `fontBuffers`);
}
export { cr as Resvg2, at as Zlib, b as boolean, sr as initWasm, S as object, w as optional, v as string };
