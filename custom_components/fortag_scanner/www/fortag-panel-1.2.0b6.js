/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const W = globalThis, rt = W.ShadowRoot && (W.ShadyCSS === void 0 || W.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, nt = Symbol(), _t = /* @__PURE__ */ new WeakMap();
let Ot = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== nt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (rt && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = _t.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && _t.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const It = (o) => new Ot(typeof o == "string" ? o : o + "", void 0, nt), jt = (o, ...t) => {
  const e = o.length === 1 ? o[0] : t.reduce((s, r, n) => s + ((i) => {
    if (i._$cssResult$ === !0) return i.cssText;
    if (typeof i == "number") return i;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + i + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + o[n + 1], o[0]);
  return new Ot(e, o, nt);
}, qt = (o, t) => {
  if (rt) o.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), r = W.litNonce;
    r !== void 0 && s.setAttribute("nonce", r), s.textContent = e.cssText, o.appendChild(s);
  }
}, mt = rt ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return It(e);
})(o) : o;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: zt, defineProperty: Bt, getOwnPropertyDescriptor: Wt, getOwnPropertyNames: Ft, getOwnPropertySymbols: Vt, getPrototypeOf: Kt } = Object, w = globalThis, ft = w.trustedTypes, Qt = ft ? ft.emptyScript : "", Z = w.reactiveElementPolyfillSupport, R = (o, t) => o, F = { toAttribute(o, t) {
  switch (t) {
    case Boolean:
      o = o ? Qt : null;
      break;
    case Object:
    case Array:
      o = o == null ? o : JSON.stringify(o);
  }
  return o;
}, fromAttribute(o, t) {
  let e = o;
  switch (t) {
    case Boolean:
      e = o !== null;
      break;
    case Number:
      e = o === null ? null : Number(o);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(o);
      } catch {
        e = null;
      }
  }
  return e;
} }, it = (o, t) => !zt(o, t), $t = { attribute: !0, type: String, converter: F, reflect: !1, useDefault: !1, hasChanged: it };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), w.litPropertyMetadata ?? (w.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let C = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = $t) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), r = this.getPropertyDescriptor(t, s, e);
      r !== void 0 && Bt(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: r, set: n } = Wt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(i) {
      this[e] = i;
    } };
    return { get: r, set(i) {
      const c = r == null ? void 0 : r.call(this);
      n == null || n.call(this, i), this.requestUpdate(t, c, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? $t;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const t = Kt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const e = this.properties, s = [...Ft(e), ...Vt(e)];
      for (const r of s) this.createProperty(r, e[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, r] of e) this.elementProperties.set(s, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const r = this._$Eu(e, s);
      r !== void 0 && this._$Eh.set(r, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const r of s) e.unshift(mt(r));
    } else t !== void 0 && e.push(mt(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return qt(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostConnected) == null ? void 0 : s.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostDisconnected) == null ? void 0 : s.call(e);
    });
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    var n;
    const s = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, s);
    if (r !== void 0 && s.reflect === !0) {
      const i = (((n = s.converter) == null ? void 0 : n.toAttribute) !== void 0 ? s.converter : F).toAttribute(e, s.type);
      this._$Em = t, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var n, i;
    const s = this.constructor, r = s._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const c = s.getPropertyOptions(r), l = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((n = c.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? c.converter : F;
      this._$Em = r;
      const h = l.fromAttribute(e, c.type);
      this[r] = h ?? ((i = this._$Ej) == null ? void 0 : i.get(r)) ?? h, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, r = !1, n) {
    var i;
    if (t !== void 0) {
      const c = this.constructor;
      if (r === !1 && (n = this[t]), s ?? (s = c.getPropertyOptions(t)), !((s.hasChanged ?? it)(n, e) || s.useDefault && s.reflect && n === ((i = this._$Ej) == null ? void 0 : i.get(t)) && !this.hasAttribute(c._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: r, wrapped: n }, i) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, i ?? e ?? this[t]), n !== !0 || i !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), r === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [n, i] of this._$Ep) this[n] = i;
        this._$Ep = void 0;
      }
      const r = this.constructor.elementProperties;
      if (r.size > 0) for (const [n, i] of r) {
        const { wrapped: c } = i, l = this[n];
        c !== !0 || this._$AL.has(n) || l === void 0 || this.C(n, void 0, i, l);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((r) => {
        var n;
        return (n = r.hostUpdate) == null ? void 0 : n.call(r);
      }), this.update(e)) : this._$EM();
    } catch (r) {
      throw t = !1, this._$EM(), r;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var r;
      return (r = s.hostUpdated) == null ? void 0 : r.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[R("elementProperties")] = /* @__PURE__ */ new Map(), C[R("finalized")] = /* @__PURE__ */ new Map(), Z == null || Z({ ReactiveElement: C }), (w.reactiveElementVersions ?? (w.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const U = globalThis, bt = (o) => o, V = U.trustedTypes, vt = V ? V.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, Mt = "$lit$", y = `lit$${Math.random().toFixed(9).slice(2)}$`, Rt = "?" + y, Gt = `<${Rt}>`, k = document, L = () => k.createComment(""), D = (o) => o === null || typeof o != "object" && typeof o != "function", ot = Array.isArray, Jt = (o) => ot(o) || typeof (o == null ? void 0 : o[Symbol.iterator]) == "function", X = `[ 	
\f\r]`, M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, yt = /-->/g, wt = />/g, A = RegExp(`>|${X}(?:([^\\s"'>=/]+)(${X}*=${X}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), At = /'/g, xt = /"/g, Ut = /^(?:script|style|textarea|title)$/i, Yt = (o) => (t, ...e) => ({ _$litType$: o, strings: t, values: e }), u = Yt(1), P = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), St = /* @__PURE__ */ new WeakMap(), x = k.createTreeWalker(k, 129);
function Ht(o, t) {
  if (!ot(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return vt !== void 0 ? vt.createHTML(t) : t;
}
const Zt = (o, t) => {
  const e = o.length - 1, s = [];
  let r, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", i = M;
  for (let c = 0; c < e; c++) {
    const l = o[c];
    let h, g, p = -1, b = 0;
    for (; b < l.length && (i.lastIndex = b, g = i.exec(l), g !== null); ) b = i.lastIndex, i === M ? g[1] === "!--" ? i = yt : g[1] !== void 0 ? i = wt : g[2] !== void 0 ? (Ut.test(g[2]) && (r = RegExp("</" + g[2], "g")), i = A) : g[3] !== void 0 && (i = A) : i === A ? g[0] === ">" ? (i = r ?? M, p = -1) : g[1] === void 0 ? p = -2 : (p = i.lastIndex - g[2].length, h = g[1], i = g[3] === void 0 ? A : g[3] === '"' ? xt : At) : i === xt || i === At ? i = A : i === yt || i === wt ? i = M : (i = A, r = void 0);
    const v = i === A && o[c + 1].startsWith("/>") ? " " : "";
    n += i === M ? l + Gt : p >= 0 ? (s.push(h), l.slice(0, p) + Mt + l.slice(p) + y + v) : l + y + (p === -2 ? c : v);
  }
  return [Ht(o, n + (o[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class I {
  constructor({ strings: t, _$litType$: e }, s) {
    let r;
    this.parts = [];
    let n = 0, i = 0;
    const c = t.length - 1, l = this.parts, [h, g] = Zt(t, e);
    if (this.el = I.createElement(h, s), x.currentNode = this.el.content, e === 2 || e === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (r = x.nextNode()) !== null && l.length < c; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const p of r.getAttributeNames()) if (p.endsWith(Mt)) {
          const b = g[i++], v = r.getAttribute(p).split(y), d = /([.?@])?(.*)/.exec(b);
          l.push({ type: 1, index: n, name: d[2], strings: v, ctor: d[1] === "." ? te : d[1] === "?" ? ee : d[1] === "@" ? se : K }), r.removeAttribute(p);
        } else p.startsWith(y) && (l.push({ type: 6, index: n }), r.removeAttribute(p));
        if (Ut.test(r.tagName)) {
          const p = r.textContent.split(y), b = p.length - 1;
          if (b > 0) {
            r.textContent = V ? V.emptyScript : "";
            for (let v = 0; v < b; v++) r.append(p[v], L()), x.nextNode(), l.push({ type: 2, index: ++n });
            r.append(p[b], L());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Rt) l.push({ type: 2, index: n });
      else {
        let p = -1;
        for (; (p = r.data.indexOf(y, p + 1)) !== -1; ) l.push({ type: 7, index: n }), p += y.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const s = k.createElement("template");
    return s.innerHTML = t, s;
  }
}
function N(o, t, e = o, s) {
  var i, c;
  if (t === P) return t;
  let r = s !== void 0 ? (i = e._$Co) == null ? void 0 : i[s] : e._$Cl;
  const n = D(t) ? void 0 : t._$litDirective$;
  return (r == null ? void 0 : r.constructor) !== n && ((c = r == null ? void 0 : r._$AO) == null || c.call(r, !1), n === void 0 ? r = void 0 : (r = new n(o), r._$AT(o, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = r : e._$Cl = r), r !== void 0 && (t = N(o, r._$AS(o, t.values), r, s)), t;
}
class Xt {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, r = ((t == null ? void 0 : t.creationScope) ?? k).importNode(e, !0);
    x.currentNode = r;
    let n = x.nextNode(), i = 0, c = 0, l = s[0];
    for (; l !== void 0; ) {
      if (i === l.index) {
        let h;
        l.type === 2 ? h = new j(n, n.nextSibling, this, t) : l.type === 1 ? h = new l.ctor(n, l.name, l.strings, this, t) : l.type === 6 && (h = new re(n, this, t)), this._$AV.push(h), l = s[++c];
      }
      i !== (l == null ? void 0 : l.index) && (n = x.nextNode(), i++);
    }
    return x.currentNode = k, r;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class j {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, r) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = r, this._$Cv = (r == null ? void 0 : r.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = N(this, t, e), D(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== P && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Jt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && D(this._$AH) ? this._$AA.nextSibling.data = t : this.T(k.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var n;
    const { values: e, _$litType$: s } = t, r = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = I.createElement(Ht(s.h, s.h[0]), this.options)), s);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === r) this._$AH.p(e);
    else {
      const i = new Xt(r, this), c = i.u(this.options);
      i.p(e), this.T(c), this._$AH = i;
    }
  }
  _$AC(t) {
    let e = St.get(t.strings);
    return e === void 0 && St.set(t.strings, e = new I(t)), e;
  }
  k(t) {
    ot(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, r = 0;
    for (const n of t) r === e.length ? e.push(s = new j(this.O(L()), this.O(L()), this, this.options)) : s = e[r], s._$AI(n), r++;
    r < e.length && (this._$AR(s && s._$AB.nextSibling, r), e.length = r);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const r = bt(t).nextSibling;
      bt(t).remove(), t = r;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class K {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, r, n) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = e, this._$AM = r, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = m;
  }
  _$AI(t, e = this, s, r) {
    const n = this.strings;
    let i = !1;
    if (n === void 0) t = N(this, t, e, 0), i = !D(t) || t !== this._$AH && t !== P, i && (this._$AH = t);
    else {
      const c = t;
      let l, h;
      for (t = n[0], l = 0; l < n.length - 1; l++) h = N(this, c[s + l], e, l), h === P && (h = this._$AH[l]), i || (i = !D(h) || h !== this._$AH[l]), h === m ? t = m : t !== m && (t += (h ?? "") + n[l + 1]), this._$AH[l] = h;
    }
    i && !r && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class te extends K {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class ee extends K {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class se extends K {
  constructor(t, e, s, r, n) {
    super(t, e, s, r, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = N(this, t, e, 0) ?? m) === P) return;
    const s = this._$AH, r = t === m && s !== m || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, n = t !== m && (s === m || r);
    r && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class re {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    N(this, t);
  }
}
const tt = U.litHtmlPolyfillSupport;
tt == null || tt(I, j), (U.litHtmlVersions ?? (U.litHtmlVersions = [])).push("3.3.3");
const ne = (o, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let r = s._$litPart$;
  if (r === void 0) {
    const n = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = r = new j(t.insertBefore(L(), n), n, void 0, e ?? {});
  }
  return r._$AI(o), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const S = globalThis;
class H extends C {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ne(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return P;
  }
}
var Tt;
H._$litElement$ = !0, H.finalized = !0, (Tt = S.litElementHydrateSupport) == null || Tt.call(S, { LitElement: H });
const et = S.litElementPolyfillSupport;
et == null || et({ LitElement: H });
(S.litElementVersions ?? (S.litElementVersions = [])).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ie = { attribute: !0, type: String, converter: F, reflect: !1, hasChanged: it }, oe = (o = ie, t, e) => {
  const { kind: s, metadata: r } = e;
  let n = globalThis.litPropertyMetadata.get(r);
  if (n === void 0 && globalThis.litPropertyMetadata.set(r, n = /* @__PURE__ */ new Map()), s === "setter" && ((o = Object.create(o)).wrapped = !0), n.set(e.name, o), s === "accessor") {
    const { name: i } = e;
    return { set(c) {
      const l = t.get.call(this);
      t.set.call(this, c), this.requestUpdate(i, l, o, !0, c);
    }, init(c) {
      return c !== void 0 && this.C(i, void 0, o, c), c;
    } };
  }
  if (s === "setter") {
    const { name: i } = e;
    return function(c) {
      const l = this[i];
      t.call(this, c), this.requestUpdate(i, l, o, !0, c);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function Q(o) {
  return (t, e) => typeof e == "object" ? oe(o, t, e) : ((s, r, n) => {
    const i = r.hasOwnProperty(n);
    return r.constructor.createProperty(n, s), i ? Object.getOwnPropertyDescriptor(r, n) : void 0;
  })(o, t, e);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function $(o) {
  return Q({ ...o, state: !0, attribute: !1 });
}
const st = "1.2.0b6", kt = `fortag-scanner-panel-v${st.replace(/[^a-z0-9]+/g, "-")}`;
var ae = Object.defineProperty, f = (o, t, e, s) => {
  for (var r = void 0, n = o.length - 1, i; n >= 0; n--)
    (i = o[n]) && (r = i(t, e, r) || r);
  return r && ae(t, e, r), r;
};
const Et = "fortag.sortField", Ct = "fortag.sortDirection", Pt = "fortag.currentHostsOnly", Nt = 3, B = "1.2.0-rc.4", at = class at extends H {
  constructor() {
    super(...arguments), this.narrow = !1, this._scanData = null, this._progress = { status: "idle", target: "" }, this._scanner = null, this._reportedConfig = null, this._scanning = !1, this._expandedMAC = null, this._editingRange = !1, this._rangeDraft = "", this._sortBy = "ip", this._sortDirection = "asc", this._currentHostsOnly = !0, this._highlightMAC = null, this._highlightPort = null, this._highlightProtocol = null, this._deepLink = null, this._deepLinkApplied = !1, this._deepLinkSearch = null, this._handleLocationChanged = () => {
      this._refreshDeepLink(!0);
    };
  }
  async connectedCallback() {
    super.connectedCallback(), this._loadPreferences(), this._refreshDeepLink(), window.addEventListener("location-changed", this._handleLocationChanged), window.addEventListener("popstate", this._handleLocationChanged), this._fetchData(), this._pollTimer === void 0 && (this._pollTimer = window.setInterval(() => this._fetchData(), 1e4));
  }
  disconnectedCallback() {
    window.removeEventListener("location-changed", this._handleLocationChanged), window.removeEventListener("popstate", this._handleLocationChanged), this._pollTimer !== void 0 && (window.clearInterval(this._pollTimer), this._pollTimer = void 0), super.disconnectedCallback();
  }
  _refreshDeepLink(t = !1) {
    const e = window.location.search;
    if (!(!t && e === this._deepLinkSearch)) {
      if (this._deepLinkSearch = e, this._deepLink = this._readDeepLink(), this._deepLinkApplied = !1, !this._deepLink) {
        this._highlightMAC = null, this._highlightPort = null, this._highlightProtocol = null;
        return;
      }
      this._applyDeepLink();
    }
  }
  _readDeepLink() {
    const t = new URLSearchParams(window.location.search), e = t.get("mac");
    if (!e || !/^([0-9a-f]{2}:){5}[0-9a-f]{2}$/i.test(e)) return null;
    const s = {
      mac: e.toUpperCase()
    }, r = t.get("port");
    if (r !== null) {
      const i = Number(r);
      Number.isInteger(i) && i >= 1 && i <= 65535 && (s.port = i);
    }
    const n = t.get("protocol");
    return n && /^[a-z0-9_-]+$/i.test(n) && (s.protocol = n.toLowerCase()), s;
  }
  async _applyDeepLink() {
    var s;
    if (!this._deepLink || this._deepLinkApplied) return;
    const e = (Array.isArray((s = this._scanData) == null ? void 0 : s.hosts) ? this._scanData.hosts : []).find(
      (r) => {
        var n;
        return String(r.mac || "").toUpperCase() === ((n = this._deepLink) == null ? void 0 : n.mac);
      }
    );
    e && (e.is_current === !1 && (this._currentHostsOnly = !1), this._expandedMAC = e.mac, this._highlightMAC = this._deepLink.mac, this._highlightPort = this._deepLink.port ?? null, this._highlightProtocol = this._deepLink.protocol ?? null, await this.updateComplete, requestAnimationFrame(() => {
      var i;
      const n = Array.from(
        ((i = this.shadowRoot) == null ? void 0 : i.querySelectorAll("tr[data-host-mac]")) || []
      ).find(
        (c) => {
          var l, h;
          return ((l = c.dataset.hostMac) == null ? void 0 : l.toUpperCase()) === ((h = this._deepLink) == null ? void 0 : h.mac);
        }
      );
      n == null || n.scrollIntoView({ behavior: "smooth", block: "center" }), n == null || n.focus({ preventScroll: !0 });
    }), this._deepLinkApplied = !0);
  }
  _loadPreferences() {
    try {
      const t = localStorage.getItem(Et);
      (t === "name" || t === "ip" || t === "first_seen" || t === "last_seen") && (this._sortBy = t);
      const e = localStorage.getItem(Ct);
      (e === "asc" || e === "desc") && (this._sortDirection = e);
      const s = localStorage.getItem(Pt);
      s !== null && (this._currentHostsOnly = s === "true");
    } catch (t) {
      console.warn("Could not load Fortag panel preferences", t);
    }
  }
  _savePreference(t, e) {
    try {
      localStorage.setItem(t, e);
    } catch (s) {
      console.warn("Could not save Fortag panel preference", s);
    }
  }
  async _fetchData() {
    try {
      this._refreshDeepLink();
      const t = await this.hass.callWS({ type: "fortag_scanner/get_state" });
      t && (this._scanData = t.state, this._progress = t.progress, this._scanner = t.scanner, this._reportedConfig = t.reported_config, this._scanning = ["queued", "scanning_hosts", "scanning_ports", "scanning_udp", "scanning_tcp_content"].includes(this._progress.status), this._applyDeepLink());
    } catch (t) {
      console.error("Failed to fetch scan data", t);
    }
  }
  _dataAge(t) {
    if (!t) return "No completed scan";
    const e = Date.parse(t);
    if (!Number.isFinite(e)) return "Unknown";
    const s = Math.max(0, Math.floor((Date.now() - e) / 1e3));
    if (s < 60) return `${s}s old`;
    const r = Math.floor(s / 60);
    if (r < 60) return `${r}m old`;
    const n = Math.floor(r / 60);
    return n < 48 ? `${n}h old` : `${Math.floor(n / 24)}d old`;
  }
  _observationEndpoint(t) {
    const e = t == null ? void 0 : t.evidence, s = Number(e == null ? void 0 : e.port);
    if (!Number.isInteger(s) || s < 1 || s > 65535) return "";
    const r = typeof (e == null ? void 0 : e.handler) == "string" && e.handler ? ` · ${e.handler.toUpperCase()}` : "";
    return `TCP ${s}${r}`;
  }
  _observationLabel(t) {
    var s;
    return ((s = t == null ? void 0 : t.evidence) == null ? void 0 : s.field) === "server_header" ? "HTTP Server header" : {
      certificate_dns_name: "Certificate DNS name",
      certificate_ip_address: "Certificate IP address",
      certificate_common_name: "Certificate common name",
      certificate_issuer: "Certificate issuer"
    }[t == null ? void 0 : t.kind] || String((t == null ? void 0 : t.kind) || "Observation").replaceAll("_", " ");
  }
  _additionalObservationEvidence(t) {
    return !(t != null && t.evidence) || typeof t.evidence != "object" ? [] : Object.entries(t.evidence).filter(([e]) => !["field", "handler", "port"].includes(e));
  }
  async _triggerScan() {
    this._scanning = !0, this._progress = { status: "queued", target: "", message: "Scan queued" };
    try {
      await this.hass.callWS({ type: "fortag_scanner/scan_now" }), this.dispatchEvent(new CustomEvent("hass-notification", {
        detail: { message: "Network scan triggered successfully" },
        bubbles: !0,
        composed: !0
      }));
    } catch (t) {
      console.error("Failed to trigger scan", t), this._scanning = !1, await this._fetchData();
    }
  }
  async _triggerTargetScan(t) {
    try {
      const e = await this.hass.callWS({
        type: "fortag_scanner/scan_target",
        mac: t.mac,
        ip: t.ip
      });
      this.dispatchEvent(new CustomEvent("hass-notification", {
        detail: { message: `Targeted scan queued${e != null && e.job_id ? ` (${e.job_id})` : ""}` },
        bubbles: !0,
        composed: !0
      })), await this._fetchData();
    } catch (e) {
      alert(`Could not queue targeted scan: ${this._websocketErrorMessage(e)}`);
    }
  }
  async _triggerTCPContent(t, e) {
    try {
      const s = await this.hass.callWS({
        type: "fortag_scanner/scan_tcp_content",
        mac: t.mac,
        ip: t.ip,
        port: e.port
      });
      this.dispatchEvent(new CustomEvent("hass-notification", {
        detail: { message: `Content scan queued${s != null && s.job_id ? ` (${s.job_id})` : ""}` },
        bubbles: !0,
        composed: !0
      })), await this._fetchData();
    } catch (s) {
      alert(`Could not queue content scan: ${this._websocketErrorMessage(s)}`);
    }
  }
  async _updateRange() {
    const t = this._rangeDraft.trim();
    try {
      await this.hass.callWS({
        type: "fortag_scanner/set_range",
        range: t
      }), this._editingRange = !1, this._fetchData();
    } catch (e) {
      alert(`Could not update scan range: ${this._websocketErrorMessage(e)}`);
    }
  }
  async _enableRangeAutoDetection() {
    this._rangeDraft = "", await this._updateRange();
  }
  _websocketErrorMessage(t) {
    return t && typeof t == "object" && "message" in t ? String(t.message) : String(t || "unknown communication error");
  }
  _beginRangeEdit() {
    var t;
    this._rangeDraft = ((t = this._scanData) == null ? void 0 : t.scan_range) || "", this._editingRange = !0;
  }
  _cancelRangeEdit() {
    this._editingRange = !1, this._rangeDraft = "";
  }
  _updateRangeDraft(t) {
    this._rangeDraft = t.target.value;
  }
  _toggleExpand(t) {
    this._expandedMAC = this._expandedMAC === t ? null : t;
  }
  async _renameHost(t, e) {
    const s = prompt("Enter a new name for this device:", e || "");
    if (!(s === null || s === e))
      try {
        await this.hass.callWS({
          type: "fortag_scanner/rename",
          mac: t,
          name: s
        }), this._scanData && this._scanData.hosts && (this._scanData.hosts = this._scanData.hosts.map((r) => r.mac === t ? { ...r, custom_name: s, is_acknowledged: !0 } : r), this.requestUpdate());
      } catch (r) {
        console.error("Failed to rename host", r);
      }
  }
  async _renameScanner() {
    var s, r;
    const t = ((s = this._scanner) == null ? void 0 : s.scanner_name) || ((r = this._scanData) == null ? void 0 : r.scanner_name) || "", e = prompt("Enter a name for this scanner:", t);
    if (!(e === null || e.trim() === "" || e.trim() === t))
      try {
        await this.hass.callWS({ type: "fortag_scanner/rename_scanner", name: e.trim() }), this._scanner && (this._scanner = { ...this._scanner, scanner_name: e.trim() }), this._scanData && (this._scanData = { ...this._scanData, scanner_name: e.trim() });
      } catch (n) {
        console.error("Failed to rename scanner", n);
      }
  }
  async _acknowledge(t, e, s) {
    try {
      await this.hass.callWS({
        type: "fortag_scanner/acknowledge",
        mac: t,
        port: e,
        protocol: s
      }), this._scanData && this._scanData.hosts && (this._scanData.hosts = this._scanData.hosts.map((r) => r.mac === t ? e ? { ...r, ports: r.ports.map((n) => n.port === e && n.protocol === s ? { ...n, is_acknowledged: !0 } : n) } : { ...r, is_acknowledged: !0 } : r), this.requestUpdate());
    } catch (r) {
      console.error("Failed to acknowledge", r);
    }
  }
  _handleSortChange(t) {
    const e = t.target;
    this._sortBy = e.value, this._savePreference(Et, this._sortBy);
  }
  _toggleSortDirection() {
    this._sortDirection = this._sortDirection === "asc" ? "desc" : "asc", this._savePreference(Ct, this._sortDirection);
  }
  _toggleCurrentHosts() {
    this._currentHostsOnly = !this._currentHostsOnly, this._savePreference(Pt, String(this._currentHostsOnly));
  }
  _compareIPs(t, e) {
    const s = t.split(".").map(Number), r = e.split(".").map(Number);
    for (let n = 0; n < 4; n++) {
      const i = (s[n] || 0) - (r[n] || 0);
      if (i !== 0) return i;
    }
    return 0;
  }
  _sortHosts(t) {
    const e = this._sortDirection === "asc" ? 1 : -1;
    return [...t].sort((s, r) => {
      let n = "", i = "", c = 0;
      return this._sortBy === "name" ? (n = s.display_name || s.custom_name || s.hostname || "Unknown", i = r.display_name || r.custom_name || r.hostname || "Unknown", c = n.localeCompare(i, void 0, { sensitivity: "base", numeric: !0 })) : this._sortBy === "ip" ? (n = s.ip || "", i = r.ip || "", c = this._compareIPs(n, i)) : this._sortBy === "first_seen" ? (n = s.created_at || "", i = r.created_at || "", c = n.localeCompare(i)) : (n = s.last_seen || "", i = r.last_seen || "", c = n.localeCompare(i)), !n && i ? 1 : n && !i ? -1 : c !== 0 ? c * e : this._compareIPs(s.ip || "", r.ip || "");
    });
  }
  _compareScannerVersions(t, e) {
    const s = /^(\d+)\.(\d+)\.(\d+)(?:-(alpha|beta|rc)\.(\d+))?$/, r = t.match(s), n = e.match(s);
    if (!r || !n) return null;
    for (let g = 1; g <= 3; g++) {
      const p = Number(r[g]) - Number(n[g]);
      if (p !== 0) return p;
    }
    const i = { alpha: 0, beta: 1, rc: 2 }, c = r[4], l = n[4];
    if (!c && !l) return 0;
    if (!c) return 1;
    if (!l) return -1;
    const h = i[c] - i[l];
    return h !== 0 ? h : Number(r[5]) - Number(n[5]);
  }
  _compatibilityWarnings(t) {
    if (!t || t.api_version === void 0 && t.scanner_version === void 0) return [];
    const e = [];
    t.api_version !== Nt && e.push(
      `MQTT API v${t.api_version ?? "unknown"} is not supported; this frontend requires v${Nt}.`
    ), (Array.isArray(t.hosts) ? t.hosts : []).some((n) => !Object.prototype.hasOwnProperty.call(n, "is_current")) && e.push("The scanner state lacks current-host information, so the current-host filter is unavailable.");
    const r = t.scanner_version;
    if (!r)
      e.push(`Scanner version is missing; version ${B} or newer is required.`);
    else {
      const n = this._compareScannerVersions(r, B);
      n === null ? e.push(`Scanner version '${r}' could not be verified; ${B} or newer is required.`) : n < 0 && e.push(`Scanner ${r} is too old; upgrade to ${B} or newer.`);
    }
    return e;
  }
  render() {
    var v;
    const t = this._scanData, e = this._progress, s = (t == null ? void 0 : t.hosts) || [], r = this._currentHostsOnly ? s.filter((d) => d.is_current !== !1) : s, n = this._sortHosts(r), i = this._compatibilityWarnings(t), c = ((v = this._scanner) == null ? void 0 : v.scanner_name) || (t == null ? void 0 : t.scanner_name) || "Fortag scanner", l = e.status === "queued" ? "Scan queued..." : e.status === "scanning_hosts" ? `Discovering active hosts in ${e.target}...` : e.status === "scanning_ports" ? `Scanning TCP ports for ${e.target}...` : e.status === "scanning_udp" ? "Classifying bounded UDP port states..." : e.status === "scanning_tcp_content" ? `Collecting bounded HTTP/HTTPS content from ${e.target}...` : e.message || "", h = e.status === "idle" && e.outcome === "failed", g = e.status === "idle" && e.outcome === "partial", p = this._scanning ? "scanning" : this._scanner && (t == null ? void 0 : t.scanner_status) !== "offline" ? "online" : "offline", b = {
      ...this._scanner || {},
      scanner_version: t == null ? void 0 : t.scanner_version,
      api_version: t == null ? void 0 : t.api_version,
      schema_version: t == null ? void 0 : t.schema_version,
      scan_range: t == null ? void 0 : t.scan_range,
      status: p,
      availability_updated_at: t == null ? void 0 : t.availability_updated_at,
      collector_configuration: this._reportedConfig
    };
    return u`
      <div class="header">
        <details class="scanner-details">
          <summary class="scanner-summary ${p}">${c} — ${(t == null ? void 0 : t.scan_range) || "range unavailable"}</summary>
          <button class="action-btn" @click="${this._renameScanner}">Rename scanner</button>
          <pre>${JSON.stringify(b, null, 2)}</pre>
        </details>
        <div class="range-config">
            <span>Target:</span>
            <input class="range-input" .value="${this._editingRange ? this._rangeDraft : (t == null ? void 0 : t.scan_range) || ""}" @input="${this._updateRangeDraft}" ?disabled="${!this._editingRange}">
            ${this._editingRange ? u`
                <button class="action-btn" @click="${this._updateRange}">Save</button>
                <button class="action-btn" @click="${this._enableRangeAutoDetection}">Use auto-detect</button>
                <button class="action-btn" @click="${this._cancelRangeEdit}">Cancel</button>
            ` : u`
                <button class="action-btn" @click="${this._beginRangeEdit}">Edit</button>
            `}
        </div>
        <button 
          class="main-button"
          @click="${this._triggerScan}" 
          .disabled="${this._scanning}">
          ${this._scanning ? "Scanning..." : "Scan Now"}
        </button>
      </div>

      ${i.length ? u`
        <div class="compatibility-warning" role="alert">
          <strong>Fortag compatibility warning</strong>
          <div>Frontend ${st} detected scanner ${(t == null ? void 0 : t.scanner_version) || "unknown"} with MQTT API v${(t == null ? void 0 : t.api_version) ?? "unknown"}.</div>
          <ul>
            ${i.map((d) => u`<li>${d}</li>`)}
          </ul>
        </div>
      ` : ""}

      ${this._scanning || e.status === "queued" || h || g ? u`
        <div class="progress-banner ${h ? "error" : g ? "warning" : ""}">
            ${this._scanning ? u`<ha-circular-progress active size="small"></ha-circular-progress>` : ""}
            <span>
                ${l}
                ${this._scanning ? u`<br><small>Showing results from the previous completed scan (${this._dataAge(t == null ? void 0 : t.last_scan)}).</small>` : ""}
                ${h || g ? u`
                  ${e.detail ? u`<br><small>${e.detail}</small>` : ""}
                  ${e.error_code ? u`<br><small>Error code: ${e.error_code}. See scanner logs for technical details.</small>` : ""}
                ` : ""}
            </span>
        </div>
      ` : ""}

      <div class="stats">
        <div class="stat-card">
          <div class="label">Last Full Scan</div>
          <div class="value">${(t == null ? void 0 : t.last_scan) || "Never"}</div>
        </div>
        <div class="stat-card">
          <div class="label">Duration</div>
          <div class="value">${(t == null ? void 0 : t.duration) || "N/A"}</div>
        </div>
        <div class="stat-card">
          <div class="label">Data Age</div>
          <div class="value">${this._dataAge(t == null ? void 0 : t.last_scan)}</div>
        </div>
        <div class="stat-card">
          <div class="label">Scanner</div>
          <div class="value">${(t == null ? void 0 : t.scanner_version) || "Unknown"} · MQTT API v${(t == null ? void 0 : t.api_version) ?? "?"} · Frontend ${st}</div>
        </div>
      </div>

      <div class="controls-bar">
          <button
            class="action-btn host-scope"
            @click="${this._toggleCurrentHosts}"
            title="Switch between hosts identified in the latest scan and all known hosts"
            aria-pressed="${this._currentHostsOnly}">
            ${this._currentHostsOnly ? `Current hosts (${n.length})` : `All known hosts (${n.length})`}
          </button>
          <span>Sort by:</span>
          <select class="sort-select" .value="${this._sortBy}" @change="${this._handleSortChange}" aria-label="Sort hosts by">
              <option value="name">Name</option>
              <option value="ip">IP Address</option>
              <option value="first_seen">First Detected</option>
              <option value="last_seen">Last Detected</option>
          </select>
          <button
            class="action-btn sort-direction"
            @click="${this._toggleSortDirection}"
            title="Reverse sort direction"
            aria-label="Sort ${this._sortDirection === "asc" ? "ascending" : "descending"}; click to reverse">
            ${this._sortDirection === "asc" ? "Ascending ↑" : "Descending ↓"}
          </button>
      </div>

      <table class="host-table">
        <thead>
          <tr>
            <th>IP Address</th>
            <th>MAC Address</th>
            <th>Name / Hostname</th>
            <th>OS Guess</th>
            <th>Port States</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${n.map((d, Lt) => {
      var ht, pt, ut, gt;
      const ct = Lt % 2 === 0 ? "host-tone-even" : "host-tone-odd", Dt = String(d.mac || "").toUpperCase() === this._highlightMAC, G = (ht = d.ports) == null ? void 0 : ht.some(
        (a) => a.state === "open" && typeof a.scripts == "string" && a.scripts.trim().length > 0
      ), lt = Array.isArray(d.identity_observations) && d.identity_observations.length > 0, dt = (pt = d.ports) == null ? void 0 : pt.some((a) => a.protocol === "tcp" && a.state === "open" && (a.port === 80 || a.port === 443)), q = G || lt || dt, J = ["scanning_ports", "scanning_udp", "scanning_tcp_content"].includes(e == null ? void 0 : e.status) && (((ut = e == null ? void 0 : e.active_job) == null ? void 0 : ut.mac) === d.mac || (e == null ? void 0 : e.target) === d.ip), T = Array.isArray(e == null ? void 0 : e.queue) ? e.queue.findIndex((a) => a.mac === d.mac || a.ip === d.ip) : -1;
      return u`
            <tr
              data-host-mac="${d.mac}"
              tabindex="-1"
              class="${ct} ${Dt ? "deep-link-target" : ""}">
              <td>${d.ip}</td>
              <td><code>${d.mac}</code></td>
              <td>
                <div style="display: flex; flex-direction: column;">
                  <div>
                    ${!d.is_acknowledged && d.is_new_host ? u`
                        <span class="badge badge-new">NEW HOST</span>
                        <button class="ack-btn" @click="${() => this._acknowledge(d.mac)}">ACK</button>
                    ` : ""}
                    ${d.is_randomized ? u`<span class="badge badge-random">RANDOM MAC</span>` : ""}
                    ${J ? u`<span class="badge">SCANNING NOW</span>` : ""}
                    ${T >= 0 ? u`<span class="badge">SCAN QUEUED #${T + 1}</span>` : ""}
                  </div>
                  <strong>${d.display_name || d.custom_name || d.hostname || "Unknown"}</strong>
                  ${d.display_name_source ? u`<small>Name source: ${d.display_name_source}</small>` : ""}
                  <div style="font-size: 0.85em; color: var(--secondary-text-color); margin-top: 4px; line-height: 1.3;">
                    First seen: ${d.created_at || "N/A"}<br>
                    Last seen: ${d.last_seen || "N/A"}
                  </div>
                </div>
              </td>
              <td>${d.os || "Unknown"}</td>
              <td>
                ${(gt = d.ports) == null ? void 0 : gt.filter((a) => a.state === "open" || a.protocol === "udp").map((a) => u`
                  <div
                    class="${String(d.mac || "").toUpperCase() === this._highlightMAC && a.port === this._highlightPort && (!this._highlightProtocol || String(a.protocol || "").toLowerCase() === this._highlightProtocol) ? "deep-link-port" : ""}"
                    style="display: flex; align-items: center; gap: 4px; margin-bottom: 2px;">
                    ${!a.is_acknowledged && a.is_new ? u`<span style="color: var(--error-color); font-weight: bold;">[NEW]</span>` : ""}
                    ${a.port}/${a.protocol}${a.service ? a.service_source === "etc_services" ? ` (likely ${a.service}; ${a.service_confidence} confidence${a.service_ambiguous ? ", ambiguous assignment" : ""})` : ` (${a.service})` : ""}${a.protocol === "udp" ? ` — ${String(a.state).replaceAll("_", " ")}` : ""}
                    ${!a.is_acknowledged && a.is_new ? u`
                        <button class="ack-btn" @click="${() => this._acknowledge(d.mac, a.port, a.protocol)}">ACK</button>
                    ` : ""}
					${a.protocol === "tcp" && (a.port === 80 || a.port === 443) ? u`
					  <button class="ack-btn" @click="${() => this._triggerTCPContent(d, a)}">Inspect</button>
					` : ""}
                  </div>
                `)}
              </td>
              <td>
                <button
                  class="action-btn"
                  ?disabled="${!q}"
                  title="${q ? "Show extended analysis" : "No extended analysis is available from the current scanner"}"
                  @click="${() => this._toggleExpand(d.mac)}">
                  ${q && this._expandedMAC === d.mac ? "Hide Details" : "Details"}
                </button>
                <button class="action-btn" @click="${() => this._renameHost(d.mac, d.display_name || d.custom_name || d.hostname)}">
                  Rename
                </button>
                <button
                  class="action-btn"
                  ?disabled="${!d.ip || J || T >= 0}"
                  title="Queue a scan of this device behind the active scan"
                  @click="${() => this._triggerTargetScan(d)}">
                  ${J ? "Scanning device" : T >= 0 ? `Queued #${T + 1}` : "Scan device"}
                </button>
              </td>
            </tr>
            ${this._expandedMAC === d.mac && q ? u`
              <tr class="details-row ${ct}">
                <td colspan="6">
                  <div class="details-container">
                    <strong>Extended Analysis for ${d.mac}:</strong>
                    ${lt ? u`
                      <div class="identity-observations">
                        ${d.identity_observations.map((a) => {
        const E = this._observationEndpoint(a), O = this._additionalObservationEvidence(a);
        return u`
                            <div class="identity-observation">
                              <span class="identity-source">${a.source}${E ? ` · ${E}` : ""}</span>
                              <strong>${this._observationLabel(a)}</strong>: ${a.value}
                              <br><small>
                                Confidence ${a.confidence}% · ${a.stability}
                                ${a.observed_address ? ` · observed at ${a.observed_address}` : ""}
                                · last seen ${a.last_seen}
                              </small>
                              ${O.length ? u`
                                <br><small>Evidence: ${O.map(([z, Y]) => `${z}=${String(Y)}`).join(", ")}</small>
                              ` : ""}
                            </div>
                          `;
      })}
                      </div>
                    ` : ""}
                    ${G ? d.ports.filter((a) => a.state === "open" && a.scripts).map((a) => {
        var z;
        const E = a.scripts.split(`
`), O = [];
        for (; (z = E[0]) != null && z.startsWith("TLS WARNING — "); )
          O.push(E.shift());
        return u`
                        <strong>Port ${a.port}/${a.protocol}</strong>
                        ${O.map((Y) => u`<strong class="tls-warning">${Y}</strong>`)}
                        <div class="details-content">${E.join(`
`)}</div>
                      `;
      }) : ""}
					${dt && !G ? u`<small>Use Inspect beside an open HTTP/HTTPS port to collect bounded content.</small>` : ""}
                  </div>
                </td>
              </tr>
            ` : ""}
          `;
    })}
        </tbody>
      </table>
    `;
  }
};
at.styles = jt`
    :host {
      display: block;
      padding: 16px;
      background-color: var(--primary-background-color);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      border-bottom: 1px solid var(--divider-color);
      padding-bottom: 16px;
    }
    .scanner-summary {
      cursor: pointer;
      font-size: 1.25rem;
      font-weight: 600;
      padding: 6px 10px;
      border-left: 5px solid var(--disabled-text-color);
    }
    .scanner-summary.online { border-left-color: var(--success-color, #43a047); }
    .scanner-summary.scanning { border-left-color: var(--warning-color, #ff9800); }
    .scanner-summary.offline { border-left-color: var(--error-color, #db4437); }
    .scanner-details pre {
      position: absolute;
      z-index: 2;
      max-width: min(640px, 90vw);
      max-height: 60vh;
      overflow: auto;
      padding: 12px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color);
      box-shadow: var(--ha-card-box-shadow);
      font-size: 0.8rem;
    }
    .progress-banner {
        background: var(--primary-color);
        color: white;
        padding: 12px;
        border-radius: 8px;
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: bold;
        animation: pulse 2s infinite;
    }
    .progress-banner.warning {
      background: var(--warning-color);
      color: var(--text-primary-color, #111);
      animation: none;
    }
    .progress-banner.error {
      background: var(--error-color);
      animation: none;
    }
    .compatibility-warning {
      background: var(--warning-color);
      color: var(--text-primary-color, #111);
      padding: 12px 16px;
      border-radius: 8px;
      margin-bottom: 16px;
      line-height: 1.4;
    }
    .compatibility-warning strong {
      display: block;
      margin-bottom: 4px;
    }
    .compatibility-warning ul {
      margin: 4px 0 0;
      padding-left: 20px;
    }
    .identity-observations {
      display: grid;
      gap: 8px;
      margin-top: 8px;
    }
    .identity-observation {
      padding: 8px;
      border-left: 3px solid var(--primary-color);
      background: var(--secondary-background-color);
    }
    .identity-source {
      font-weight: 600;
      text-transform: uppercase;
      margin-right: 6px;
    }
    @keyframes pulse {
        0% { opacity: 0.9; }
        50% { opacity: 1; }
        100% { opacity: 0.9; }
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }
    .stat-card {
      background: var(--card-background-color);
      padding: 16px;
      border-radius: 8px;
      box-shadow: var(--ha-card-box-shadow, 0 2px 2px 0 rgba(0,0,0,0.14));
    }
    .range-config {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    .range-input {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        border: 1px solid var(--divider-color);
        padding: 4px 8px;
        border-radius: 4px;
    }
    .host-table {
      width: 100%;
      border-collapse: collapse;
      background: var(--card-background-color);
      border-radius: 8px;
      overflow: hidden;
    }
    th, td {
      text-align: left;
      padding: 12px;
      border-bottom: 1px solid var(--divider-color);
    }
    th {
      background: var(--secondary-background-color);
      font-weight: bold;
    }
    .controls-bar {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      margin-bottom: 16px;
      gap: 8px;
    }
    .sort-select {
      padding: 6px 12px;
      border-radius: 4px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-size: 0.9em;
      outline: none;
      cursor: pointer;
    }
    .sort-direction {
      min-width: 9.5em;
    }
    .host-scope {
      min-width: 12em;
    }
    tr.details-row td {
      background: var(--secondary-background-color);
      padding: 0;
    }
    tr.host-tone-even > td {
      background: var(--card-background-color);
    }
    tr.host-tone-odd > td {
      background: color-mix(
        in srgb,
        var(--secondary-background-color) 35%,
        var(--card-background-color)
      );
    }
    tr.deep-link-target > td {
      background: color-mix(in srgb, var(--primary-color) 14%, var(--card-background-color));
    }
    .deep-link-port {
      border-left: 4px solid var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      padding: 4px;
      border-radius: 4px;
    }
    .details-container {
      padding: 16px;
      background: var(--primary-background-color);
      border: 1px solid var(--divider-color);
      margin: 8px;
      border-radius: 4px;
    }
    .details-content {
      font-family: 'Courier New', Courier, monospace;
      white-space: pre-wrap;
      font-size: 0.85em;
      line-height: 1.4;
      max-height: 400px;
      overflow-y: auto;
      padding: 10px;
      background: #000;
      color: #0f0;
      border-radius: 4px;
    }
    .tls-warning {
      display: block;
      padding: 8px;
      background: #8b1924;
      color: white;
      font-weight: bold;
      overflow-wrap: anywhere;
    }
    .badge {
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 0.8em;
      font-weight: bold;
      margin-right: 4px;
    }
    .badge-new { background: var(--error-color); color: white; }
    .badge-random { background: var(--warning-color); color: black; }
    
    .action-btn {
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color);
      padding: 4px 8px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.85em;
      margin-right: 4px;
    }
    .action-btn:hover {
      background: var(--primary-color);
      color: white;
    }
    .action-btn:disabled,
    .action-btn:disabled:hover {
      opacity: 0.45;
      cursor: not-allowed;
      background: var(--secondary-background-color);
      color: var(--disabled-text-color);
    }
    .ack-btn {
      background: var(--warning-color);
      color: black;
      border: none;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.75em;
      cursor: pointer;
      font-weight: bold;
      margin-left: 4px;
    }

    .main-button {
      background: var(--primary-color);
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      font-weight: bold;
    }
    .main-button:hover { opacity: 0.9; }
    .main-button:disabled { background: var(--disabled-text-color); cursor: not-allowed; }
  `;
let _ = at;
f([
  Q({ type: Object })
], _.prototype, "hass");
f([
  Q({ type: Boolean })
], _.prototype, "narrow");
f([
  Q({ type: Object })
], _.prototype, "panel");
f([
  $()
], _.prototype, "_scanData");
f([
  $()
], _.prototype, "_progress");
f([
  $()
], _.prototype, "_scanner");
f([
  $()
], _.prototype, "_reportedConfig");
f([
  $()
], _.prototype, "_scanning");
f([
  $()
], _.prototype, "_expandedMAC");
f([
  $()
], _.prototype, "_editingRange");
f([
  $()
], _.prototype, "_rangeDraft");
f([
  $()
], _.prototype, "_sortBy");
f([
  $()
], _.prototype, "_sortDirection");
f([
  $()
], _.prototype, "_currentHostsOnly");
f([
  $()
], _.prototype, "_highlightMAC");
f([
  $()
], _.prototype, "_highlightPort");
f([
  $()
], _.prototype, "_highlightProtocol");
customElements.get(kt) || customElements.define(kt, _);
export {
  _ as FortagPanel
};
