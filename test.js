var th = e => {
    throw TypeError(e)
}
;
var Ll = (e, t, n) => t.has(e) || th("Cannot " + n);
var M = (e, t, n) => (Ll(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , J = (e, t, n) => t.has(e) ? th("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , G = (e, t, n, r) => (Ll(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , Le = (e, t, n) => (Ll(e, t, "access private method"),
n);
var ys = (e, t, n, r) => ({
    set _(i) {
        G(e, t, i, n)
    },
    get _() {
        return M(e, t, r)
    }
});
function a1(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const i in r)
                if (i !== "default" && !(i in e)) {
                    const o = Object.getOwnPropertyDescriptor(r, i);
                    o && Object.defineProperty(e, i, o.get ? o : {
                        enumerable: !0,
                        get: () => r[i]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
        r(i);
    new MutationObserver(i => {
        for (const o of i)
            if (o.type === "childList")
                for (const s of o.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && r(s)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(i) {
        const o = {};
        return i.integrity && (o.integrity = i.integrity),
        i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials" ? o.credentials = "include" : i.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin",
        o
    }
    function r(i) {
        if (i.ep)
            return;
        i.ep = !0;
        const o = n(i);
        fetch(i.href, o)
    }
}
)();
function xg(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var wg = {
    exports: {}
}
  , Xa = {}
  , Sg = {
    exports: {}
}
  , X = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ns = Symbol.for("react.element")
  , l1 = Symbol.for("react.portal")
  , u1 = Symbol.for("react.fragment")
  , c1 = Symbol.for("react.strict_mode")
  , d1 = Symbol.for("react.profiler")
  , f1 = Symbol.for("react.provider")
  , h1 = Symbol.for("react.context")
  , p1 = Symbol.for("react.forward_ref")
  , m1 = Symbol.for("react.suspense")
  , g1 = Symbol.for("react.memo")
  , y1 = Symbol.for("react.lazy")
  , nh = Symbol.iterator;
function v1(e) {
    return e === null || typeof e != "object" ? null : (e = nh && e[nh] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Eg = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , Cg = Object.assign
  , Tg = {};
function Bi(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Tg,
    this.updater = n || Eg
}
Bi.prototype.isReactComponent = {};
Bi.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
Bi.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function bg() {}
bg.prototype = Bi.prototype;
function ld(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Tg,
    this.updater = n || Eg
}
var ud = ld.prototype = new bg;
ud.constructor = ld;
Cg(ud, Bi.prototype);
ud.isPureReactComponent = !0;
var rh = Array.isArray
  , Pg = Object.prototype.hasOwnProperty
  , cd = {
    current: null
}
  , kg = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Rg(e, t, n) {
    var r, i = {}, o = null, s = null;
    if (t != null)
        for (r in t.ref !== void 0 && (s = t.ref),
        t.key !== void 0 && (o = "" + t.key),
        t)
            Pg.call(t, r) && !kg.hasOwnProperty(r) && (i[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        i.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        i.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
        a)
            i[r] === void 0 && (i[r] = a[r]);
    return {
        $$typeof: ns,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: cd.current
    }
}
function x1(e, t) {
    return {
        $$typeof: ns,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function dd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ns
}
function w1(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var ih = /\/+/g;
function Ol(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? w1("" + e.key) : t.toString(36)
}
function Ws(e, t, n, r, i) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var s = !1;
    if (e === null)
        s = !0;
    else
        switch (o) {
        case "string":
        case "number":
            s = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case ns:
            case l1:
                s = !0
            }
        }
    if (s)
        return s = e,
        i = i(s),
        e = r === "" ? "." + Ol(s, 0) : r,
        rh(i) ? (n = "",
        e != null && (n = e.replace(ih, "$&/") + "/"),
        Ws(i, t, n, "", function(u) {
            return u
        })) : i != null && (dd(i) && (i = x1(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(ih, "$&/") + "/") + e)),
        t.push(i)),
        1;
    if (s = 0,
    r = r === "" ? "." : r + ":",
    rh(e))
        for (var a = 0; a < e.length; a++) {
            o = e[a];
            var l = r + Ol(o, a);
            s += Ws(o, t, n, l, i)
        }
    else if (l = v1(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(o = e.next()).done; )
            o = o.value,
            l = r + Ol(o, a++),
            s += Ws(o, t, n, l, i);
    else if (o === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return s
}
function vs(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , i = 0;
    return Ws(e, r, "", "", function(o) {
        return t.call(n, o, i++)
    }),
    r
}
function S1(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var Ke = {
    current: null
}
  , Hs = {
    transition: null
}
  , E1 = {
    ReactCurrentDispatcher: Ke,
    ReactCurrentBatchConfig: Hs,
    ReactCurrentOwner: cd
};
function Ag() {
    throw Error("act(...) is not supported in production builds of React.")
}
X.Children = {
    map: vs,
    forEach: function(e, t, n) {
        vs(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return vs(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return vs(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!dd(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
X.Component = Bi;
X.Fragment = u1;
X.Profiler = d1;
X.PureComponent = ld;
X.StrictMode = c1;
X.Suspense = m1;
X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = E1;
X.act = Ag;
X.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Cg({}, e.props)
      , i = e.key
      , o = e.ref
      , s = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (o = t.ref,
        s = cd.current),
        t.key !== void 0 && (i = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            Pg.call(t, l) && !kg.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1)
        r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: ns,
        type: e.type,
        key: i,
        ref: o,
        props: r,
        _owner: s
    }
}
;
X.createContext = function(e) {
    return e = {
        $$typeof: h1,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: f1,
        _context: e
    },
    e.Consumer = e
}
;
X.createElement = Rg;
X.createFactory = function(e) {
    var t = Rg.bind(null, e);
    return t.type = e,
    t
}
;
X.createRef = function() {
    return {
        current: null
    }
}
;
X.forwardRef = function(e) {
    return {
        $$typeof: p1,
        render: e
    }
}
;
X.isValidElement = dd;
X.lazy = function(e) {
    return {
        $$typeof: y1,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: S1
    }
}
;
X.memo = function(e, t) {
    return {
        $$typeof: g1,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
X.startTransition = function(e) {
    var t = Hs.transition;
    Hs.transition = {};
    try {
        e()
    } finally {
        Hs.transition = t
    }
}
;
X.unstable_act = Ag;
X.useCallback = function(e, t) {
    return Ke.current.useCallback(e, t)
}
;
X.useContext = function(e) {
    return Ke.current.useContext(e)
}
;
X.useDebugValue = function() {}
;
X.useDeferredValue = function(e) {
    return Ke.current.useDeferredValue(e)
}
;
X.useEffect = function(e, t) {
    return Ke.current.useEffect(e, t)
}
;
X.useId = function() {
    return Ke.current.useId()
}
;
X.useImperativeHandle = function(e, t, n) {
    return Ke.current.useImperativeHandle(e, t, n)
}
;
X.useInsertionEffect = function(e, t) {
    return Ke.current.useInsertionEffect(e, t)
}
;
X.useLayoutEffect = function(e, t) {
    return Ke.current.useLayoutEffect(e, t)
}
;
X.useMemo = function(e, t) {
    return Ke.current.useMemo(e, t)
}
;
X.useReducer = function(e, t, n) {
    return Ke.current.useReducer(e, t, n)
}
;
X.useRef = function(e) {
    return Ke.current.useRef(e)
}
;
X.useState = function(e) {
    return Ke.current.useState(e)
}
;
X.useSyncExternalStore = function(e, t, n) {
    return Ke.current.useSyncExternalStore(e, t, n)
}
;
X.useTransition = function() {
    return Ke.current.useTransition()
}
;
X.version = "18.3.1";
Sg.exports = X;
var w = Sg.exports;
const L = xg(w)
  , Mg = a1({
    __proto__: null,
    default: L
}, [w]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var C1 = w
  , T1 = Symbol.for("react.element")
  , b1 = Symbol.for("react.fragment")
  , P1 = Object.prototype.hasOwnProperty
  , k1 = C1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , R1 = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Ng(e, t, n) {
    var r, i = {}, o = null, s = null;
    n !== void 0 && (o = "" + n),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
    for (r in t)
        P1.call(t, r) && !R1.hasOwnProperty(r) && (i[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            i[r] === void 0 && (i[r] = t[r]);
    return {
        $$typeof: T1,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: k1.current
    }
}
Xa.Fragment = b1;
Xa.jsx = Ng;
Xa.jsxs = Ng;
wg.exports = Xa;
var E = wg.exports
  , Dg = {
    exports: {}
}
  , ct = {}
  , Lg = {
    exports: {}
}
  , Og = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(P, A) {
        var I = P.length;
        P.push(A);
        e: for (; 0 < I; ) {
            var $ = I - 1 >>> 1
              , B = P[$];
            if (0 < i(B, A))
                P[$] = A,
                P[I] = B,
                I = $;
            else
                break e
        }
    }
    function n(P) {
        return P.length === 0 ? null : P[0]
    }
    function r(P) {
        if (P.length === 0)
            return null;
        var A = P[0]
          , I = P.pop();
        if (I !== A) {
            P[0] = I;
            e: for (var $ = 0, B = P.length, Y = B >>> 1; $ < Y; ) {
                var q = 2 * ($ + 1) - 1
                  , ve = P[q]
                  , De = q + 1
                  , ee = P[De];
                if (0 > i(ve, I))
                    De < B && 0 > i(ee, ve) ? (P[$] = ee,
                    P[De] = I,
                    $ = De) : (P[$] = ve,
                    P[q] = I,
                    $ = q);
                else if (De < B && 0 > i(ee, I))
                    P[$] = ee,
                    P[De] = I,
                    $ = De;
                else
                    break e
            }
        }
        return A
    }
    function i(P, A) {
        var I = P.sortIndex - A.sortIndex;
        return I !== 0 ? I : P.id - A.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var o = performance;
        e.unstable_now = function() {
            return o.now()
        }
    } else {
        var s = Date
          , a = s.now();
        e.unstable_now = function() {
            return s.now() - a
        }
    }
    var l = []
      , u = []
      , c = 1
      , d = null
      , f = 3
      , h = !1
      , v = !1
      , g = !1
      , x = typeof setTimeout == "function" ? setTimeout : null
      , m = typeof clearTimeout == "function" ? clearTimeout : null
      , p = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(P) {
        for (var A = n(u); A !== null; ) {
            if (A.callback === null)
                r(u);
            else if (A.startTime <= P)
                r(u),
                A.sortIndex = A.expirationTime,
                t(l, A);
            else
                break;
            A = n(u)
        }
    }
    function S(P) {
        if (g = !1,
        y(P),
        !v)
            if (n(l) !== null)
                v = !0,
                z(C);
            else {
                var A = n(u);
                A !== null && H(S, A.startTime - P)
            }
    }
    function C(P, A) {
        v = !1,
        g && (g = !1,
        m(k),
        k = -1),
        h = !0;
        var I = f;
        try {
            for (y(A),
            d = n(l); d !== null && (!(d.expirationTime > A) || P && !V()); ) {
                var $ = d.callback;
                if (typeof $ == "function") {
                    d.callback = null,
                    f = d.priorityLevel;
                    var B = $(d.expirationTime <= A);
                    A = e.unstable_now(),
                    typeof B == "function" ? d.callback = B : d === n(l) && r(l),
                    y(A)
                } else
                    r(l);
                d = n(l)
            }
            if (d !== null)
                var Y = !0;
            else {
                var q = n(u);
                q !== null && H(S, q.startTime - A),
                Y = !1
            }
            return Y
        } finally {
            d = null,
            f = I,
            h = !1
        }
    }
    var T = !1
      , b = null
      , k = -1
      , D = 5
      , R = -1;
    function V() {
        return !(e.unstable_now() - R < D)
    }
    function j() {
        if (b !== null) {
            var P = e.unstable_now();
            R = P;
            var A = !0;
            try {
                A = b(!0, P)
            } finally {
                A ? U() : (T = !1,
                b = null)
            }
        } else
            T = !1
    }
    var U;
    if (typeof p == "function")
        U = function() {
            p(j)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var O = new MessageChannel
          , W = O.port2;
        O.port1.onmessage = j,
        U = function() {
            W.postMessage(null)
        }
    } else
        U = function() {
            x(j, 0)
        }
        ;
    function z(P) {
        b = P,
        T || (T = !0,
        U())
    }
    function H(P, A) {
        k = x(function() {
            P(e.unstable_now())
        }, A)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(P) {
        P.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        v || h || (v = !0,
        z(C))
    }
    ,
    e.unstable_forceFrameRate = function(P) {
        0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : D = 0 < P ? Math.floor(1e3 / P) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }
    ,
    e.unstable_next = function(P) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var A = 3;
            break;
        default:
            A = f
        }
        var I = f;
        f = A;
        try {
            return P()
        } finally {
            f = I
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(P, A) {
        switch (P) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            P = 3
        }
        var I = f;
        f = P;
        try {
            return A()
        } finally {
            f = I
        }
    }
    ,
    e.unstable_scheduleCallback = function(P, A, I) {
        var $ = e.unstable_now();
        switch (typeof I == "object" && I !== null ? (I = I.delay,
        I = typeof I == "number" && 0 < I ? $ + I : $) : I = $,
        P) {
        case 1:
            var B = -1;
            break;
        case 2:
            B = 250;
            break;
        case 5:
            B = 1073741823;
            break;
        case 4:
            B = 1e4;
            break;
        default:
            B = 5e3
        }
        return B = I + B,
        P = {
            id: c++,
            callback: A,
            priorityLevel: P,
            startTime: I,
            expirationTime: B,
            sortIndex: -1
        },
        I > $ ? (P.sortIndex = I,
        t(u, P),
        n(l) === null && P === n(u) && (g ? (m(k),
        k = -1) : g = !0,
        H(S, I - $))) : (P.sortIndex = B,
        t(l, P),
        v || h || (v = !0,
        z(C))),
        P
    }
    ,
    e.unstable_shouldYield = V,
    e.unstable_wrapCallback = function(P) {
        var A = f;
        return function() {
            var I = f;
            f = A;
            try {
                return P.apply(this, arguments)
            } finally {
                f = I
            }
        }
    }
}
)(Og);
Lg.exports = Og;
var A1 = Lg.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var M1 = w
  , ut = A1;
function N(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var jg = new Set
  , Ao = {};
function Fr(e, t) {
    Ai(e, t),
    Ai(e + "Capture", t)
}
function Ai(e, t) {
    for (Ao[e] = t,
    e = 0; e < t.length; e++)
        jg.add(t[e])
}
var fn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , Au = Object.prototype.hasOwnProperty
  , N1 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , oh = {}
  , sh = {};
function D1(e) {
    return Au.call(sh, e) ? !0 : Au.call(oh, e) ? !1 : N1.test(e) ? sh[e] = !0 : (oh[e] = !0,
    !1)
}
function L1(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function O1(e, t, n, r) {
    if (t === null || typeof t > "u" || L1(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Ge(e, t, n, r, i, o, s) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = i,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = o,
    this.removeEmptyString = s
}
var Ne = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    Ne[e] = new Ge(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    Ne[t] = new Ge(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    Ne[e] = new Ge(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    Ne[e] = new Ge(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    Ne[e] = new Ge(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    Ne[e] = new Ge(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    Ne[e] = new Ge(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    Ne[e] = new Ge(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    Ne[e] = new Ge(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var fd = /[\-:]([a-z])/g;
function hd(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(fd, hd);
    Ne[t] = new Ge(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(fd, hd);
    Ne[t] = new Ge(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(fd, hd);
    Ne[t] = new Ge(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    Ne[e] = new Ge(e,1,!1,e.toLowerCase(),null,!1,!1)
});
Ne.xlinkHref = new Ge("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    Ne[e] = new Ge(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function pd(e, t, n, r) {
    var i = Ne.hasOwnProperty(t) ? Ne[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (O1(t, n, i, r) && (n = null),
    r || i === null ? D1(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName,
    r = i.attributeNamespace,
    n === null ? e.removeAttribute(t) : (i = i.type,
    n = i === 3 || i === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var vn = M1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , xs = Symbol.for("react.element")
  , Yr = Symbol.for("react.portal")
  , Xr = Symbol.for("react.fragment")
  , md = Symbol.for("react.strict_mode")
  , Mu = Symbol.for("react.profiler")
  , Ig = Symbol.for("react.provider")
  , Vg = Symbol.for("react.context")
  , gd = Symbol.for("react.forward_ref")
  , Nu = Symbol.for("react.suspense")
  , Du = Symbol.for("react.suspense_list")
  , yd = Symbol.for("react.memo")
  , Nn = Symbol.for("react.lazy")
  , Fg = Symbol.for("react.offscreen")
  , ah = Symbol.iterator;
function Zi(e) {
    return e === null || typeof e != "object" ? null : (e = ah && e[ah] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var pe = Object.assign, jl;
function uo(e) {
    if (jl === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            jl = t && t[1] || ""
        }
    return `
` + jl + e
}
var Il = !1;
function Vl(e, t) {
    if (!e || Il)
        return "";
    Il = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var i = u.stack.split(`
`), o = r.stack.split(`
`), s = i.length - 1, a = o.length - 1; 1 <= s && 0 <= a && i[s] !== o[a]; )
                a--;
            for (; 1 <= s && 0 <= a; s--,
            a--)
                if (i[s] !== o[a]) {
                    if (s !== 1 || a !== 1)
                        do
                            if (s--,
                            a--,
                            0 > a || i[s] !== o[a]) {
                                var l = `
` + i[s].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)),
                                l
                            }
                        while (1 <= s && 0 <= a);
                    break
                }
        }
    } finally {
        Il = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? uo(e) : ""
}
function j1(e) {
    switch (e.tag) {
    case 5:
        return uo(e.type);
    case 16:
        return uo("Lazy");
    case 13:
        return uo("Suspense");
    case 19:
        return uo("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = Vl(e.type, !1),
        e;
    case 11:
        return e = Vl(e.type.render, !1),
        e;
    case 1:
        return e = Vl(e.type, !0),
        e;
    default:
        return ""
    }
}
function Lu(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case Xr:
        return "Fragment";
    case Yr:
        return "Portal";
    case Mu:
        return "Profiler";
    case md:
        return "StrictMode";
    case Nu:
        return "Suspense";
    case Du:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Vg:
            return (e.displayName || "Context") + ".Consumer";
        case Ig:
            return (e._context.displayName || "Context") + ".Provider";
        case gd:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case yd:
            return t = e.displayName || null,
            t !== null ? t : Lu(e.type) || "Memo";
        case Nn:
            t = e._payload,
            e = e._init;
            try {
                return Lu(e(t))
            } catch {}
        }
    return null
}
function I1(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return Lu(t);
    case 8:
        return t === md ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function Zn(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function _g(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function V1(e) {
    var t = _g(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var i = n.get
          , o = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return i.call(this)
            },
            set: function(s) {
                r = "" + s,
                o.call(this, s)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(s) {
                r = "" + s
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function ws(e) {
    e._valueTracker || (e._valueTracker = V1(e))
}
function zg(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = _g(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function da(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function Ou(e, t) {
    var n = t.checked;
    return pe({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function lh(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = Zn(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function Bg(e, t) {
    t = t.checked,
    t != null && pd(e, "checked", t, !1)
}
function ju(e, t) {
    Bg(e, t);
    var n = Zn(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Iu(e, t.type, n) : t.hasOwnProperty("defaultValue") && Iu(e, t.type, Zn(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function uh(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function Iu(e, t, n) {
    (t !== "number" || da(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var co = Array.isArray;
function fi(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var i = 0; i < n.length; i++)
            t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++)
            i = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + Zn(n),
        t = null,
        i = 0; i < e.length; i++) {
            if (e[i].value === n) {
                e[i].selected = !0,
                r && (e[i].defaultSelected = !0);
                return
            }
            t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
    }
}
function Vu(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(N(91));
    return pe({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function ch(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(N(92));
            if (co(n)) {
                if (1 < n.length)
                    throw Error(N(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: Zn(n)
    }
}
function $g(e, t) {
    var n = Zn(t.value)
      , r = Zn(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function dh(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function Ug(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Fu(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ug(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Ss, Wg = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, i)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Ss = Ss || document.createElement("div"),
        Ss.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Ss.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Mo(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var mo = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , F1 = ["Webkit", "ms", "Moz", "O"];
Object.keys(mo).forEach(function(e) {
    F1.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        mo[t] = mo[e]
    })
});
function Hg(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || mo.hasOwnProperty(e) && mo[e] ? ("" + t).trim() : t + "px"
}
function Kg(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , i = Hg(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, i) : e[n] = i
        }
}
var _1 = pe({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function _u(e, t) {
    if (t) {
        if (_1[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(N(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(N(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(N(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(N(62))
    }
}
function zu(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var Bu = null;
function vd(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var $u = null
  , hi = null
  , pi = null;
function fh(e) {
    if (e = os(e)) {
        if (typeof $u != "function")
            throw Error(N(280));
        var t = e.stateNode;
        t && (t = tl(t),
        $u(e.stateNode, e.type, t))
    }
}
function Gg(e) {
    hi ? pi ? pi.push(e) : pi = [e] : hi = e
}
function Qg() {
    if (hi) {
        var e = hi
          , t = pi;
        if (pi = hi = null,
        fh(e),
        t)
            for (e = 0; e < t.length; e++)
                fh(t[e])
    }
}
function Yg(e, t) {
    return e(t)
}
function Xg() {}
var Fl = !1;
function qg(e, t, n) {
    if (Fl)
        return e(t, n);
    Fl = !0;
    try {
        return Yg(e, t, n)
    } finally {
        Fl = !1,
        (hi !== null || pi !== null) && (Xg(),
        Qg())
    }
}
function No(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = tl(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(N(231, t, typeof n));
    return n
}
var Uu = !1;
if (fn)
    try {
        var Ji = {};
        Object.defineProperty(Ji, "passive", {
            get: function() {
                Uu = !0
            }
        }),
        window.addEventListener("test", Ji, Ji),
        window.removeEventListener("test", Ji, Ji)
    } catch {
        Uu = !1
    }
function z1(e, t, n, r, i, o, s, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var go = !1
  , fa = null
  , ha = !1
  , Wu = null
  , B1 = {
    onError: function(e) {
        go = !0,
        fa = e
    }
};
function $1(e, t, n, r, i, o, s, a, l) {
    go = !1,
    fa = null,
    z1.apply(B1, arguments)
}
function U1(e, t, n, r, i, o, s, a, l) {
    if ($1.apply(this, arguments),
    go) {
        if (go) {
            var u = fa;
            go = !1,
            fa = null
        } else
            throw Error(N(198));
        ha || (ha = !0,
        Wu = u)
    }
}
function _r(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function Zg(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function hh(e) {
    if (_r(e) !== e)
        throw Error(N(188))
}
function W1(e) {
    var t = e.alternate;
    if (!t) {
        if (t = _r(e),
        t === null)
            throw Error(N(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null)
            break;
        var o = i.alternate;
        if (o === null) {
            if (r = i.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (i.child === o.child) {
            for (o = i.child; o; ) {
                if (o === n)
                    return hh(i),
                    e;
                if (o === r)
                    return hh(i),
                    t;
                o = o.sibling
            }
            throw Error(N(188))
        }
        if (n.return !== r.return)
            n = i,
            r = o;
        else {
            for (var s = !1, a = i.child; a; ) {
                if (a === n) {
                    s = !0,
                    n = i,
                    r = o;
                    break
                }
                if (a === r) {
                    s = !0,
                    r = i,
                    n = o;
                    break
                }
                a = a.sibling
            }
            if (!s) {
                for (a = o.child; a; ) {
                    if (a === n) {
                        s = !0,
                        n = o,
                        r = i;
                        break
                    }
                    if (a === r) {
                        s = !0,
                        r = o,
                        n = i;
                        break
                    }
                    a = a.sibling
                }
                if (!s)
                    throw Error(N(189))
            }
        }
        if (n.alternate !== r)
            throw Error(N(190))
    }
    if (n.tag !== 3)
        throw Error(N(188));
    return n.stateNode.current === n ? e : t
}
function Jg(e) {
    return e = W1(e),
    e !== null ? ey(e) : null
}
function ey(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = ey(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var ty = ut.unstable_scheduleCallback
  , ph = ut.unstable_cancelCallback
  , H1 = ut.unstable_shouldYield
  , K1 = ut.unstable_requestPaint
  , ye = ut.unstable_now
  , G1 = ut.unstable_getCurrentPriorityLevel
  , xd = ut.unstable_ImmediatePriority
  , ny = ut.unstable_UserBlockingPriority
  , pa = ut.unstable_NormalPriority
  , Q1 = ut.unstable_LowPriority
  , ry = ut.unstable_IdlePriority
  , qa = null
  , Xt = null;
function Y1(e) {
    if (Xt && typeof Xt.onCommitFiberRoot == "function")
        try {
            Xt.onCommitFiberRoot(qa, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var jt = Math.clz32 ? Math.clz32 : Z1
  , X1 = Math.log
  , q1 = Math.LN2;
function Z1(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (X1(e) / q1 | 0) | 0
}
var Es = 64
  , Cs = 4194304;
function fo(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function ma(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , i = e.suspendedLanes
      , o = e.pingedLanes
      , s = n & 268435455;
    if (s !== 0) {
        var a = s & ~i;
        a !== 0 ? r = fo(a) : (o &= s,
        o !== 0 && (r = fo(o)))
    } else
        s = n & ~i,
        s !== 0 ? r = fo(s) : o !== 0 && (r = fo(o));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & i) && (i = r & -r,
    o = t & -t,
    i >= o || i === 16 && (o & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - jt(t),
            i = 1 << n,
            r |= e[n],
            t &= ~i;
    return r
}
function J1(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function eS(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
        var s = 31 - jt(o)
          , a = 1 << s
          , l = i[s];
        l === -1 ? (!(a & n) || a & r) && (i[s] = J1(a, t)) : l <= t && (e.expiredLanes |= a),
        o &= ~a
    }
}
function Hu(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function iy() {
    var e = Es;
    return Es <<= 1,
    !(Es & 4194240) && (Es = 64),
    e
}
function _l(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function rs(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - jt(t),
    e[t] = n
}
function tS(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var i = 31 - jt(n)
          , o = 1 << i;
        t[i] = 0,
        r[i] = -1,
        e[i] = -1,
        n &= ~o
    }
}
function wd(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - jt(n)
          , i = 1 << r;
        i & t | e[r] & t && (e[r] |= t),
        n &= ~i
    }
}
var te = 0;
function oy(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var sy, Sd, ay, ly, uy, Ku = !1, Ts = [], Wn = null, Hn = null, Kn = null, Do = new Map, Lo = new Map, Ln = [], nS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function mh(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        Wn = null;
        break;
    case "dragenter":
    case "dragleave":
        Hn = null;
        break;
    case "mouseover":
    case "mouseout":
        Kn = null;
        break;
    case "pointerover":
    case "pointerout":
        Do.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Lo.delete(t.pointerId)
    }
}
function eo(e, t, n, r, i, o) {
    return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [i]
    },
    t !== null && (t = os(t),
    t !== null && Sd(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    i !== null && t.indexOf(i) === -1 && t.push(i),
    e)
}
function rS(e, t, n, r, i) {
    switch (t) {
    case "focusin":
        return Wn = eo(Wn, e, t, n, r, i),
        !0;
    case "dragenter":
        return Hn = eo(Hn, e, t, n, r, i),
        !0;
    case "mouseover":
        return Kn = eo(Kn, e, t, n, r, i),
        !0;
    case "pointerover":
        var o = i.pointerId;
        return Do.set(o, eo(Do.get(o) || null, e, t, n, r, i)),
        !0;
    case "gotpointercapture":
        return o = i.pointerId,
        Lo.set(o, eo(Lo.get(o) || null, e, t, n, r, i)),
        !0
    }
    return !1
}
function cy(e) {
    var t = yr(e.target);
    if (t !== null) {
        var n = _r(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = Zg(n),
                t !== null) {
                    e.blockedOn = t,
                    uy(e.priority, function() {
                        ay(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Ks(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = Gu(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Bu = r,
            n.target.dispatchEvent(r),
            Bu = null
        } else
            return t = os(n),
            t !== null && Sd(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function gh(e, t, n) {
    Ks(e) && n.delete(t)
}
function iS() {
    Ku = !1,
    Wn !== null && Ks(Wn) && (Wn = null),
    Hn !== null && Ks(Hn) && (Hn = null),
    Kn !== null && Ks(Kn) && (Kn = null),
    Do.forEach(gh),
    Lo.forEach(gh)
}
function to(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    Ku || (Ku = !0,
    ut.unstable_scheduleCallback(ut.unstable_NormalPriority, iS)))
}
function Oo(e) {
    function t(i) {
        return to(i, e)
    }
    if (0 < Ts.length) {
        to(Ts[0], e);
        for (var n = 1; n < Ts.length; n++) {
            var r = Ts[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Wn !== null && to(Wn, e),
    Hn !== null && to(Hn, e),
    Kn !== null && to(Kn, e),
    Do.forEach(t),
    Lo.forEach(t),
    n = 0; n < Ln.length; n++)
        r = Ln[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Ln.length && (n = Ln[0],
    n.blockedOn === null); )
        cy(n),
        n.blockedOn === null && Ln.shift()
}
var mi = vn.ReactCurrentBatchConfig
  , ga = !0;
function oS(e, t, n, r) {
    var i = te
      , o = mi.transition;
    mi.transition = null;
    try {
        te = 1,
        Ed(e, t, n, r)
    } finally {
        te = i,
        mi.transition = o
    }
}
function sS(e, t, n, r) {
    var i = te
      , o = mi.transition;
    mi.transition = null;
    try {
        te = 4,
        Ed(e, t, n, r)
    } finally {
        te = i,
        mi.transition = o
    }
}
function Ed(e, t, n, r) {
    if (ga) {
        var i = Gu(e, t, n, r);
        if (i === null)
            Yl(e, t, r, ya, n),
            mh(e, r);
        else if (rS(i, e, t, n, r))
            r.stopPropagation();
        else if (mh(e, r),
        t & 4 && -1 < nS.indexOf(e)) {
            for (; i !== null; ) {
                var o = os(i);
                if (o !== null && sy(o),
                o = Gu(e, t, n, r),
                o === null && Yl(e, t, r, ya, n),
                o === i)
                    break;
                i = o
            }
            i !== null && r.stopPropagation()
        } else
            Yl(e, t, r, null, n)
    }
}
var ya = null;
function Gu(e, t, n, r) {
    if (ya = null,
    e = vd(r),
    e = yr(e),
    e !== null)
        if (t = _r(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = Zg(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return ya = e,
    null
}
function dy(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (G1()) {
        case xd:
            return 1;
        case ny:
            return 4;
        case pa:
        case Q1:
            return 16;
        case ry:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var zn = null
  , Cd = null
  , Gs = null;
function fy() {
    if (Gs)
        return Gs;
    var e, t = Cd, n = t.length, r, i = "value"in zn ? zn.value : zn.textContent, o = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++)
        ;
    var s = n - e;
    for (r = 1; r <= s && t[n - r] === i[o - r]; r++)
        ;
    return Gs = i.slice(e, 1 < r ? 1 - r : void 0)
}
function Qs(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function bs() {
    return !0
}
function yh() {
    return !1
}
function dt(e) {
    function t(n, r, i, o, s) {
        this._reactName = n,
        this._targetInst = i,
        this.type = r,
        this.nativeEvent = o,
        this.target = s,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
            this[a] = n ? n(o) : o[a]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? bs : yh,
        this.isPropagationStopped = yh,
        this
    }
    return pe(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = bs)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = bs)
        },
        persist: function() {},
        isPersistent: bs
    }),
    t
}
var $i = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Td = dt($i), is = pe({}, $i, {
    view: 0,
    detail: 0
}), aS = dt(is), zl, Bl, no, Za = pe({}, is, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: bd,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== no && (no && e.type === "mousemove" ? (zl = e.screenX - no.screenX,
        Bl = e.screenY - no.screenY) : Bl = zl = 0,
        no = e),
        zl)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : Bl
    }
}), vh = dt(Za), lS = pe({}, Za, {
    dataTransfer: 0
}), uS = dt(lS), cS = pe({}, is, {
    relatedTarget: 0
}), $l = dt(cS), dS = pe({}, $i, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), fS = dt(dS), hS = pe({}, $i, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), pS = dt(hS), mS = pe({}, $i, {
    data: 0
}), xh = dt(mS), gS = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, yS = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, vS = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function xS(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = vS[e]) ? !!t[e] : !1
}
function bd() {
    return xS
}
var wS = pe({}, is, {
    key: function(e) {
        if (e.key) {
            var t = gS[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = Qs(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? yS[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: bd,
    charCode: function(e) {
        return e.type === "keypress" ? Qs(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? Qs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , SS = dt(wS)
  , ES = pe({}, Za, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , wh = dt(ES)
  , CS = pe({}, is, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: bd
})
  , TS = dt(CS)
  , bS = pe({}, $i, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , PS = dt(bS)
  , kS = pe({}, Za, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , RS = dt(kS)
  , AS = [9, 13, 27, 32]
  , Pd = fn && "CompositionEvent"in window
  , yo = null;
fn && "documentMode"in document && (yo = document.documentMode);
var MS = fn && "TextEvent"in window && !yo
  , hy = fn && (!Pd || yo && 8 < yo && 11 >= yo)
  , Sh = " "
  , Eh = !1;
function py(e, t) {
    switch (e) {
    case "keyup":
        return AS.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function my(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var qr = !1;
function NS(e, t) {
    switch (e) {
    case "compositionend":
        return my(t);
    case "keypress":
        return t.which !== 32 ? null : (Eh = !0,
        Sh);
    case "textInput":
        return e = t.data,
        e === Sh && Eh ? null : e;
    default:
        return null
    }
}
function DS(e, t) {
    if (qr)
        return e === "compositionend" || !Pd && py(e, t) ? (e = fy(),
        Gs = Cd = zn = null,
        qr = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return hy && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var LS = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function Ch(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!LS[e.type] : t === "textarea"
}
function gy(e, t, n, r) {
    Gg(r),
    t = va(t, "onChange"),
    0 < t.length && (n = new Td("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var vo = null
  , jo = null;
function OS(e) {
    ky(e, 0)
}
function Ja(e) {
    var t = ei(e);
    if (zg(t))
        return e
}
function jS(e, t) {
    if (e === "change")
        return t
}
var yy = !1;
if (fn) {
    var Ul;
    if (fn) {
        var Wl = "oninput"in document;
        if (!Wl) {
            var Th = document.createElement("div");
            Th.setAttribute("oninput", "return;"),
            Wl = typeof Th.oninput == "function"
        }
        Ul = Wl
    } else
        Ul = !1;
    yy = Ul && (!document.documentMode || 9 < document.documentMode)
}
function bh() {
    vo && (vo.detachEvent("onpropertychange", vy),
    jo = vo = null)
}
function vy(e) {
    if (e.propertyName === "value" && Ja(jo)) {
        var t = [];
        gy(t, jo, e, vd(e)),
        qg(OS, t)
    }
}
function IS(e, t, n) {
    e === "focusin" ? (bh(),
    vo = t,
    jo = n,
    vo.attachEvent("onpropertychange", vy)) : e === "focusout" && bh()
}
function VS(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Ja(jo)
}
function FS(e, t) {
    if (e === "click")
        return Ja(t)
}
function _S(e, t) {
    if (e === "input" || e === "change")
        return Ja(t)
}
function zS(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Ft = typeof Object.is == "function" ? Object.is : zS;
function Io(e, t) {
    if (Ft(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!Au.call(t, i) || !Ft(e[i], t[i]))
            return !1
    }
    return !0
}
function Ph(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function kh(e, t) {
    var n = Ph(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Ph(n)
    }
}
function xy(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xy(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function wy() {
    for (var e = window, t = da(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = da(e.document)
    }
    return t
}
function kd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function BS(e) {
    var t = wy()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && xy(n.ownerDocument.documentElement, n)) {
        if (r !== null && kd(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var i = n.textContent.length
                  , o = Math.min(r.start, i);
                r = r.end === void 0 ? o : Math.min(r.end, i),
                !e.extend && o > r && (i = r,
                r = o,
                o = i),
                i = kh(n, o);
                var s = kh(n, r);
                i && s && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(),
                t.setStart(i.node, i.offset),
                e.removeAllRanges(),
                o > r ? (e.addRange(t),
                e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var $S = fn && "documentMode"in document && 11 >= document.documentMode
  , Zr = null
  , Qu = null
  , xo = null
  , Yu = !1;
function Rh(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Yu || Zr == null || Zr !== da(r) || (r = Zr,
    "selectionStart"in r && kd(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    xo && Io(xo, r) || (xo = r,
    r = va(Qu, "onSelect"),
    0 < r.length && (t = new Td("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = Zr)))
}
function Ps(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var Jr = {
    animationend: Ps("Animation", "AnimationEnd"),
    animationiteration: Ps("Animation", "AnimationIteration"),
    animationstart: Ps("Animation", "AnimationStart"),
    transitionend: Ps("Transition", "TransitionEnd")
}
  , Hl = {}
  , Sy = {};
fn && (Sy = document.createElement("div").style,
"AnimationEvent"in window || (delete Jr.animationend.animation,
delete Jr.animationiteration.animation,
delete Jr.animationstart.animation),
"TransitionEvent"in window || delete Jr.transitionend.transition);
function el(e) {
    if (Hl[e])
        return Hl[e];
    if (!Jr[e])
        return e;
    var t = Jr[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Sy)
            return Hl[e] = t[n];
    return e
}
var Ey = el("animationend")
  , Cy = el("animationiteration")
  , Ty = el("animationstart")
  , by = el("transitionend")
  , Py = new Map
  , Ah = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function sr(e, t) {
    Py.set(e, t),
    Fr(t, [e])
}
for (var Kl = 0; Kl < Ah.length; Kl++) {
    var Gl = Ah[Kl]
      , US = Gl.toLowerCase()
      , WS = Gl[0].toUpperCase() + Gl.slice(1);
    sr(US, "on" + WS)
}
sr(Ey, "onAnimationEnd");
sr(Cy, "onAnimationIteration");
sr(Ty, "onAnimationStart");
sr("dblclick", "onDoubleClick");
sr("focusin", "onFocus");
sr("focusout", "onBlur");
sr(by, "onTransitionEnd");
Ai("onMouseEnter", ["mouseout", "mouseover"]);
Ai("onMouseLeave", ["mouseout", "mouseover"]);
Ai("onPointerEnter", ["pointerout", "pointerover"]);
Ai("onPointerLeave", ["pointerout", "pointerover"]);
Fr("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Fr("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Fr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Fr("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Fr("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Fr("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var ho = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , HS = new Set("cancel close invalid load scroll toggle".split(" ").concat(ho));
function Mh(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    U1(r, t, void 0, e),
    e.currentTarget = null
}
function ky(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , i = r.event;
        r = r.listeners;
        e: {
            var o = void 0;
            if (t)
                for (var s = r.length - 1; 0 <= s; s--) {
                    var a = r[s]
                      , l = a.instance
                      , u = a.currentTarget;
                    if (a = a.listener,
                    l !== o && i.isPropagationStopped())
                        break e;
                    Mh(i, a, u),
                    o = l
                }
            else
                for (s = 0; s < r.length; s++) {
                    if (a = r[s],
                    l = a.instance,
                    u = a.currentTarget,
                    a = a.listener,
                    l !== o && i.isPropagationStopped())
                        break e;
                    Mh(i, a, u),
                    o = l
                }
        }
    }
    if (ha)
        throw e = Wu,
        ha = !1,
        Wu = null,
        e
}
function se(e, t) {
    var n = t[ec];
    n === void 0 && (n = t[ec] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Ry(t, e, 2, !1),
    n.add(r))
}
function Ql(e, t, n) {
    var r = 0;
    t && (r |= 4),
    Ry(n, e, r, t)
}
var ks = "_reactListening" + Math.random().toString(36).slice(2);
function Vo(e) {
    if (!e[ks]) {
        e[ks] = !0,
        jg.forEach(function(n) {
            n !== "selectionchange" && (HS.has(n) || Ql(n, !1, e),
            Ql(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[ks] || (t[ks] = !0,
        Ql("selectionchange", !1, t))
    }
}
function Ry(e, t, n, r) {
    switch (dy(t)) {
    case 1:
        var i = oS;
        break;
    case 4:
        i = sS;
        break;
    default:
        i = Ed
    }
    n = i.bind(null, t, n, e),
    i = void 0,
    !Uu || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
    r ? i !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
        passive: i
    }) : e.addEventListener(t, n, !1)
}
function Yl(e, t, n, r, i) {
    var o = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var s = r.tag;
            if (s === 3 || s === 4) {
                var a = r.stateNode.containerInfo;
                if (a === i || a.nodeType === 8 && a.parentNode === i)
                    break;
                if (s === 4)
                    for (s = r.return; s !== null; ) {
                        var l = s.tag;
                        if ((l === 3 || l === 4) && (l = s.stateNode.containerInfo,
                        l === i || l.nodeType === 8 && l.parentNode === i))
                            return;
                        s = s.return
                    }
                for (; a !== null; ) {
                    if (s = yr(a),
                    s === null)
                        return;
                    if (l = s.tag,
                    l === 5 || l === 6) {
                        r = o = s;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    qg(function() {
        var u = o
          , c = vd(n)
          , d = [];
        e: {
            var f = Py.get(e);
            if (f !== void 0) {
                var h = Td
                  , v = e;
                switch (e) {
                case "keypress":
                    if (Qs(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    h = SS;
                    break;
                case "focusin":
                    v = "focus",
                    h = $l;
                    break;
                case "focusout":
                    v = "blur",
                    h = $l;
                    break;
                case "beforeblur":
                case "afterblur":
                    h = $l;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    h = vh;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    h = uS;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    h = TS;
                    break;
                case Ey:
                case Cy:
                case Ty:
                    h = fS;
                    break;
                case by:
                    h = PS;
                    break;
                case "scroll":
                    h = aS;
                    break;
                case "wheel":
                    h = RS;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    h = pS;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    h = wh
                }
                var g = (t & 4) !== 0
                  , x = !g && e === "scroll"
                  , m = g ? f !== null ? f + "Capture" : null : f;
                g = [];
                for (var p = u, y; p !== null; ) {
                    y = p;
                    var S = y.stateNode;
                    if (y.tag === 5 && S !== null && (y = S,
                    m !== null && (S = No(p, m),
                    S != null && g.push(Fo(p, S, y)))),
                    x)
                        break;
                    p = p.return
                }
                0 < g.length && (f = new h(f,v,null,n,c),
                d.push({
                    event: f,
                    listeners: g
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover",
                h = e === "mouseout" || e === "pointerout",
                f && n !== Bu && (v = n.relatedTarget || n.fromElement) && (yr(v) || v[hn]))
                    break e;
                if ((h || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window,
                h ? (v = n.relatedTarget || n.toElement,
                h = u,
                v = v ? yr(v) : null,
                v !== null && (x = _r(v),
                v !== x || v.tag !== 5 && v.tag !== 6) && (v = null)) : (h = null,
                v = u),
                h !== v)) {
                    if (g = vh,
                    S = "onMouseLeave",
                    m = "onMouseEnter",
                    p = "mouse",
                    (e === "pointerout" || e === "pointerover") && (g = wh,
                    S = "onPointerLeave",
                    m = "onPointerEnter",
                    p = "pointer"),
                    x = h == null ? f : ei(h),
                    y = v == null ? f : ei(v),
                    f = new g(S,p + "leave",h,n,c),
                    f.target = x,
                    f.relatedTarget = y,
                    S = null,
                    yr(c) === u && (g = new g(m,p + "enter",v,n,c),
                    g.target = y,
                    g.relatedTarget = x,
                    S = g),
                    x = S,
                    h && v)
                        t: {
                            for (g = h,
                            m = v,
                            p = 0,
                            y = g; y; y = Gr(y))
                                p++;
                            for (y = 0,
                            S = m; S; S = Gr(S))
                                y++;
                            for (; 0 < p - y; )
                                g = Gr(g),
                                p--;
                            for (; 0 < y - p; )
                                m = Gr(m),
                                y--;
                            for (; p--; ) {
                                if (g === m || m !== null && g === m.alternate)
                                    break t;
                                g = Gr(g),
                                m = Gr(m)
                            }
                            g = null
                        }
                    else
                        g = null;
                    h !== null && Nh(d, f, h, g, !1),
                    v !== null && x !== null && Nh(d, x, v, g, !0)
                }
            }
            e: {
                if (f = u ? ei(u) : window,
                h = f.nodeName && f.nodeName.toLowerCase(),
                h === "select" || h === "input" && f.type === "file")
                    var C = jS;
                else if (Ch(f))
                    if (yy)
                        C = _S;
                    else {
                        C = VS;
                        var T = IS
                    }
                else
                    (h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (C = FS);
                if (C && (C = C(e, u))) {
                    gy(d, C, n, c);
                    break e
                }
                T && T(e, f, u),
                e === "focusout" && (T = f._wrapperState) && T.controlled && f.type === "number" && Iu(f, "number", f.value)
            }
            switch (T = u ? ei(u) : window,
            e) {
            case "focusin":
                (Ch(T) || T.contentEditable === "true") && (Zr = T,
                Qu = u,
                xo = null);
                break;
            case "focusout":
                xo = Qu = Zr = null;
                break;
            case "mousedown":
                Yu = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                Yu = !1,
                Rh(d, n, c);
                break;
            case "selectionchange":
                if ($S)
                    break;
            case "keydown":
            case "keyup":
                Rh(d, n, c)
            }
            var b;
            if (Pd)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var k = "onCompositionStart";
                        break e;
                    case "compositionend":
                        k = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        k = "onCompositionUpdate";
                        break e
                    }
                    k = void 0
                }
            else
                qr ? py(e, n) && (k = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (k = "onCompositionStart");
            k && (hy && n.locale !== "ko" && (qr || k !== "onCompositionStart" ? k === "onCompositionEnd" && qr && (b = fy()) : (zn = c,
            Cd = "value"in zn ? zn.value : zn.textContent,
            qr = !0)),
            T = va(u, k),
            0 < T.length && (k = new xh(k,e,null,n,c),
            d.push({
                event: k,
                listeners: T
            }),
            b ? k.data = b : (b = my(n),
            b !== null && (k.data = b)))),
            (b = MS ? NS(e, n) : DS(e, n)) && (u = va(u, "onBeforeInput"),
            0 < u.length && (c = new xh("onBeforeInput","beforeinput",null,n,c),
            d.push({
                event: c,
                listeners: u
            }),
            c.data = b))
        }
        ky(d, t)
    })
}
function Fo(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function va(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var i = e
          , o = i.stateNode;
        i.tag === 5 && o !== null && (i = o,
        o = No(e, n),
        o != null && r.unshift(Fo(e, o, i)),
        o = No(e, t),
        o != null && r.push(Fo(e, o, i))),
        e = e.return
    }
    return r
}
function Gr(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function Nh(e, t, n, r, i) {
    for (var o = t._reactName, s = []; n !== null && n !== r; ) {
        var a = n
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === r)
            break;
        a.tag === 5 && u !== null && (a = u,
        i ? (l = No(n, o),
        l != null && s.unshift(Fo(n, l, a))) : i || (l = No(n, o),
        l != null && s.push(Fo(n, l, a)))),
        n = n.return
    }
    s.length !== 0 && e.push({
        event: t,
        listeners: s
    })
}
var KS = /\r\n?/g
  , GS = /\u0000|\uFFFD/g;
function Dh(e) {
    return (typeof e == "string" ? e : "" + e).replace(KS, `
`).replace(GS, "")
}
function Rs(e, t, n) {
    if (t = Dh(t),
    Dh(e) !== t && n)
        throw Error(N(425))
}
function xa() {}
var Xu = null
  , qu = null;
function Zu(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var Ju = typeof setTimeout == "function" ? setTimeout : void 0
  , QS = typeof clearTimeout == "function" ? clearTimeout : void 0
  , Lh = typeof Promise == "function" ? Promise : void 0
  , YS = typeof queueMicrotask == "function" ? queueMicrotask : typeof Lh < "u" ? function(e) {
    return Lh.resolve(null).then(e).catch(XS)
}
: Ju;
function XS(e) {
    setTimeout(function() {
        throw e
    })
}
function Xl(e, t) {
    var n = t
      , r = 0;
    do {
        var i = n.nextSibling;
        if (e.removeChild(n),
        i && i.nodeType === 8)
            if (n = i.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(i),
                    Oo(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = i
    } while (n);
    Oo(t)
}
function Gn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function Oh(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Ui = Math.random().toString(36).slice(2)
  , Qt = "__reactFiber$" + Ui
  , _o = "__reactProps$" + Ui
  , hn = "__reactContainer$" + Ui
  , ec = "__reactEvents$" + Ui
  , qS = "__reactListeners$" + Ui
  , ZS = "__reactHandles$" + Ui;
function yr(e) {
    var t = e[Qt];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[hn] || n[Qt]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = Oh(e); e !== null; ) {
                    if (n = e[Qt])
                        return n;
                    e = Oh(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function os(e) {
    return e = e[Qt] || e[hn],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function ei(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(N(33))
}
function tl(e) {
    return e[_o] || null
}
var tc = []
  , ti = -1;
function ar(e) {
    return {
        current: e
    }
}
function ae(e) {
    0 > ti || (e.current = tc[ti],
    tc[ti] = null,
    ti--)
}
function re(e, t) {
    ti++,
    tc[ti] = e.current,
    e.current = t
}
var Jn = {}
  , Fe = ar(Jn)
  , Ze = ar(!1)
  , Dr = Jn;
function Mi(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return Jn;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, o;
    for (o in n)
        i[o] = t[o];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = i),
    i
}
function Je(e) {
    return e = e.childContextTypes,
    e != null
}
function wa() {
    ae(Ze),
    ae(Fe)
}
function jh(e, t, n) {
    if (Fe.current !== Jn)
        throw Error(N(168));
    re(Fe, t),
    re(Ze, n)
}
function Ay(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var i in r)
        if (!(i in t))
            throw Error(N(108, I1(e) || "Unknown", i));
    return pe({}, n, r)
}
function Sa(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Jn,
    Dr = Fe.current,
    re(Fe, e),
    re(Ze, Ze.current),
    !0
}
function Ih(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(N(169));
    n ? (e = Ay(e, t, Dr),
    r.__reactInternalMemoizedMergedChildContext = e,
    ae(Ze),
    ae(Fe),
    re(Fe, e)) : ae(Ze),
    re(Ze, n)
}
var an = null
  , nl = !1
  , ql = !1;
function My(e) {
    an === null ? an = [e] : an.push(e)
}
function JS(e) {
    nl = !0,
    My(e)
}
function lr() {
    if (!ql && an !== null) {
        ql = !0;
        var e = 0
          , t = te;
        try {
            var n = an;
            for (te = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            an = null,
            nl = !1
        } catch (i) {
            throw an !== null && (an = an.slice(e + 1)),
            ty(xd, lr),
            i
        } finally {
            te = t,
            ql = !1
        }
    }
    return null
}
var ni = []
  , ri = 0
  , Ea = null
  , Ca = 0
  , pt = []
  , mt = 0
  , Lr = null
  , un = 1
  , cn = "";
function pr(e, t) {
    ni[ri++] = Ca,
    ni[ri++] = Ea,
    Ea = e,
    Ca = t
}
function Ny(e, t, n) {
    pt[mt++] = un,
    pt[mt++] = cn,
    pt[mt++] = Lr,
    Lr = e;
    var r = un;
    e = cn;
    var i = 32 - jt(r) - 1;
    r &= ~(1 << i),
    n += 1;
    var o = 32 - jt(t) + i;
    if (30 < o) {
        var s = i - i % 5;
        o = (r & (1 << s) - 1).toString(32),
        r >>= s,
        i -= s,
        un = 1 << 32 - jt(t) + i | n << i | r,
        cn = o + e
    } else
        un = 1 << o | n << i | r,
        cn = e
}
function Rd(e) {
    e.return !== null && (pr(e, 1),
    Ny(e, 1, 0))
}
function Ad(e) {
    for (; e === Ea; )
        Ea = ni[--ri],
        ni[ri] = null,
        Ca = ni[--ri],
        ni[ri] = null;
    for (; e === Lr; )
        Lr = pt[--mt],
        pt[mt] = null,
        cn = pt[--mt],
        pt[mt] = null,
        un = pt[--mt],
        pt[mt] = null
}
var at = null
  , st = null
  , ue = !1
  , Ot = null;
function Dy(e, t) {
    var n = gt(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function Vh(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        at = e,
        st = Gn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        at = e,
        st = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = Lr !== null ? {
            id: un,
            overflow: cn
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = gt(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        at = e,
        st = null,
        !0) : !1;
    default:
        return !1
    }
}
function nc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function rc(e) {
    if (ue) {
        var t = st;
        if (t) {
            var n = t;
            if (!Vh(e, t)) {
                if (nc(e))
                    throw Error(N(418));
                t = Gn(n.nextSibling);
                var r = at;
                t && Vh(e, t) ? Dy(r, n) : (e.flags = e.flags & -4097 | 2,
                ue = !1,
                at = e)
            }
        } else {
            if (nc(e))
                throw Error(N(418));
            e.flags = e.flags & -4097 | 2,
            ue = !1,
            at = e
        }
    }
}
function Fh(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    at = e
}
function As(e) {
    if (e !== at)
        return !1;
    if (!ue)
        return Fh(e),
        ue = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Zu(e.type, e.memoizedProps)),
    t && (t = st)) {
        if (nc(e))
            throw Ly(),
            Error(N(418));
        for (; t; )
            Dy(e, t),
            t = Gn(t.nextSibling)
    }
    if (Fh(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(N(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            st = Gn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            st = null
        }
    } else
        st = at ? Gn(e.stateNode.nextSibling) : null;
    return !0
}
function Ly() {
    for (var e = st; e; )
        e = Gn(e.nextSibling)
}
function Ni() {
    st = at = null,
    ue = !1
}
function Md(e) {
    Ot === null ? Ot = [e] : Ot.push(e)
}
var eE = vn.ReactCurrentBatchConfig;
function ro(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(N(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(N(147, e));
            var i = r
              , o = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(s) {
                var a = i.refs;
                s === null ? delete a[o] : a[o] = s
            }
            ,
            t._stringRef = o,
            t)
        }
        if (typeof e != "string")
            throw Error(N(284));
        if (!n._owner)
            throw Error(N(290, e))
    }
    return e
}
function Ms(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(N(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function _h(e) {
    var t = e._init;
    return t(e._payload)
}
function Oy(e) {
    function t(m, p) {
        if (e) {
            var y = m.deletions;
            y === null ? (m.deletions = [p],
            m.flags |= 16) : y.push(p)
        }
    }
    function n(m, p) {
        if (!e)
            return null;
        for (; p !== null; )
            t(m, p),
            p = p.sibling;
        return null
    }
    function r(m, p) {
        for (m = new Map; p !== null; )
            p.key !== null ? m.set(p.key, p) : m.set(p.index, p),
            p = p.sibling;
        return m
    }
    function i(m, p) {
        return m = qn(m, p),
        m.index = 0,
        m.sibling = null,
        m
    }
    function o(m, p, y) {
        return m.index = y,
        e ? (y = m.alternate,
        y !== null ? (y = y.index,
        y < p ? (m.flags |= 2,
        p) : y) : (m.flags |= 2,
        p)) : (m.flags |= 1048576,
        p)
    }
    function s(m) {
        return e && m.alternate === null && (m.flags |= 2),
        m
    }
    function a(m, p, y, S) {
        return p === null || p.tag !== 6 ? (p = iu(y, m.mode, S),
        p.return = m,
        p) : (p = i(p, y),
        p.return = m,
        p)
    }
    function l(m, p, y, S) {
        var C = y.type;
        return C === Xr ? c(m, p, y.props.children, S, y.key) : p !== null && (p.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Nn && _h(C) === p.type) ? (S = i(p, y.props),
        S.ref = ro(m, p, y),
        S.return = m,
        S) : (S = ta(y.type, y.key, y.props, null, m.mode, S),
        S.ref = ro(m, p, y),
        S.return = m,
        S)
    }
    function u(m, p, y, S) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation ? (p = ou(y, m.mode, S),
        p.return = m,
        p) : (p = i(p, y.children || []),
        p.return = m,
        p)
    }
    function c(m, p, y, S, C) {
        return p === null || p.tag !== 7 ? (p = Ar(y, m.mode, S, C),
        p.return = m,
        p) : (p = i(p, y),
        p.return = m,
        p)
    }
    function d(m, p, y) {
        if (typeof p == "string" && p !== "" || typeof p == "number")
            return p = iu("" + p, m.mode, y),
            p.return = m,
            p;
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
            case xs:
                return y = ta(p.type, p.key, p.props, null, m.mode, y),
                y.ref = ro(m, null, p),
                y.return = m,
                y;
            case Yr:
                return p = ou(p, m.mode, y),
                p.return = m,
                p;
            case Nn:
                var S = p._init;
                return d(m, S(p._payload), y)
            }
            if (co(p) || Zi(p))
                return p = Ar(p, m.mode, y, null),
                p.return = m,
                p;
            Ms(m, p)
        }
        return null
    }
    function f(m, p, y, S) {
        var C = p !== null ? p.key : null;
        if (typeof y == "string" && y !== "" || typeof y == "number")
            return C !== null ? null : a(m, p, "" + y, S);
        if (typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case xs:
                return y.key === C ? l(m, p, y, S) : null;
            case Yr:
                return y.key === C ? u(m, p, y, S) : null;
            case Nn:
                return C = y._init,
                f(m, p, C(y._payload), S)
            }
            if (co(y) || Zi(y))
                return C !== null ? null : c(m, p, y, S, null);
            Ms(m, y)
        }
        return null
    }
    function h(m, p, y, S, C) {
        if (typeof S == "string" && S !== "" || typeof S == "number")
            return m = m.get(y) || null,
            a(p, m, "" + S, C);
        if (typeof S == "object" && S !== null) {
            switch (S.$$typeof) {
            case xs:
                return m = m.get(S.key === null ? y : S.key) || null,
                l(p, m, S, C);
            case Yr:
                return m = m.get(S.key === null ? y : S.key) || null,
                u(p, m, S, C);
            case Nn:
                var T = S._init;
                return h(m, p, y, T(S._payload), C)
            }
            if (co(S) || Zi(S))
                return m = m.get(y) || null,
                c(p, m, S, C, null);
            Ms(p, S)
        }
        return null
    }
    function v(m, p, y, S) {
        for (var C = null, T = null, b = p, k = p = 0, D = null; b !== null && k < y.length; k++) {
            b.index > k ? (D = b,
            b = null) : D = b.sibling;
            var R = f(m, b, y[k], S);
            if (R === null) {
                b === null && (b = D);
                break
            }
            e && b && R.alternate === null && t(m, b),
            p = o(R, p, k),
            T === null ? C = R : T.sibling = R,
            T = R,
            b = D
        }
        if (k === y.length)
            return n(m, b),
            ue && pr(m, k),
            C;
        if (b === null) {
            for (; k < y.length; k++)
                b = d(m, y[k], S),
                b !== null && (p = o(b, p, k),
                T === null ? C = b : T.sibling = b,
                T = b);
            return ue && pr(m, k),
            C
        }
        for (b = r(m, b); k < y.length; k++)
            D = h(b, m, k, y[k], S),
            D !== null && (e && D.alternate !== null && b.delete(D.key === null ? k : D.key),
            p = o(D, p, k),
            T === null ? C = D : T.sibling = D,
            T = D);
        return e && b.forEach(function(V) {
            return t(m, V)
        }),
        ue && pr(m, k),
        C
    }
    function g(m, p, y, S) {
        var C = Zi(y);
        if (typeof C != "function")
            throw Error(N(150));
        if (y = C.call(y),
        y == null)
            throw Error(N(151));
        for (var T = C = null, b = p, k = p = 0, D = null, R = y.next(); b !== null && !R.done; k++,
        R = y.next()) {
            b.index > k ? (D = b,
            b = null) : D = b.sibling;
            var V = f(m, b, R.value, S);
            if (V === null) {
                b === null && (b = D);
                break
            }
            e && b && V.alternate === null && t(m, b),
            p = o(V, p, k),
            T === null ? C = V : T.sibling = V,
            T = V,
            b = D
        }
        if (R.done)
            return n(m, b),
            ue && pr(m, k),
            C;
        if (b === null) {
            for (; !R.done; k++,
            R = y.next())
                R = d(m, R.value, S),
                R !== null && (p = o(R, p, k),
                T === null ? C = R : T.sibling = R,
                T = R);
            return ue && pr(m, k),
            C
        }
        for (b = r(m, b); !R.done; k++,
        R = y.next())
            R = h(b, m, k, R.value, S),
            R !== null && (e && R.alternate !== null && b.delete(R.key === null ? k : R.key),
            p = o(R, p, k),
            T === null ? C = R : T.sibling = R,
            T = R);
        return e && b.forEach(function(j) {
            return t(m, j)
        }),
        ue && pr(m, k),
        C
    }
    function x(m, p, y, S) {
        if (typeof y == "object" && y !== null && y.type === Xr && y.key === null && (y = y.props.children),
        typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case xs:
                e: {
                    for (var C = y.key, T = p; T !== null; ) {
                        if (T.key === C) {
                            if (C = y.type,
                            C === Xr) {
                                if (T.tag === 7) {
                                    n(m, T.sibling),
                                    p = i(T, y.props.children),
                                    p.return = m,
                                    m = p;
                                    break e
                                }
                            } else if (T.elementType === C || typeof C == "object" && C !== null && C.$$typeof === Nn && _h(C) === T.type) {
                                n(m, T.sibling),
                                p = i(T, y.props),
                                p.ref = ro(m, T, y),
                                p.return = m,
                                m = p;
                                break e
                            }
                            n(m, T);
                            break
                        } else
                            t(m, T);
                        T = T.sibling
                    }
                    y.type === Xr ? (p = Ar(y.props.children, m.mode, S, y.key),
                    p.return = m,
                    m = p) : (S = ta(y.type, y.key, y.props, null, m.mode, S),
                    S.ref = ro(m, p, y),
                    S.return = m,
                    m = S)
                }
                return s(m);
            case Yr:
                e: {
                    for (T = y.key; p !== null; ) {
                        if (p.key === T)
                            if (p.tag === 4 && p.stateNode.containerInfo === y.containerInfo && p.stateNode.implementation === y.implementation) {
                                n(m, p.sibling),
                                p = i(p, y.children || []),
                                p.return = m,
                                m = p;
                                break e
                            } else {
                                n(m, p);
                                break
                            }
                        else
                            t(m, p);
                        p = p.sibling
                    }
                    p = ou(y, m.mode, S),
                    p.return = m,
                    m = p
                }
                return s(m);
            case Nn:
                return T = y._init,
                x(m, p, T(y._payload), S)
            }
            if (co(y))
                return v(m, p, y, S);
            if (Zi(y))
                return g(m, p, y, S);
            Ms(m, y)
        }
        return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y,
        p !== null && p.tag === 6 ? (n(m, p.sibling),
        p = i(p, y),
        p.return = m,
        m = p) : (n(m, p),
        p = iu(y, m.mode, S),
        p.return = m,
        m = p),
        s(m)) : n(m, p)
    }
    return x
}
var Di = Oy(!0)
  , jy = Oy(!1)
  , Ta = ar(null)
  , ba = null
  , ii = null
  , Nd = null;
function Dd() {
    Nd = ii = ba = null
}
function Ld(e) {
    var t = Ta.current;
    ae(Ta),
    e._currentValue = t
}
function ic(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function gi(e, t) {
    ba = e,
    Nd = ii = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (qe = !0),
    e.firstContext = null)
}
function wt(e) {
    var t = e._currentValue;
    if (Nd !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        ii === null) {
            if (ba === null)
                throw Error(N(308));
            ii = e,
            ba.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            ii = ii.next = e;
    return t
}
var vr = null;
function Od(e) {
    vr === null ? vr = [e] : vr.push(e)
}
function Iy(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n,
    Od(t)) : (n.next = i.next,
    i.next = n),
    t.interleaved = n,
    pn(e, r)
}
function pn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var Dn = !1;
function jd(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Vy(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function dn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function Qn(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    Z & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next,
        i.next = t),
        r.pending = t,
        pn(e, n)
    }
    return i = r.interleaved,
    i === null ? (t.next = t,
    Od(r)) : (t.next = i.next,
    i.next = t),
    r.interleaved = t,
    pn(e, n)
}
function Ys(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        wd(e, n)
    }
}
function zh(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var i = null
          , o = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var s = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                o === null ? i = o = s : o = o.next = s,
                n = n.next
            } while (n !== null);
            o === null ? i = o = t : o = o.next = t
        } else
            i = o = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: i,
            lastBaseUpdate: o,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function Pa(e, t, n, r) {
    var i = e.updateQueue;
    Dn = !1;
    var o = i.firstBaseUpdate
      , s = i.lastBaseUpdate
      , a = i.shared.pending;
    if (a !== null) {
        i.shared.pending = null;
        var l = a
          , u = l.next;
        l.next = null,
        s === null ? o = u : s.next = u,
        s = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        a = c.lastBaseUpdate,
        a !== s && (a === null ? c.firstBaseUpdate = u : a.next = u,
        c.lastBaseUpdate = l))
    }
    if (o !== null) {
        var d = i.baseState;
        s = 0,
        c = u = l = null,
        a = o;
        do {
            var f = a.lane
              , h = a.eventTime;
            if ((r & f) === f) {
                c !== null && (c = c.next = {
                    eventTime: h,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var v = e
                      , g = a;
                    switch (f = t,
                    h = n,
                    g.tag) {
                    case 1:
                        if (v = g.payload,
                        typeof v == "function") {
                            d = v.call(h, d, f);
                            break e
                        }
                        d = v;
                        break e;
                    case 3:
                        v.flags = v.flags & -65537 | 128;
                    case 0:
                        if (v = g.payload,
                        f = typeof v == "function" ? v.call(h, d, f) : v,
                        f == null)
                            break e;
                        d = pe({}, d, f);
                        break e;
                    case 2:
                        Dn = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                f = i.effects,
                f === null ? i.effects = [a] : f.push(a))
            } else
                h = {
                    eventTime: h,
                    lane: f,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                c === null ? (u = c = h,
                l = d) : c = c.next = h,
                s |= f;
            if (a = a.next,
            a === null) {
                if (a = i.shared.pending,
                a === null)
                    break;
                f = a,
                a = f.next,
                f.next = null,
                i.lastBaseUpdate = f,
                i.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = d),
        i.baseState = l,
        i.firstBaseUpdate = u,
        i.lastBaseUpdate = c,
        t = i.shared.interleaved,
        t !== null) {
            i = t;
            do
                s |= i.lane,
                i = i.next;
            while (i !== t)
        } else
            o === null && (i.shared.lanes = 0);
        jr |= s,
        e.lanes = s,
        e.memoizedState = d
    }
}
function Bh(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , i = r.callback;
            if (i !== null) {
                if (r.callback = null,
                r = n,
                typeof i != "function")
                    throw Error(N(191, i));
                i.call(r)
            }
        }
}
var ss = {}
  , qt = ar(ss)
  , zo = ar(ss)
  , Bo = ar(ss);
function xr(e) {
    if (e === ss)
        throw Error(N(174));
    return e
}
function Id(e, t) {
    switch (re(Bo, t),
    re(zo, e),
    re(qt, ss),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Fu(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Fu(t, e)
    }
    ae(qt),
    re(qt, t)
}
function Li() {
    ae(qt),
    ae(zo),
    ae(Bo)
}
function Fy(e) {
    xr(Bo.current);
    var t = xr(qt.current)
      , n = Fu(t, e.type);
    t !== n && (re(zo, e),
    re(qt, n))
}
function Vd(e) {
    zo.current === e && (ae(qt),
    ae(zo))
}
var de = ar(0);
function ka(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Zl = [];
function Fd() {
    for (var e = 0; e < Zl.length; e++)
        Zl[e]._workInProgressVersionPrimary = null;
    Zl.length = 0
}
var Xs = vn.ReactCurrentDispatcher
  , Jl = vn.ReactCurrentBatchConfig
  , Or = 0
  , he = null
  , Ee = null
  , be = null
  , Ra = !1
  , wo = !1
  , $o = 0
  , tE = 0;
function Oe() {
    throw Error(N(321))
}
function _d(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Ft(e[n], t[n]))
            return !1;
    return !0
}
function zd(e, t, n, r, i, o) {
    if (Or = o,
    he = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Xs.current = e === null || e.memoizedState === null ? oE : sE,
    e = n(r, i),
    wo) {
        o = 0;
        do {
            if (wo = !1,
            $o = 0,
            25 <= o)
                throw Error(N(301));
            o += 1,
            be = Ee = null,
            t.updateQueue = null,
            Xs.current = aE,
            e = n(r, i)
        } while (wo)
    }
    if (Xs.current = Aa,
    t = Ee !== null && Ee.next !== null,
    Or = 0,
    be = Ee = he = null,
    Ra = !1,
    t)
        throw Error(N(300));
    return e
}
function Bd() {
    var e = $o !== 0;
    return $o = 0,
    e
}
function Ut() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return be === null ? he.memoizedState = be = e : be = be.next = e,
    be
}
function St() {
    if (Ee === null) {
        var e = he.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = Ee.next;
    var t = be === null ? he.memoizedState : be.next;
    if (t !== null)
        be = t,
        Ee = e;
    else {
        if (e === null)
            throw Error(N(310));
        Ee = e,
        e = {
            memoizedState: Ee.memoizedState,
            baseState: Ee.baseState,
            baseQueue: Ee.baseQueue,
            queue: Ee.queue,
            next: null
        },
        be === null ? he.memoizedState = be = e : be = be.next = e
    }
    return be
}
function Uo(e, t) {
    return typeof t == "function" ? t(e) : t
}
function eu(e) {
    var t = St()
      , n = t.queue;
    if (n === null)
        throw Error(N(311));
    n.lastRenderedReducer = e;
    var r = Ee
      , i = r.baseQueue
      , o = n.pending;
    if (o !== null) {
        if (i !== null) {
            var s = i.next;
            i.next = o.next,
            o.next = s
        }
        r.baseQueue = i = o,
        n.pending = null
    }
    if (i !== null) {
        o = i.next,
        r = r.baseState;
        var a = s = null
          , l = null
          , u = o;
        do {
            var c = u.lane;
            if ((Or & c) === c)
                l !== null && (l = l.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d,
                s = r) : l = l.next = d,
                he.lanes |= c,
                jr |= c
            }
            u = u.next
        } while (u !== null && u !== o);
        l === null ? s = r : l.next = a,
        Ft(r, t.memoizedState) || (qe = !0),
        t.memoizedState = r,
        t.baseState = s,
        t.baseQueue = l,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        i = e;
        do
            o = i.lane,
            he.lanes |= o,
            jr |= o,
            i = i.next;
        while (i !== e)
    } else
        i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function tu(e) {
    var t = St()
      , n = t.queue;
    if (n === null)
        throw Error(N(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , i = n.pending
      , o = t.memoizedState;
    if (i !== null) {
        n.pending = null;
        var s = i = i.next;
        do
            o = e(o, s.action),
            s = s.next;
        while (s !== i);
        Ft(o, t.memoizedState) || (qe = !0),
        t.memoizedState = o,
        t.baseQueue === null && (t.baseState = o),
        n.lastRenderedState = o
    }
    return [o, r]
}
function _y() {}
function zy(e, t) {
    var n = he
      , r = St()
      , i = t()
      , o = !Ft(r.memoizedState, i);
    if (o && (r.memoizedState = i,
    qe = !0),
    r = r.queue,
    $d(Uy.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || o || be !== null && be.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        Wo(9, $y.bind(null, n, r, i, t), void 0, null),
        Pe === null)
            throw Error(N(349));
        Or & 30 || By(n, t, i)
    }
    return i
}
function By(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = he.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    he.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function $y(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    Wy(t) && Hy(e)
}
function Uy(e, t, n) {
    return n(function() {
        Wy(t) && Hy(e)
    })
}
function Wy(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Ft(e, n)
    } catch {
        return !0
    }
}
function Hy(e) {
    var t = pn(e, 1);
    t !== null && It(t, e, 1, -1)
}
function $h(e) {
    var t = Ut();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Uo,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = iE.bind(null, he, e),
    [t.memoizedState, e]
}
function Wo(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = he.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    he.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function Ky() {
    return St().memoizedState
}
function qs(e, t, n, r) {
    var i = Ut();
    he.flags |= e,
    i.memoizedState = Wo(1 | t, n, void 0, r === void 0 ? null : r)
}
function rl(e, t, n, r) {
    var i = St();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Ee !== null) {
        var s = Ee.memoizedState;
        if (o = s.destroy,
        r !== null && _d(r, s.deps)) {
            i.memoizedState = Wo(t, n, o, r);
            return
        }
    }
    he.flags |= e,
    i.memoizedState = Wo(1 | t, n, o, r)
}
function Uh(e, t) {
    return qs(8390656, 8, e, t)
}
function $d(e, t) {
    return rl(2048, 8, e, t)
}
function Gy(e, t) {
    return rl(4, 2, e, t)
}
function Qy(e, t) {
    return rl(4, 4, e, t)
}
function Yy(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function Xy(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    rl(4, 4, Yy.bind(null, t, e), n)
}
function Ud() {}
function qy(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _d(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function Zy(e, t) {
    var n = St();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && _d(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function Jy(e, t, n) {
    return Or & 21 ? (Ft(n, t) || (n = iy(),
    he.lanes |= n,
    jr |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    qe = !0),
    e.memoizedState = n)
}
function nE(e, t) {
    var n = te;
    te = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = Jl.transition;
    Jl.transition = {};
    try {
        e(!1),
        t()
    } finally {
        te = n,
        Jl.transition = r
    }
}
function ev() {
    return St().memoizedState
}
function rE(e, t, n) {
    var r = Xn(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    tv(e))
        nv(t, n);
    else if (n = Iy(e, t, n, r),
    n !== null) {
        var i = We();
        It(n, e, r, i),
        rv(n, t, r)
    }
}
function iE(e, t, n) {
    var r = Xn(e)
      , i = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (tv(e))
        nv(t, i);
    else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer,
        o !== null))
            try {
                var s = t.lastRenderedState
                  , a = o(s, n);
                if (i.hasEagerState = !0,
                i.eagerState = a,
                Ft(a, s)) {
                    var l = t.interleaved;
                    l === null ? (i.next = i,
                    Od(t)) : (i.next = l.next,
                    l.next = i),
                    t.interleaved = i;
                    return
                }
            } catch {} finally {}
        n = Iy(e, t, i, r),
        n !== null && (i = We(),
        It(n, e, r, i),
        rv(n, t, r))
    }
}
function tv(e) {
    var t = e.alternate;
    return e === he || t !== null && t === he
}
function nv(e, t) {
    wo = Ra = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function rv(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        wd(e, n)
    }
}
var Aa = {
    readContext: wt,
    useCallback: Oe,
    useContext: Oe,
    useEffect: Oe,
    useImperativeHandle: Oe,
    useInsertionEffect: Oe,
    useLayoutEffect: Oe,
    useMemo: Oe,
    useReducer: Oe,
    useRef: Oe,
    useState: Oe,
    useDebugValue: Oe,
    useDeferredValue: Oe,
    useTransition: Oe,
    useMutableSource: Oe,
    useSyncExternalStore: Oe,
    useId: Oe,
    unstable_isNewReconciler: !1
}
  , oE = {
    readContext: wt,
    useCallback: function(e, t) {
        return Ut().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: wt,
    useEffect: Uh,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        qs(4194308, 4, Yy.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return qs(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return qs(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Ut();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Ut();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = rE.bind(null, he, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Ut();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: $h,
    useDebugValue: Ud,
    useDeferredValue: function(e) {
        return Ut().memoizedState = e
    },
    useTransition: function() {
        var e = $h(!1)
          , t = e[0];
        return e = nE.bind(null, e[1]),
        Ut().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = he
          , i = Ut();
        if (ue) {
            if (n === void 0)
                throw Error(N(407));
            n = n()
        } else {
            if (n = t(),
            Pe === null)
                throw Error(N(349));
            Or & 30 || By(r, t, n)
        }
        i.memoizedState = n;
        var o = {
            value: n,
            getSnapshot: t
        };
        return i.queue = o,
        Uh(Uy.bind(null, r, o, e), [e]),
        r.flags |= 2048,
        Wo(9, $y.bind(null, r, o, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Ut()
          , t = Pe.identifierPrefix;
        if (ue) {
            var n = cn
              , r = un;
            n = (r & ~(1 << 32 - jt(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = $o++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = tE++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , sE = {
    readContext: wt,
    useCallback: qy,
    useContext: wt,
    useEffect: $d,
    useImperativeHandle: Xy,
    useInsertionEffect: Gy,
    useLayoutEffect: Qy,
    useMemo: Zy,
    useReducer: eu,
    useRef: Ky,
    useState: function() {
        return eu(Uo)
    },
    useDebugValue: Ud,
    useDeferredValue: function(e) {
        var t = St();
        return Jy(t, Ee.memoizedState, e)
    },
    useTransition: function() {
        var e = eu(Uo)[0]
          , t = St().memoizedState;
        return [e, t]
    },
    useMutableSource: _y,
    useSyncExternalStore: zy,
    useId: ev,
    unstable_isNewReconciler: !1
}
  , aE = {
    readContext: wt,
    useCallback: qy,
    useContext: wt,
    useEffect: $d,
    useImperativeHandle: Xy,
    useInsertionEffect: Gy,
    useLayoutEffect: Qy,
    useMemo: Zy,
    useReducer: tu,
    useRef: Ky,
    useState: function() {
        return tu(Uo)
    },
    useDebugValue: Ud,
    useDeferredValue: function(e) {
        var t = St();
        return Ee === null ? t.memoizedState = e : Jy(t, Ee.memoizedState, e)
    },
    useTransition: function() {
        var e = tu(Uo)[0]
          , t = St().memoizedState;
        return [e, t]
    },
    useMutableSource: _y,
    useSyncExternalStore: zy,
    useId: ev,
    unstable_isNewReconciler: !1
};
function At(e, t) {
    if (e && e.defaultProps) {
        t = pe({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function oc(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : pe({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var il = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? _r(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = We()
          , i = Xn(e)
          , o = dn(r, i);
        o.payload = t,
        n != null && (o.callback = n),
        t = Qn(e, o, i),
        t !== null && (It(t, e, i, r),
        Ys(t, e, i))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = We()
          , i = Xn(e)
          , o = dn(r, i);
        o.tag = 1,
        o.payload = t,
        n != null && (o.callback = n),
        t = Qn(e, o, i),
        t !== null && (It(t, e, i, r),
        Ys(t, e, i))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = We()
          , r = Xn(e)
          , i = dn(n, r);
        i.tag = 2,
        t != null && (i.callback = t),
        t = Qn(e, i, r),
        t !== null && (It(t, e, r, n),
        Ys(t, e, r))
    }
};
function Wh(e, t, n, r, i, o, s) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, s) : t.prototype && t.prototype.isPureReactComponent ? !Io(n, r) || !Io(i, o) : !0
}
function iv(e, t, n) {
    var r = !1
      , i = Jn
      , o = t.contextType;
    return typeof o == "object" && o !== null ? o = wt(o) : (i = Je(t) ? Dr : Fe.current,
    r = t.contextTypes,
    o = (r = r != null) ? Mi(e, i) : Jn),
    t = new t(n,o),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = il,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = i,
    e.__reactInternalMemoizedMaskedChildContext = o),
    t
}
function Hh(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && il.enqueueReplaceState(t, t.state, null)
}
function sc(e, t, n, r) {
    var i = e.stateNode;
    i.props = n,
    i.state = e.memoizedState,
    i.refs = {},
    jd(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? i.context = wt(o) : (o = Je(t) ? Dr : Fe.current,
    i.context = Mi(e, o)),
    i.state = e.memoizedState,
    o = t.getDerivedStateFromProps,
    typeof o == "function" && (oc(e, t, o, n),
    i.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state,
    typeof i.componentWillMount == "function" && i.componentWillMount(),
    typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(),
    t !== i.state && il.enqueueReplaceState(i, i.state, null),
    Pa(e, n, i, r),
    i.state = e.memoizedState),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308)
}
function Oi(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += j1(r),
            r = r.return;
        while (r);
        var i = n
    } catch (o) {
        i = `
Error generating stack: ` + o.message + `
` + o.stack
    }
    return {
        value: e,
        source: t,
        stack: i,
        digest: null
    }
}
function nu(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function ac(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var lE = typeof WeakMap == "function" ? WeakMap : Map;
function ov(e, t, n) {
    n = dn(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Na || (Na = !0,
        yc = r),
        ac(e, t)
    }
    ,
    n
}
function sv(e, t, n) {
    n = dn(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var i = t.value;
        n.payload = function() {
            return r(i)
        }
        ,
        n.callback = function() {
            ac(e, t)
        }
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
        ac(e, t),
        typeof r != "function" && (Yn === null ? Yn = new Set([this]) : Yn.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : ""
        })
    }
    ),
    n
}
function Kh(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new lE;
        var i = new Set;
        r.set(t, i)
    } else
        i = r.get(t),
        i === void 0 && (i = new Set,
        r.set(t, i));
    i.has(n) || (i.add(n),
    e = EE.bind(null, e, t, n),
    t.then(e, e))
}
function Gh(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function Qh(e, t, n, r, i) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = i,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = dn(-1, 1),
    t.tag = 2,
    Qn(n, t, 1))),
    n.lanes |= 1),
    e)
}
var uE = vn.ReactCurrentOwner
  , qe = !1;
function ze(e, t, n, r) {
    t.child = e === null ? jy(t, null, n, r) : Di(t, e.child, n, r)
}
function Yh(e, t, n, r, i) {
    n = n.render;
    var o = t.ref;
    return gi(t, i),
    r = zd(e, t, n, r, o, i),
    n = Bd(),
    e !== null && !qe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    mn(e, t, i)) : (ue && n && Rd(t),
    t.flags |= 1,
    ze(e, t, r, i),
    t.child)
}
function Xh(e, t, n, r, i) {
    if (e === null) {
        var o = n.type;
        return typeof o == "function" && !qd(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = o,
        av(e, t, o, r, i)) : (e = ta(n.type, null, r, t, t.mode, i),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (o = e.child,
    !(e.lanes & i)) {
        var s = o.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : Io,
        n(s, r) && e.ref === t.ref)
            return mn(e, t, i)
    }
    return t.flags |= 1,
    e = qn(o, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function av(e, t, n, r, i) {
    if (e !== null) {
        var o = e.memoizedProps;
        if (Io(o, r) && e.ref === t.ref)
            if (qe = !1,
            t.pendingProps = r = o,
            (e.lanes & i) !== 0)
                e.flags & 131072 && (qe = !0);
            else
                return t.lanes = e.lanes,
                mn(e, t, i)
    }
    return lc(e, t, n, r, i)
}
function lv(e, t, n) {
    var r = t.pendingProps
      , i = r.children
      , o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            re(si, it),
            it |= n;
        else {
            if (!(n & 1073741824))
                return e = o !== null ? o.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                re(si, it),
                it |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = o !== null ? o.baseLanes : n,
            re(si, it),
            it |= r
        }
    else
        o !== null ? (r = o.baseLanes | n,
        t.memoizedState = null) : r = n,
        re(si, it),
        it |= r;
    return ze(e, t, i, n),
    t.child
}
function uv(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function lc(e, t, n, r, i) {
    var o = Je(n) ? Dr : Fe.current;
    return o = Mi(t, o),
    gi(t, i),
    n = zd(e, t, n, r, o, i),
    r = Bd(),
    e !== null && !qe ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    mn(e, t, i)) : (ue && r && Rd(t),
    t.flags |= 1,
    ze(e, t, n, i),
    t.child)
}
function qh(e, t, n, r, i) {
    if (Je(n)) {
        var o = !0;
        Sa(t)
    } else
        o = !1;
    if (gi(t, i),
    t.stateNode === null)
        Zs(e, t),
        iv(t, n, r),
        sc(t, n, r, i),
        r = !0;
    else if (e === null) {
        var s = t.stateNode
          , a = t.memoizedProps;
        s.props = a;
        var l = s.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = wt(u) : (u = Je(n) ? Dr : Fe.current,
        u = Mi(t, u));
        var c = n.getDerivedStateFromProps
          , d = typeof c == "function" || typeof s.getSnapshotBeforeUpdate == "function";
        d || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== r || l !== u) && Hh(t, s, r, u),
        Dn = !1;
        var f = t.memoizedState;
        s.state = f,
        Pa(t, r, s, i),
        l = t.memoizedState,
        a !== r || f !== l || Ze.current || Dn ? (typeof c == "function" && (oc(t, n, c, r),
        l = t.memoizedState),
        (a = Dn || Wh(t, n, a, r, f, l, u)) ? (d || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
        typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
        typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = l),
        s.props = r,
        s.state = l,
        s.context = u,
        r = a) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        s = t.stateNode,
        Vy(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : At(t.type, a),
        s.props = u,
        d = t.pendingProps,
        f = s.context,
        l = n.contextType,
        typeof l == "object" && l !== null ? l = wt(l) : (l = Je(n) ? Dr : Fe.current,
        l = Mi(t, l));
        var h = n.getDerivedStateFromProps;
        (c = typeof h == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== d || f !== l) && Hh(t, s, r, l),
        Dn = !1,
        f = t.memoizedState,
        s.state = f,
        Pa(t, r, s, i);
        var v = t.memoizedState;
        a !== d || f !== v || Ze.current || Dn ? (typeof h == "function" && (oc(t, n, h, r),
        v = t.memoizedState),
        (u = Dn || Wh(t, n, u, r, f, v, l) || !1) ? (c || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, v, l),
        typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, v, l)),
        typeof s.componentDidUpdate == "function" && (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = v),
        s.props = r,
        s.state = v,
        s.context = l,
        r = u) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return uc(e, t, n, r, o, i)
}
function uc(e, t, n, r, i, o) {
    uv(e, t);
    var s = (t.flags & 128) !== 0;
    if (!r && !s)
        return i && Ih(t, n, !1),
        mn(e, t, o);
    r = t.stateNode,
    uE.current = t;
    var a = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && s ? (t.child = Di(t, e.child, null, o),
    t.child = Di(t, null, a, o)) : ze(e, t, a, o),
    t.memoizedState = r.state,
    i && Ih(t, n, !0),
    t.child
}
function cv(e) {
    var t = e.stateNode;
    t.pendingContext ? jh(e, t.pendingContext, t.pendingContext !== t.context) : t.context && jh(e, t.context, !1),
    Id(e, t.containerInfo)
}
function Zh(e, t, n, r, i) {
    return Ni(),
    Md(i),
    t.flags |= 256,
    ze(e, t, n, r),
    t.child
}
var cc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function dc(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function dv(e, t, n) {
    var r = t.pendingProps, i = de.current, o = !1, s = (t.flags & 128) !== 0, a;
    if ((a = s) || (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a ? (o = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1),
    re(de, i & 1),
    e === null)
        return rc(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (s = r.children,
        e = r.fallback,
        o ? (r = t.mode,
        o = t.child,
        s = {
            mode: "hidden",
            children: s
        },
        !(r & 1) && o !== null ? (o.childLanes = 0,
        o.pendingProps = s) : o = al(s, r, 0, null),
        e = Ar(e, r, n, null),
        o.return = t,
        e.return = t,
        o.sibling = e,
        t.child = o,
        t.child.memoizedState = dc(n),
        t.memoizedState = cc,
        e) : Wd(t, s));
    if (i = e.memoizedState,
    i !== null && (a = i.dehydrated,
    a !== null))
        return cE(e, t, s, r, a, i, n);
    if (o) {
        o = r.fallback,
        s = t.mode,
        i = e.child,
        a = i.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(s & 1) && t.child !== i ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = l,
        t.deletions = null) : (r = qn(i, l),
        r.subtreeFlags = i.subtreeFlags & 14680064),
        a !== null ? o = qn(a, o) : (o = Ar(o, s, n, null),
        o.flags |= 2),
        o.return = t,
        r.return = t,
        r.sibling = o,
        t.child = r,
        r = o,
        o = t.child,
        s = e.child.memoizedState,
        s = s === null ? dc(n) : {
            baseLanes: s.baseLanes | n,
            cachePool: null,
            transitions: s.transitions
        },
        o.memoizedState = s,
        o.childLanes = e.childLanes & ~n,
        t.memoizedState = cc,
        r
    }
    return o = e.child,
    e = o.sibling,
    r = qn(o, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function Wd(e, t) {
    return t = al({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function Ns(e, t, n, r) {
    return r !== null && Md(r),
    Di(t, e.child, null, n),
    e = Wd(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function cE(e, t, n, r, i, o, s) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = nu(Error(N(422))),
        Ns(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (o = r.fallback,
        i = t.mode,
        r = al({
            mode: "visible",
            children: r.children
        }, i, 0, null),
        o = Ar(o, i, s, null),
        o.flags |= 2,
        r.return = t,
        o.return = t,
        r.sibling = o,
        t.child = r,
        t.mode & 1 && Di(t, e.child, null, s),
        t.child.memoizedState = dc(s),
        t.memoizedState = cc,
        o);
    if (!(t.mode & 1))
        return Ns(e, t, s, null);
    if (i.data === "$!") {
        if (r = i.nextSibling && i.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        o = Error(N(419)),
        r = nu(o, r, void 0),
        Ns(e, t, s, r)
    }
    if (a = (s & e.childLanes) !== 0,
    qe || a) {
        if (r = Pe,
        r !== null) {
            switch (s & -s) {
            case 4:
                i = 2;
                break;
            case 16:
                i = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                i = 32;
                break;
            case 536870912:
                i = 268435456;
                break;
            default:
                i = 0
            }
            i = i & (r.suspendedLanes | s) ? 0 : i,
            i !== 0 && i !== o.retryLane && (o.retryLane = i,
            pn(e, i),
            It(r, e, i, -1))
        }
        return Xd(),
        r = nu(Error(N(421))),
        Ns(e, t, s, r)
    }
    return i.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = CE.bind(null, e),
    i._reactRetry = t,
    null) : (e = o.treeContext,
    st = Gn(i.nextSibling),
    at = t,
    ue = !0,
    Ot = null,
    e !== null && (pt[mt++] = un,
    pt[mt++] = cn,
    pt[mt++] = Lr,
    un = e.id,
    cn = e.overflow,
    Lr = t),
    t = Wd(t, r.children),
    t.flags |= 4096,
    t)
}
function Jh(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    ic(e.return, t, n)
}
function ru(e, t, n, r, i) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i
    } : (o.isBackwards = t,
    o.rendering = null,
    o.renderingStartTime = 0,
    o.last = r,
    o.tail = n,
    o.tailMode = i)
}
function fv(e, t, n) {
    var r = t.pendingProps
      , i = r.revealOrder
      , o = r.tail;
    if (ze(e, t, r.children, n),
    r = de.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Jh(e, n, t);
                else if (e.tag === 19)
                    Jh(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (re(de, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && ka(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            ru(t, !1, i, n, o);
            break;
        case "backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && ka(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            ru(t, !0, n, null, o);
            break;
        case "together":
            ru(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function Zs(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function mn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    jr |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(N(153));
    if (t.child !== null) {
        for (e = t.child,
        n = qn(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = qn(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function dE(e, t, n) {
    switch (t.tag) {
    case 3:
        cv(t),
        Ni();
        break;
    case 5:
        Fy(t);
        break;
    case 1:
        Je(t.type) && Sa(t);
        break;
    case 4:
        Id(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , i = t.memoizedProps.value;
        re(Ta, r._currentValue),
        r._currentValue = i;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (re(de, de.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? dv(e, t, n) : (re(de, de.current & 1),
            e = mn(e, t, n),
            e !== null ? e.sibling : null);
        re(de, de.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return fv(e, t, n);
            t.flags |= 128
        }
        if (i = t.memoizedState,
        i !== null && (i.rendering = null,
        i.tail = null,
        i.lastEffect = null),
        re(de, de.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        lv(e, t, n)
    }
    return mn(e, t, n)
}
var hv, fc, pv, mv;
hv = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
fc = function() {}
;
pv = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
        e = t.stateNode,
        xr(qt.current);
        var o = null;
        switch (n) {
        case "input":
            i = Ou(e, i),
            r = Ou(e, r),
            o = [];
            break;
        case "select":
            i = pe({}, i, {
                value: void 0
            }),
            r = pe({}, r, {
                value: void 0
            }),
            o = [];
            break;
        case "textarea":
            i = Vu(e, i),
            r = Vu(e, r),
            o = [];
            break;
        default:
            typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = xa)
        }
        _u(n, r);
        var s;
        n = null;
        for (u in i)
            if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
                if (u === "style") {
                    var a = i[u];
                    for (s in a)
                        a.hasOwnProperty(s) && (n || (n = {}),
                        n[s] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Ao.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = i != null ? i[u] : void 0,
            r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (s in a)
                            !a.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n || (n = {}),
                            n[s] = "");
                        for (s in l)
                            l.hasOwnProperty(s) && a[s] !== l[s] && (n || (n = {}),
                            n[s] = l[s])
                    } else
                        n || (o || (o = []),
                        o.push(u, n)),
                        n = l;
                else
                    u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                    a = a ? a.__html : void 0,
                    l != null && a !== l && (o = o || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (o = o || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Ao.hasOwnProperty(u) ? (l != null && u === "onScroll" && se("scroll", e),
                    o || a === l || (o = [])) : (o = o || []).push(u, l))
        }
        n && (o = o || []).push("style", n);
        var u = o;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
mv = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function io(e, t) {
    if (!ue)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function je(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags & 14680064,
            r |= i.flags & 14680064,
            i.return = e,
            i = i.sibling;
    else
        for (i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags,
            r |= i.flags,
            i.return = e,
            i = i.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function fE(e, t, n) {
    var r = t.pendingProps;
    switch (Ad(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return je(t),
        null;
    case 1:
        return Je(t.type) && wa(),
        je(t),
        null;
    case 3:
        return r = t.stateNode,
        Li(),
        ae(Ze),
        ae(Fe),
        Fd(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (As(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        Ot !== null && (wc(Ot),
        Ot = null))),
        fc(e, t),
        je(t),
        null;
    case 5:
        Vd(t);
        var i = xr(Bo.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            pv(e, t, n, r, i),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(N(166));
                return je(t),
                null
            }
            if (e = xr(qt.current),
            As(t)) {
                r = t.stateNode,
                n = t.type;
                var o = t.memoizedProps;
                switch (r[Qt] = t,
                r[_o] = o,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    se("cancel", r),
                    se("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    se("load", r);
                    break;
                case "video":
                case "audio":
                    for (i = 0; i < ho.length; i++)
                        se(ho[i], r);
                    break;
                case "source":
                    se("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    se("error", r),
                    se("load", r);
                    break;
                case "details":
                    se("toggle", r);
                    break;
                case "input":
                    lh(r, o),
                    se("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!o.multiple
                    },
                    se("invalid", r);
                    break;
                case "textarea":
                    ch(r, o),
                    se("invalid", r)
                }
                _u(n, o),
                i = null;
                for (var s in o)
                    if (o.hasOwnProperty(s)) {
                        var a = o[s];
                        s === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && Rs(r.textContent, a, e),
                        i = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && Rs(r.textContent, a, e),
                        i = ["children", "" + a]) : Ao.hasOwnProperty(s) && a != null && s === "onScroll" && se("scroll", r)
                    }
                switch (n) {
                case "input":
                    ws(r),
                    uh(r, o, !0);
                    break;
                case "textarea":
                    ws(r),
                    dh(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof o.onClick == "function" && (r.onclick = xa)
                }
                r = i,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                s = i.nodeType === 9 ? i : i.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = Ug(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, {
                    is: r.is
                }) : (e = s.createElement(n),
                n === "select" && (s = e,
                r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n),
                e[Qt] = t,
                e[_o] = r,
                hv(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (s = zu(n, r),
                    n) {
                    case "dialog":
                        se("cancel", e),
                        se("close", e),
                        i = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        se("load", e),
                        i = r;
                        break;
                    case "video":
                    case "audio":
                        for (i = 0; i < ho.length; i++)
                            se(ho[i], e);
                        i = r;
                        break;
                    case "source":
                        se("error", e),
                        i = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        se("error", e),
                        se("load", e),
                        i = r;
                        break;
                    case "details":
                        se("toggle", e),
                        i = r;
                        break;
                    case "input":
                        lh(e, r),
                        i = Ou(e, r),
                        se("invalid", e);
                        break;
                    case "option":
                        i = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        i = pe({}, r, {
                            value: void 0
                        }),
                        se("invalid", e);
                        break;
                    case "textarea":
                        ch(e, r),
                        i = Vu(e, r),
                        se("invalid", e);
                        break;
                    default:
                        i = r
                    }
                    _u(n, i),
                    a = i;
                    for (o in a)
                        if (a.hasOwnProperty(o)) {
                            var l = a[o];
                            o === "style" ? Kg(e, l) : o === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && Wg(e, l)) : o === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Mo(e, l) : typeof l == "number" && Mo(e, "" + l) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (Ao.hasOwnProperty(o) ? l != null && o === "onScroll" && se("scroll", e) : l != null && pd(e, o, l, s))
                        }
                    switch (n) {
                    case "input":
                        ws(e),
                        uh(e, r, !1);
                        break;
                    case "textarea":
                        ws(e),
                        dh(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + Zn(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        o = r.value,
                        o != null ? fi(e, !!r.multiple, o, !1) : r.defaultValue != null && fi(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof i.onClick == "function" && (e.onclick = xa)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return je(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            mv(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(N(166));
            if (n = xr(Bo.current),
            xr(qt.current),
            As(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[Qt] = t,
                (o = r.nodeValue !== n) && (e = at,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        Rs(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && Rs(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                o && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[Qt] = t,
                t.stateNode = r
        }
        return je(t),
        null;
    case 13:
        if (ae(de),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (ue && st !== null && t.mode & 1 && !(t.flags & 128))
                Ly(),
                Ni(),
                t.flags |= 98560,
                o = !1;
            else if (o = As(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!o)
                        throw Error(N(318));
                    if (o = t.memoizedState,
                    o = o !== null ? o.dehydrated : null,
                    !o)
                        throw Error(N(317));
                    o[Qt] = t
                } else
                    Ni(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                je(t),
                o = !1
            } else
                Ot !== null && (wc(Ot),
                Ot = null),
                o = !0;
            if (!o)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || de.current & 1 ? Te === 0 && (Te = 3) : Xd())),
        t.updateQueue !== null && (t.flags |= 4),
        je(t),
        null);
    case 4:
        return Li(),
        fc(e, t),
        e === null && Vo(t.stateNode.containerInfo),
        je(t),
        null;
    case 10:
        return Ld(t.type._context),
        je(t),
        null;
    case 17:
        return Je(t.type) && wa(),
        je(t),
        null;
    case 19:
        if (ae(de),
        o = t.memoizedState,
        o === null)
            return je(t),
            null;
        if (r = (t.flags & 128) !== 0,
        s = o.rendering,
        s === null)
            if (r)
                io(o, !1);
            else {
                if (Te !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (s = ka(e),
                        s !== null) {
                            for (t.flags |= 128,
                            io(o, !1),
                            r = s.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                o = n,
                                e = r,
                                o.flags &= 14680066,
                                s = o.alternate,
                                s === null ? (o.childLanes = 0,
                                o.lanes = e,
                                o.child = null,
                                o.subtreeFlags = 0,
                                o.memoizedProps = null,
                                o.memoizedState = null,
                                o.updateQueue = null,
                                o.dependencies = null,
                                o.stateNode = null) : (o.childLanes = s.childLanes,
                                o.lanes = s.lanes,
                                o.child = s.child,
                                o.subtreeFlags = 0,
                                o.deletions = null,
                                o.memoizedProps = s.memoizedProps,
                                o.memoizedState = s.memoizedState,
                                o.updateQueue = s.updateQueue,
                                o.type = s.type,
                                e = s.dependencies,
                                o.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return re(de, de.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                o.tail !== null && ye() > ji && (t.flags |= 128,
                r = !0,
                io(o, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = ka(s),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    io(o, !0),
                    o.tail === null && o.tailMode === "hidden" && !s.alternate && !ue)
                        return je(t),
                        null
                } else
                    2 * ye() - o.renderingStartTime > ji && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    io(o, !1),
                    t.lanes = 4194304);
            o.isBackwards ? (s.sibling = t.child,
            t.child = s) : (n = o.last,
            n !== null ? n.sibling = s : t.child = s,
            o.last = s)
        }
        return o.tail !== null ? (t = o.tail,
        o.rendering = t,
        o.tail = t.sibling,
        o.renderingStartTime = ye(),
        t.sibling = null,
        n = de.current,
        re(de, r ? n & 1 | 2 : n & 1),
        t) : (je(t),
        null);
    case 22:
    case 23:
        return Yd(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? it & 1073741824 && (je(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : je(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(N(156, t.tag))
}
function hE(e, t) {
    switch (Ad(t),
    t.tag) {
    case 1:
        return Je(t.type) && wa(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return Li(),
        ae(Ze),
        ae(Fe),
        Fd(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return Vd(t),
        null;
    case 13:
        if (ae(de),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(N(340));
            Ni()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return ae(de),
        null;
    case 4:
        return Li(),
        null;
    case 10:
        return Ld(t.type._context),
        null;
    case 22:
    case 23:
        return Yd(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Ds = !1
  , Ve = !1
  , pE = typeof WeakSet == "function" ? WeakSet : Set
  , F = null;
function oi(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                ge(e, t, r)
            }
        else
            n.current = null
}
function hc(e, t, n) {
    try {
        n()
    } catch (r) {
        ge(e, t, r)
    }
}
var ep = !1;
function mE(e, t) {
    if (Xu = ga,
    e = wy(),
    kd(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var i = r.anchorOffset
                      , o = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        o.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var s = 0
                      , a = -1
                      , l = -1
                      , u = 0
                      , c = 0
                      , d = e
                      , f = null;
                    t: for (; ; ) {
                        for (var h; d !== n || i !== 0 && d.nodeType !== 3 || (a = s + i),
                        d !== o || r !== 0 && d.nodeType !== 3 || (l = s + r),
                        d.nodeType === 3 && (s += d.nodeValue.length),
                        (h = d.firstChild) !== null; )
                            f = d,
                            d = h;
                        for (; ; ) {
                            if (d === e)
                                break t;
                            if (f === n && ++u === i && (a = s),
                            f === o && ++c === r && (l = s),
                            (h = d.nextSibling) !== null)
                                break;
                            d = f,
                            f = d.parentNode
                        }
                        d = h
                    }
                    n = a === -1 || l === -1 ? null : {
                        start: a,
                        end: l
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (qu = {
        focusedElem: e,
        selectionRange: n
    },
    ga = !1,
    F = t; F !== null; )
        if (t = F,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            F = e;
        else
            for (; F !== null; ) {
                t = F;
                try {
                    var v = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (v !== null) {
                                var g = v.memoizedProps
                                  , x = v.memoizedState
                                  , m = t.stateNode
                                  , p = m.getSnapshotBeforeUpdate(t.elementType === t.type ? g : At(t.type, g), x);
                                m.__reactInternalSnapshotBeforeUpdate = p
                            }
                            break;
                        case 3:
                            var y = t.stateNode.containerInfo;
                            y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(N(163))
                        }
                } catch (S) {
                    ge(t, t.return, S)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    F = e;
                    break
                }
                F = t.return
            }
    return v = ep,
    ep = !1,
    v
}
function So(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var i = r = r.next;
        do {
            if ((i.tag & e) === e) {
                var o = i.destroy;
                i.destroy = void 0,
                o !== void 0 && hc(t, n, o)
            }
            i = i.next
        } while (i !== r)
    }
}
function ol(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function pc(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function gv(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    gv(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[Qt],
    delete t[_o],
    delete t[ec],
    delete t[qS],
    delete t[ZS])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function yv(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function tp(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || yv(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function mc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = xa));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (mc(e, t, n),
        e = e.sibling; e !== null; )
            mc(e, t, n),
            e = e.sibling
}
function gc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (gc(e, t, n),
        e = e.sibling; e !== null; )
            gc(e, t, n),
            e = e.sibling
}
var ke = null
  , Lt = !1;
function bn(e, t, n) {
    for (n = n.child; n !== null; )
        vv(e, t, n),
        n = n.sibling
}
function vv(e, t, n) {
    if (Xt && typeof Xt.onCommitFiberUnmount == "function")
        try {
            Xt.onCommitFiberUnmount(qa, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Ve || oi(n, t);
    case 6:
        var r = ke
          , i = Lt;
        ke = null,
        bn(e, t, n),
        ke = r,
        Lt = i,
        ke !== null && (Lt ? (e = ke,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ke.removeChild(n.stateNode));
        break;
    case 18:
        ke !== null && (Lt ? (e = ke,
        n = n.stateNode,
        e.nodeType === 8 ? Xl(e.parentNode, n) : e.nodeType === 1 && Xl(e, n),
        Oo(e)) : Xl(ke, n.stateNode));
        break;
    case 4:
        r = ke,
        i = Lt,
        ke = n.stateNode.containerInfo,
        Lt = !0,
        bn(e, t, n),
        ke = r,
        Lt = i;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Ve && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            i = r = r.next;
            do {
                var o = i
                  , s = o.destroy;
                o = o.tag,
                s !== void 0 && (o & 2 || o & 4) && hc(n, t, s),
                i = i.next
            } while (i !== r)
        }
        bn(e, t, n);
        break;
    case 1:
        if (!Ve && (oi(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                ge(n, t, a)
            }
        bn(e, t, n);
        break;
    case 21:
        bn(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Ve = (r = Ve) || n.memoizedState !== null,
        bn(e, t, n),
        Ve = r) : bn(e, t, n);
        break;
    default:
        bn(e, t, n)
    }
}
function np(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new pE),
        t.forEach(function(r) {
            var i = TE.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(i, i))
        })
    }
}
function bt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var i = n[r];
            try {
                var o = e
                  , s = t
                  , a = s;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        ke = a.stateNode,
                        Lt = !1;
                        break e;
                    case 3:
                        ke = a.stateNode.containerInfo,
                        Lt = !0;
                        break e;
                    case 4:
                        ke = a.stateNode.containerInfo,
                        Lt = !0;
                        break e
                    }
                    a = a.return
                }
                if (ke === null)
                    throw Error(N(160));
                vv(o, s, i),
                ke = null,
                Lt = !1;
                var l = i.alternate;
                l !== null && (l.return = null),
                i.return = null
            } catch (u) {
                ge(i, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            xv(t, e),
            t = t.sibling
}
function xv(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (bt(t, e),
        $t(e),
        r & 4) {
            try {
                So(3, e, e.return),
                ol(3, e)
            } catch (g) {
                ge(e, e.return, g)
            }
            try {
                So(5, e, e.return)
            } catch (g) {
                ge(e, e.return, g)
            }
        }
        break;
    case 1:
        bt(t, e),
        $t(e),
        r & 512 && n !== null && oi(n, n.return);
        break;
    case 5:
        if (bt(t, e),
        $t(e),
        r & 512 && n !== null && oi(n, n.return),
        e.flags & 32) {
            var i = e.stateNode;
            try {
                Mo(i, "")
            } catch (g) {
                ge(e, e.return, g)
            }
        }
        if (r & 4 && (i = e.stateNode,
        i != null)) {
            var o = e.memoizedProps
              , s = n !== null ? n.memoizedProps : o
              , a = e.type
              , l = e.updateQueue;
            if (e.updateQueue = null,
            l !== null)
                try {
                    a === "input" && o.type === "radio" && o.name != null && Bg(i, o),
                    zu(a, s);
                    var u = zu(a, o);
                    for (s = 0; s < l.length; s += 2) {
                        var c = l[s]
                          , d = l[s + 1];
                        c === "style" ? Kg(i, d) : c === "dangerouslySetInnerHTML" ? Wg(i, d) : c === "children" ? Mo(i, d) : pd(i, c, d, u)
                    }
                    switch (a) {
                    case "input":
                        ju(i, o);
                        break;
                    case "textarea":
                        $g(i, o);
                        break;
                    case "select":
                        var f = i._wrapperState.wasMultiple;
                        i._wrapperState.wasMultiple = !!o.multiple;
                        var h = o.value;
                        h != null ? fi(i, !!o.multiple, h, !1) : f !== !!o.multiple && (o.defaultValue != null ? fi(i, !!o.multiple, o.defaultValue, !0) : fi(i, !!o.multiple, o.multiple ? [] : "", !1))
                    }
                    i[_o] = o
                } catch (g) {
                    ge(e, e.return, g)
                }
        }
        break;
    case 6:
        if (bt(t, e),
        $t(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(N(162));
            i = e.stateNode,
            o = e.memoizedProps;
            try {
                i.nodeValue = o
            } catch (g) {
                ge(e, e.return, g)
            }
        }
        break;
    case 3:
        if (bt(t, e),
        $t(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                Oo(t.containerInfo)
            } catch (g) {
                ge(e, e.return, g)
            }
        break;
    case 4:
        bt(t, e),
        $t(e);
        break;
    case 13:
        bt(t, e),
        $t(e),
        i = e.child,
        i.flags & 8192 && (o = i.memoizedState !== null,
        i.stateNode.isHidden = o,
        !o || i.alternate !== null && i.alternate.memoizedState !== null || (Gd = ye())),
        r & 4 && np(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Ve = (u = Ve) || c,
        bt(t, e),
        Ve = u) : bt(t, e),
        $t(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (F = e,
                c = e.child; c !== null; ) {
                    for (d = F = c; F !== null; ) {
                        switch (f = F,
                        h = f.child,
                        f.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            So(4, f, f.return);
                            break;
                        case 1:
                            oi(f, f.return);
                            var v = f.stateNode;
                            if (typeof v.componentWillUnmount == "function") {
                                r = f,
                                n = f.return;
                                try {
                                    t = r,
                                    v.props = t.memoizedProps,
                                    v.state = t.memoizedState,
                                    v.componentWillUnmount()
                                } catch (g) {
                                    ge(r, n, g)
                                }
                            }
                            break;
                        case 5:
                            oi(f, f.return);
                            break;
                        case 22:
                            if (f.memoizedState !== null) {
                                ip(d);
                                continue
                            }
                        }
                        h !== null ? (h.return = f,
                        F = h) : ip(d)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            d = e; ; ) {
                if (d.tag === 5) {
                    if (c === null) {
                        c = d;
                        try {
                            i = d.stateNode,
                            u ? (o = i.style,
                            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = d.stateNode,
                            l = d.memoizedProps.style,
                            s = l != null && l.hasOwnProperty("display") ? l.display : null,
                            a.style.display = Hg("display", s))
                        } catch (g) {
                            ge(e, e.return, g)
                        }
                    }
                } else if (d.tag === 6) {
                    if (c === null)
                        try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (g) {
                            ge(e, e.return, g)
                        }
                } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                    d.child.return = d,
                    d = d.child;
                    continue
                }
                if (d === e)
                    break e;
                for (; d.sibling === null; ) {
                    if (d.return === null || d.return === e)
                        break e;
                    c === d && (c = null),
                    d = d.return
                }
                c === d && (c = null),
                d.sibling.return = d.return,
                d = d.sibling
            }
        }
        break;
    case 19:
        bt(t, e),
        $t(e),
        r & 4 && np(e);
        break;
    case 21:
        break;
    default:
        bt(t, e),
        $t(e)
    }
}
function $t(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (yv(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(N(160))
            }
            switch (r.tag) {
            case 5:
                var i = r.stateNode;
                r.flags & 32 && (Mo(i, ""),
                r.flags &= -33);
                var o = tp(e);
                gc(e, o, i);
                break;
            case 3:
            case 4:
                var s = r.stateNode.containerInfo
                  , a = tp(e);
                mc(e, a, s);
                break;
            default:
                throw Error(N(161))
            }
        } catch (l) {
            ge(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function gE(e, t, n) {
    F = e,
    wv(e)
}
function wv(e, t, n) {
    for (var r = (e.mode & 1) !== 0; F !== null; ) {
        var i = F
          , o = i.child;
        if (i.tag === 22 && r) {
            var s = i.memoizedState !== null || Ds;
            if (!s) {
                var a = i.alternate
                  , l = a !== null && a.memoizedState !== null || Ve;
                a = Ds;
                var u = Ve;
                if (Ds = s,
                (Ve = l) && !u)
                    for (F = i; F !== null; )
                        s = F,
                        l = s.child,
                        s.tag === 22 && s.memoizedState !== null ? op(i) : l !== null ? (l.return = s,
                        F = l) : op(i);
                for (; o !== null; )
                    F = o,
                    wv(o),
                    o = o.sibling;
                F = i,
                Ds = a,
                Ve = u
            }
            rp(e)
        } else
            i.subtreeFlags & 8772 && o !== null ? (o.return = i,
            F = o) : rp(e)
    }
}
function rp(e) {
    for (; F !== null; ) {
        var t = F;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ve || ol(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Ve)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var i = t.elementType === t.type ? n.memoizedProps : At(t.type, n.memoizedProps);
                                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var o = t.updateQueue;
                        o !== null && Bh(t, o, r);
                        break;
                    case 3:
                        var s = t.updateQueue;
                        if (s !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            Bh(t, s, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l.autoFocus && n.focus();
                                break;
                            case "img":
                                l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var d = c.dehydrated;
                                    d !== null && Oo(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(N(163))
                    }
                Ve || t.flags & 512 && pc(t)
            } catch (f) {
                ge(t, t.return, f)
            }
        }
        if (t === e) {
            F = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            F = n;
            break
        }
        F = t.return
    }
}
function ip(e) {
    for (; F !== null; ) {
        var t = F;
        if (t === e) {
            F = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            F = n;
            break
        }
        F = t.return
    }
}
function op(e) {
    for (; F !== null; ) {
        var t = F;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    ol(4, t)
                } catch (l) {
                    ge(t, n, l)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var i = t.return;
                    try {
                        r.componentDidMount()
                    } catch (l) {
                        ge(t, i, l)
                    }
                }
                var o = t.return;
                try {
                    pc(t)
                } catch (l) {
                    ge(t, o, l)
                }
                break;
            case 5:
                var s = t.return;
                try {
                    pc(t)
                } catch (l) {
                    ge(t, s, l)
                }
            }
        } catch (l) {
            ge(t, t.return, l)
        }
        if (t === e) {
            F = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            F = a;
            break
        }
        F = t.return
    }
}
var yE = Math.ceil
  , Ma = vn.ReactCurrentDispatcher
  , Hd = vn.ReactCurrentOwner
  , vt = vn.ReactCurrentBatchConfig
  , Z = 0
  , Pe = null
  , we = null
  , Me = 0
  , it = 0
  , si = ar(0)
  , Te = 0
  , Ho = null
  , jr = 0
  , sl = 0
  , Kd = 0
  , Eo = null
  , Xe = null
  , Gd = 0
  , ji = 1 / 0
  , sn = null
  , Na = !1
  , yc = null
  , Yn = null
  , Ls = !1
  , Bn = null
  , Da = 0
  , Co = 0
  , vc = null
  , Js = -1
  , ea = 0;
function We() {
    return Z & 6 ? ye() : Js !== -1 ? Js : Js = ye()
}
function Xn(e) {
    return e.mode & 1 ? Z & 2 && Me !== 0 ? Me & -Me : eE.transition !== null ? (ea === 0 && (ea = iy()),
    ea) : (e = te,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : dy(e.type)),
    e) : 1
}
function It(e, t, n, r) {
    if (50 < Co)
        throw Co = 0,
        vc = null,
        Error(N(185));
    rs(e, n, r),
    (!(Z & 2) || e !== Pe) && (e === Pe && (!(Z & 2) && (sl |= n),
    Te === 4 && On(e, Me)),
    et(e, r),
    n === 1 && Z === 0 && !(t.mode & 1) && (ji = ye() + 500,
    nl && lr()))
}
function et(e, t) {
    var n = e.callbackNode;
    eS(e, t);
    var r = ma(e, e === Pe ? Me : 0);
    if (r === 0)
        n !== null && ph(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && ph(n),
        t === 1)
            e.tag === 0 ? JS(sp.bind(null, e)) : My(sp.bind(null, e)),
            YS(function() {
                !(Z & 6) && lr()
            }),
            n = null;
        else {
            switch (oy(r)) {
            case 1:
                n = xd;
                break;
            case 4:
                n = ny;
                break;
            case 16:
                n = pa;
                break;
            case 536870912:
                n = ry;
                break;
            default:
                n = pa
            }
            n = Rv(n, Sv.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function Sv(e, t) {
    if (Js = -1,
    ea = 0,
    Z & 6)
        throw Error(N(327));
    var n = e.callbackNode;
    if (yi() && e.callbackNode !== n)
        return null;
    var r = ma(e, e === Pe ? Me : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = La(e, r);
    else {
        t = r;
        var i = Z;
        Z |= 2;
        var o = Cv();
        (Pe !== e || Me !== t) && (sn = null,
        ji = ye() + 500,
        Rr(e, t));
        do
            try {
                wE();
                break
            } catch (a) {
                Ev(e, a)
            }
        while (!0);
        Dd(),
        Ma.current = o,
        Z = i,
        we !== null ? t = 0 : (Pe = null,
        Me = 0,
        t = Te)
    }
    if (t !== 0) {
        if (t === 2 && (i = Hu(e),
        i !== 0 && (r = i,
        t = xc(e, i))),
        t === 1)
            throw n = Ho,
            Rr(e, 0),
            On(e, r),
            et(e, ye()),
            n;
        if (t === 6)
            On(e, r);
        else {
            if (i = e.current.alternate,
            !(r & 30) && !vE(i) && (t = La(e, r),
            t === 2 && (o = Hu(e),
            o !== 0 && (r = o,
            t = xc(e, o))),
            t === 1))
                throw n = Ho,
                Rr(e, 0),
                On(e, r),
                et(e, ye()),
                n;
            switch (e.finishedWork = i,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(N(345));
            case 2:
                mr(e, Xe, sn);
                break;
            case 3:
                if (On(e, r),
                (r & 130023424) === r && (t = Gd + 500 - ye(),
                10 < t)) {
                    if (ma(e, 0) !== 0)
                        break;
                    if (i = e.suspendedLanes,
                    (i & r) !== r) {
                        We(),
                        e.pingedLanes |= e.suspendedLanes & i;
                        break
                    }
                    e.timeoutHandle = Ju(mr.bind(null, e, Xe, sn), t);
                    break
                }
                mr(e, Xe, sn);
                break;
            case 4:
                if (On(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                i = -1; 0 < r; ) {
                    var s = 31 - jt(r);
                    o = 1 << s,
                    s = t[s],
                    s > i && (i = s),
                    r &= ~o
                }
                if (r = i,
                r = ye() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * yE(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = Ju(mr.bind(null, e, Xe, sn), r);
                    break
                }
                mr(e, Xe, sn);
                break;
            case 5:
                mr(e, Xe, sn);
                break;
            default:
                throw Error(N(329))
            }
        }
    }
    return et(e, ye()),
    e.callbackNode === n ? Sv.bind(null, e) : null
}
function xc(e, t) {
    var n = Eo;
    return e.current.memoizedState.isDehydrated && (Rr(e, t).flags |= 256),
    e = La(e, t),
    e !== 2 && (t = Xe,
    Xe = n,
    t !== null && wc(t)),
    e
}
function wc(e) {
    Xe === null ? Xe = e : Xe.push.apply(Xe, e)
}
function vE(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var i = n[r]
                      , o = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!Ft(o(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function On(e, t) {
    for (t &= ~Kd,
    t &= ~sl,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - jt(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function sp(e) {
    if (Z & 6)
        throw Error(N(327));
    yi();
    var t = ma(e, 0);
    if (!(t & 1))
        return et(e, ye()),
        null;
    var n = La(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = Hu(e);
        r !== 0 && (t = r,
        n = xc(e, r))
    }
    if (n === 1)
        throw n = Ho,
        Rr(e, 0),
        On(e, t),
        et(e, ye()),
        n;
    if (n === 6)
        throw Error(N(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    mr(e, Xe, sn),
    et(e, ye()),
    null
}
function Qd(e, t) {
    var n = Z;
    Z |= 1;
    try {
        return e(t)
    } finally {
        Z = n,
        Z === 0 && (ji = ye() + 500,
        nl && lr())
    }
}
function Ir(e) {
    Bn !== null && Bn.tag === 0 && !(Z & 6) && yi();
    var t = Z;
    Z |= 1;
    var n = vt.transition
      , r = te;
    try {
        if (vt.transition = null,
        te = 1,
        e)
            return e()
    } finally {
        te = r,
        vt.transition = n,
        Z = t,
        !(Z & 6) && lr()
    }
}
function Yd() {
    it = si.current,
    ae(si)
}
function Rr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    QS(n)),
    we !== null)
        for (n = we.return; n !== null; ) {
            var r = n;
            switch (Ad(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && wa();
                break;
            case 3:
                Li(),
                ae(Ze),
                ae(Fe),
                Fd();
                break;
            case 5:
                Vd(r);
                break;
            case 4:
                Li();
                break;
            case 13:
                ae(de);
                break;
            case 19:
                ae(de);
                break;
            case 10:
                Ld(r.type._context);
                break;
            case 22:
            case 23:
                Yd()
            }
            n = n.return
        }
    if (Pe = e,
    we = e = qn(e.current, null),
    Me = it = t,
    Te = 0,
    Ho = null,
    Kd = sl = jr = 0,
    Xe = Eo = null,
    vr !== null) {
        for (t = 0; t < vr.length; t++)
            if (n = vr[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var i = r.next
                  , o = n.pending;
                if (o !== null) {
                    var s = o.next;
                    o.next = i,
                    r.next = s
                }
                n.pending = r
            }
        vr = null
    }
    return e
}
function Ev(e, t) {
    do {
        var n = we;
        try {
            if (Dd(),
            Xs.current = Aa,
            Ra) {
                for (var r = he.memoizedState; r !== null; ) {
                    var i = r.queue;
                    i !== null && (i.pending = null),
                    r = r.next
                }
                Ra = !1
            }
            if (Or = 0,
            be = Ee = he = null,
            wo = !1,
            $o = 0,
            Hd.current = null,
            n === null || n.return === null) {
                Te = 1,
                Ho = t,
                we = null;
                break
            }
            e: {
                var o = e
                  , s = n.return
                  , a = n
                  , l = t;
                if (t = Me,
                a.flags |= 32768,
                l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l
                      , c = a
                      , d = c.tag;
                    if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var f = c.alternate;
                        f ? (c.updateQueue = f.updateQueue,
                        c.memoizedState = f.memoizedState,
                        c.lanes = f.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var h = Gh(s);
                    if (h !== null) {
                        h.flags &= -257,
                        Qh(h, s, a, o, t),
                        h.mode & 1 && Kh(o, u, t),
                        t = h,
                        l = u;
                        var v = t.updateQueue;
                        if (v === null) {
                            var g = new Set;
                            g.add(l),
                            t.updateQueue = g
                        } else
                            v.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Kh(o, u, t),
                            Xd();
                            break e
                        }
                        l = Error(N(426))
                    }
                } else if (ue && a.mode & 1) {
                    var x = Gh(s);
                    if (x !== null) {
                        !(x.flags & 65536) && (x.flags |= 256),
                        Qh(x, s, a, o, t),
                        Md(Oi(l, a));
                        break e
                    }
                }
                o = l = Oi(l, a),
                Te !== 4 && (Te = 2),
                Eo === null ? Eo = [o] : Eo.push(o),
                o = s;
                do {
                    switch (o.tag) {
                    case 3:
                        o.flags |= 65536,
                        t &= -t,
                        o.lanes |= t;
                        var m = ov(o, l, t);
                        zh(o, m);
                        break e;
                    case 1:
                        a = l;
                        var p = o.type
                          , y = o.stateNode;
                        if (!(o.flags & 128) && (typeof p.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (Yn === null || !Yn.has(y)))) {
                            o.flags |= 65536,
                            t &= -t,
                            o.lanes |= t;
                            var S = sv(o, a, t);
                            zh(o, S);
                            break e
                        }
                    }
                    o = o.return
                } while (o !== null)
            }
            bv(n)
        } catch (C) {
            t = C,
            we === n && n !== null && (we = n = n.return);
            continue
        }
        break
    } while (!0)
}
function Cv() {
    var e = Ma.current;
    return Ma.current = Aa,
    e === null ? Aa : e
}
function Xd() {
    (Te === 0 || Te === 3 || Te === 2) && (Te = 4),
    Pe === null || !(jr & 268435455) && !(sl & 268435455) || On(Pe, Me)
}
function La(e, t) {
    var n = Z;
    Z |= 2;
    var r = Cv();
    (Pe !== e || Me !== t) && (sn = null,
    Rr(e, t));
    do
        try {
            xE();
            break
        } catch (i) {
            Ev(e, i)
        }
    while (!0);
    if (Dd(),
    Z = n,
    Ma.current = r,
    we !== null)
        throw Error(N(261));
    return Pe = null,
    Me = 0,
    Te
}
function xE() {
    for (; we !== null; )
        Tv(we)
}
function wE() {
    for (; we !== null && !H1(); )
        Tv(we)
}
function Tv(e) {
    var t = kv(e.alternate, e, it);
    e.memoizedProps = e.pendingProps,
    t === null ? bv(e) : we = t,
    Hd.current = null
}
function bv(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = hE(n, t),
            n !== null) {
                n.flags &= 32767,
                we = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                Te = 6,
                we = null;
                return
            }
        } else if (n = fE(n, t, it),
        n !== null) {
            we = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            we = t;
            return
        }
        we = t = e
    } while (t !== null);
    Te === 0 && (Te = 5)
}
function mr(e, t, n) {
    var r = te
      , i = vt.transition;
    try {
        vt.transition = null,
        te = 1,
        SE(e, t, n, r)
    } finally {
        vt.transition = i,
        te = r
    }
    return null
}
function SE(e, t, n, r) {
    do
        yi();
    while (Bn !== null);
    if (Z & 6)
        throw Error(N(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(N(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (tS(e, o),
    e === Pe && (we = Pe = null,
    Me = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Ls || (Ls = !0,
    Rv(pa, function() {
        return yi(),
        null
    })),
    o = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || o) {
        o = vt.transition,
        vt.transition = null;
        var s = te;
        te = 1;
        var a = Z;
        Z |= 4,
        Hd.current = null,
        mE(e, n),
        xv(n, e),
        BS(qu),
        ga = !!Xu,
        qu = Xu = null,
        e.current = n,
        gE(n),
        K1(),
        Z = a,
        te = s,
        vt.transition = o
    } else
        e.current = n;
    if (Ls && (Ls = !1,
    Bn = e,
    Da = i),
    o = e.pendingLanes,
    o === 0 && (Yn = null),
    Y1(n.stateNode),
    et(e, ye()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            i = t[n],
            r(i.value, {
                componentStack: i.stack,
                digest: i.digest
            });
    if (Na)
        throw Na = !1,
        e = yc,
        yc = null,
        e;
    return Da & 1 && e.tag !== 0 && yi(),
    o = e.pendingLanes,
    o & 1 ? e === vc ? Co++ : (Co = 0,
    vc = e) : Co = 0,
    lr(),
    null
}
function yi() {
    if (Bn !== null) {
        var e = oy(Da)
          , t = vt.transition
          , n = te;
        try {
            if (vt.transition = null,
            te = 16 > e ? 16 : e,
            Bn === null)
                var r = !1;
            else {
                if (e = Bn,
                Bn = null,
                Da = 0,
                Z & 6)
                    throw Error(N(331));
                var i = Z;
                for (Z |= 4,
                F = e.current; F !== null; ) {
                    var o = F
                      , s = o.child;
                    if (F.flags & 16) {
                        var a = o.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (F = u; F !== null; ) {
                                    var c = F;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        So(8, c, o)
                                    }
                                    var d = c.child;
                                    if (d !== null)
                                        d.return = c,
                                        F = d;
                                    else
                                        for (; F !== null; ) {
                                            c = F;
                                            var f = c.sibling
                                              , h = c.return;
                                            if (gv(c),
                                            c === u) {
                                                F = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = h,
                                                F = f;
                                                break
                                            }
                                            F = h
                                        }
                                }
                            }
                            var v = o.alternate;
                            if (v !== null) {
                                var g = v.child;
                                if (g !== null) {
                                    v.child = null;
                                    do {
                                        var x = g.sibling;
                                        g.sibling = null,
                                        g = x
                                    } while (g !== null)
                                }
                            }
                            F = o
                        }
                    }
                    if (o.subtreeFlags & 2064 && s !== null)
                        s.return = o,
                        F = s;
                    else
                        e: for (; F !== null; ) {
                            if (o = F,
                            o.flags & 2048)
                                switch (o.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    So(9, o, o.return)
                                }
                            var m = o.sibling;
                            if (m !== null) {
                                m.return = o.return,
                                F = m;
                                break e
                            }
                            F = o.return
                        }
                }
                var p = e.current;
                for (F = p; F !== null; ) {
                    s = F;
                    var y = s.child;
                    if (s.subtreeFlags & 2064 && y !== null)
                        y.return = s,
                        F = y;
                    else
                        e: for (s = p; F !== null; ) {
                            if (a = F,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        ol(9, a)
                                    }
                                } catch (C) {
                                    ge(a, a.return, C)
                                }
                            if (a === s) {
                                F = null;
                                break e
                            }
                            var S = a.sibling;
                            if (S !== null) {
                                S.return = a.return,
                                F = S;
                                break e
                            }
                            F = a.return
                        }
                }
                if (Z = i,
                lr(),
                Xt && typeof Xt.onPostCommitFiberRoot == "function")
                    try {
                        Xt.onPostCommitFiberRoot(qa, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            te = n,
            vt.transition = t
        }
    }
    return !1
}
function ap(e, t, n) {
    t = Oi(n, t),
    t = ov(e, t, 1),
    e = Qn(e, t, 1),
    t = We(),
    e !== null && (rs(e, 1, t),
    et(e, t))
}
function ge(e, t, n) {
    if (e.tag === 3)
        ap(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                ap(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Yn === null || !Yn.has(r))) {
                    e = Oi(n, e),
                    e = sv(t, e, 1),
                    t = Qn(t, e, 1),
                    e = We(),
                    t !== null && (rs(t, 1, e),
                    et(t, e));
                    break
                }
            }
            t = t.return
        }
}
function EE(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = We(),
    e.pingedLanes |= e.suspendedLanes & n,
    Pe === e && (Me & n) === n && (Te === 4 || Te === 3 && (Me & 130023424) === Me && 500 > ye() - Gd ? Rr(e, 0) : Kd |= n),
    et(e, t)
}
function Pv(e, t) {
    t === 0 && (e.mode & 1 ? (t = Cs,
    Cs <<= 1,
    !(Cs & 130023424) && (Cs = 4194304)) : t = 1);
    var n = We();
    e = pn(e, t),
    e !== null && (rs(e, t, n),
    et(e, n))
}
function CE(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    Pv(e, n)
}
function TE(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(N(314))
    }
    r !== null && r.delete(t),
    Pv(e, n)
}
var kv;
kv = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ze.current)
            qe = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return qe = !1,
                dE(e, t, n);
            qe = !!(e.flags & 131072)
        }
    else
        qe = !1,
        ue && t.flags & 1048576 && Ny(t, Ca, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        Zs(e, t),
        e = t.pendingProps;
        var i = Mi(t, Fe.current);
        gi(t, n),
        i = zd(null, t, r, e, i, n);
        var o = Bd();
        return t.flags |= 1,
        typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Je(r) ? (o = !0,
        Sa(t)) : o = !1,
        t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null,
        jd(t),
        i.updater = il,
        t.stateNode = i,
        i._reactInternals = t,
        sc(t, r, e, n),
        t = uc(null, t, r, !0, o, n)) : (t.tag = 0,
        ue && o && Rd(t),
        ze(null, t, i, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (Zs(e, t),
            e = t.pendingProps,
            i = r._init,
            r = i(r._payload),
            t.type = r,
            i = t.tag = PE(r),
            e = At(r, e),
            i) {
            case 0:
                t = lc(null, t, r, e, n);
                break e;
            case 1:
                t = qh(null, t, r, e, n);
                break e;
            case 11:
                t = Yh(null, t, r, e, n);
                break e;
            case 14:
                t = Xh(null, t, r, At(r.type, e), n);
                break e
            }
            throw Error(N(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : At(r, i),
        lc(e, t, r, i, n);
    case 1:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : At(r, i),
        qh(e, t, r, i, n);
    case 3:
        e: {
            if (cv(t),
            e === null)
                throw Error(N(387));
            r = t.pendingProps,
            o = t.memoizedState,
            i = o.element,
            Vy(e, t),
            Pa(t, r, null, n);
            var s = t.memoizedState;
            if (r = s.element,
            o.isDehydrated)
                if (o = {
                    element: r,
                    isDehydrated: !1,
                    cache: s.cache,
                    pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                    transitions: s.transitions
                },
                t.updateQueue.baseState = o,
                t.memoizedState = o,
                t.flags & 256) {
                    i = Oi(Error(N(423)), t),
                    t = Zh(e, t, r, n, i);
                    break e
                } else if (r !== i) {
                    i = Oi(Error(N(424)), t),
                    t = Zh(e, t, r, n, i);
                    break e
                } else
                    for (st = Gn(t.stateNode.containerInfo.firstChild),
                    at = t,
                    ue = !0,
                    Ot = null,
                    n = jy(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Ni(),
                r === i) {
                    t = mn(e, t, n);
                    break e
                }
                ze(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return Fy(t),
        e === null && rc(t),
        r = t.type,
        i = t.pendingProps,
        o = e !== null ? e.memoizedProps : null,
        s = i.children,
        Zu(r, i) ? s = null : o !== null && Zu(r, o) && (t.flags |= 32),
        uv(e, t),
        ze(e, t, s, n),
        t.child;
    case 6:
        return e === null && rc(t),
        null;
    case 13:
        return dv(e, t, n);
    case 4:
        return Id(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = Di(t, null, r, n) : ze(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : At(r, i),
        Yh(e, t, r, i, n);
    case 7:
        return ze(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return ze(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return ze(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            i = t.pendingProps,
            o = t.memoizedProps,
            s = i.value,
            re(Ta, r._currentValue),
            r._currentValue = s,
            o !== null)
                if (Ft(o.value, s)) {
                    if (o.children === i.children && !Ze.current) {
                        t = mn(e, t, n);
                        break e
                    }
                } else
                    for (o = t.child,
                    o !== null && (o.return = t); o !== null; ) {
                        var a = o.dependencies;
                        if (a !== null) {
                            s = o.child;
                            for (var l = a.firstContext; l !== null; ) {
                                if (l.context === r) {
                                    if (o.tag === 1) {
                                        l = dn(-1, n & -n),
                                        l.tag = 2;
                                        var u = o.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? l.next = l : (l.next = c.next,
                                            c.next = l),
                                            u.pending = l
                                        }
                                    }
                                    o.lanes |= n,
                                    l = o.alternate,
                                    l !== null && (l.lanes |= n),
                                    ic(o.return, n, t),
                                    a.lanes |= n;
                                    break
                                }
                                l = l.next
                            }
                        } else if (o.tag === 10)
                            s = o.type === t.type ? null : o.child;
                        else if (o.tag === 18) {
                            if (s = o.return,
                            s === null)
                                throw Error(N(341));
                            s.lanes |= n,
                            a = s.alternate,
                            a !== null && (a.lanes |= n),
                            ic(s, n, t),
                            s = o.sibling
                        } else
                            s = o.child;
                        if (s !== null)
                            s.return = o;
                        else
                            for (s = o; s !== null; ) {
                                if (s === t) {
                                    s = null;
                                    break
                                }
                                if (o = s.sibling,
                                o !== null) {
                                    o.return = s.return,
                                    s = o;
                                    break
                                }
                                s = s.return
                            }
                        o = s
                    }
            ze(e, t, i.children, n),
            t = t.child
        }
        return t;
    case 9:
        return i = t.type,
        r = t.pendingProps.children,
        gi(t, n),
        i = wt(i),
        r = r(i),
        t.flags |= 1,
        ze(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        i = At(r, t.pendingProps),
        i = At(r.type, i),
        Xh(e, t, r, i, n);
    case 15:
        return av(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : At(r, i),
        Zs(e, t),
        t.tag = 1,
        Je(r) ? (e = !0,
        Sa(t)) : e = !1,
        gi(t, n),
        iv(t, r, i),
        sc(t, r, i, n),
        uc(null, t, r, !0, e, n);
    case 19:
        return fv(e, t, n);
    case 22:
        return lv(e, t, n)
    }
    throw Error(N(156, t.tag))
}
;
function Rv(e, t) {
    return ty(e, t)
}
function bE(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function gt(e, t, n, r) {
    return new bE(e,t,n,r)
}
function qd(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function PE(e) {
    if (typeof e == "function")
        return qd(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === gd)
            return 11;
        if (e === yd)
            return 14
    }
    return 2
}
function qn(e, t) {
    var n = e.alternate;
    return n === null ? (n = gt(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function ta(e, t, n, r, i, o) {
    var s = 2;
    if (r = e,
    typeof e == "function")
        qd(e) && (s = 1);
    else if (typeof e == "string")
        s = 5;
    else
        e: switch (e) {
        case Xr:
            return Ar(n.children, i, o, t);
        case md:
            s = 8,
            i |= 8;
            break;
        case Mu:
            return e = gt(12, n, t, i | 2),
            e.elementType = Mu,
            e.lanes = o,
            e;
        case Nu:
            return e = gt(13, n, t, i),
            e.elementType = Nu,
            e.lanes = o,
            e;
        case Du:
            return e = gt(19, n, t, i),
            e.elementType = Du,
            e.lanes = o,
            e;
        case Fg:
            return al(n, i, o, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case Ig:
                    s = 10;
                    break e;
                case Vg:
                    s = 9;
                    break e;
                case gd:
                    s = 11;
                    break e;
                case yd:
                    s = 14;
                    break e;
                case Nn:
                    s = 16,
                    r = null;
                    break e
                }
            throw Error(N(130, e == null ? e : typeof e, ""))
        }
    return t = gt(s, n, t, i),
    t.elementType = e,
    t.type = r,
    t.lanes = o,
    t
}
function Ar(e, t, n, r) {
    return e = gt(7, e, r, t),
    e.lanes = n,
    e
}
function al(e, t, n, r) {
    return e = gt(22, e, r, t),
    e.elementType = Fg,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function iu(e, t, n) {
    return e = gt(6, e, null, t),
    e.lanes = n,
    e
}
function ou(e, t, n) {
    return t = gt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function kE(e, t, n, r, i) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = _l(0),
    this.expirationTimes = _l(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = _l(0),
    this.identifierPrefix = r,
    this.onRecoverableError = i,
    this.mutableSourceEagerHydrationData = null
}
function Zd(e, t, n, r, i, o, s, a, l) {
    return e = new kE(e,t,n,a,l),
    t === 1 ? (t = 1,
    o === !0 && (t |= 8)) : t = 0,
    o = gt(3, null, null, t),
    e.current = o,
    o.stateNode = e,
    o.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    jd(o),
    e
}
function RE(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Yr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function Av(e) {
    if (!e)
        return Jn;
    e = e._reactInternals;
    e: {
        if (_r(e) !== e || e.tag !== 1)
            throw Error(N(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (Je(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(N(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Je(n))
            return Ay(e, n, t)
    }
    return t
}
function Mv(e, t, n, r, i, o, s, a, l) {
    return e = Zd(n, r, !0, e, i, o, s, a, l),
    e.context = Av(null),
    n = e.current,
    r = We(),
    i = Xn(n),
    o = dn(r, i),
    o.callback = t ?? null,
    Qn(n, o, i),
    e.current.lanes = i,
    rs(e, i, r),
    et(e, r),
    e
}
function ll(e, t, n, r) {
    var i = t.current
      , o = We()
      , s = Xn(i);
    return n = Av(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = dn(o, s),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = Qn(i, t, s),
    e !== null && (It(e, i, s, o),
    Ys(e, i, s)),
    s
}
function Oa(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function lp(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Jd(e, t) {
    lp(e, t),
    (e = e.alternate) && lp(e, t)
}
function AE() {
    return null
}
var Nv = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function ef(e) {
    this._internalRoot = e
}
ul.prototype.render = ef.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(N(409));
    ll(e, t, null, null)
}
;
ul.prototype.unmount = ef.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Ir(function() {
            ll(null, e, null, null)
        }),
        t[hn] = null
    }
}
;
function ul(e) {
    this._internalRoot = e
}
ul.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = ly();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Ln.length && t !== 0 && t < Ln[n].priority; n++)
            ;
        Ln.splice(n, 0, e),
        n === 0 && cy(e)
    }
}
;
function tf(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function cl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function up() {}
function ME(e, t, n, r, i) {
    if (i) {
        if (typeof r == "function") {
            var o = r;
            r = function() {
                var u = Oa(s);
                o.call(u)
            }
        }
        var s = Mv(t, r, e, 0, null, !1, !1, "", up);
        return e._reactRootContainer = s,
        e[hn] = s.current,
        Vo(e.nodeType === 8 ? e.parentNode : e),
        Ir(),
        s
    }
    for (; i = e.lastChild; )
        e.removeChild(i);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = Oa(l);
            a.call(u)
        }
    }
    var l = Zd(e, 0, !1, null, null, !1, !1, "", up);
    return e._reactRootContainer = l,
    e[hn] = l.current,
    Vo(e.nodeType === 8 ? e.parentNode : e),
    Ir(function() {
        ll(t, l, n, r)
    }),
    l
}
function dl(e, t, n, r, i) {
    var o = n._reactRootContainer;
    if (o) {
        var s = o;
        if (typeof i == "function") {
            var a = i;
            i = function() {
                var l = Oa(s);
                a.call(l)
            }
        }
        ll(t, s, e, i)
    } else
        s = ME(n, t, e, i, r);
    return Oa(s)
}
sy = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = fo(t.pendingLanes);
            n !== 0 && (wd(t, n | 1),
            et(t, ye()),
            !(Z & 6) && (ji = ye() + 500,
            lr()))
        }
        break;
    case 13:
        Ir(function() {
            var r = pn(e, 1);
            if (r !== null) {
                var i = We();
                It(r, e, 1, i)
            }
        }),
        Jd(e, 1)
    }
}
;
Sd = function(e) {
    if (e.tag === 13) {
        var t = pn(e, 134217728);
        if (t !== null) {
            var n = We();
            It(t, e, 134217728, n)
        }
        Jd(e, 134217728)
    }
}
;
ay = function(e) {
    if (e.tag === 13) {
        var t = Xn(e)
          , n = pn(e, t);
        if (n !== null) {
            var r = We();
            It(n, e, t, r)
        }
        Jd(e, t)
    }
}
;
ly = function() {
    return te
}
;
uy = function(e, t) {
    var n = te;
    try {
        return te = e,
        t()
    } finally {
        te = n
    }
}
;
$u = function(e, t, n) {
    switch (t) {
    case "input":
        if (ju(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var i = tl(r);
                    if (!i)
                        throw Error(N(90));
                    zg(r),
                    ju(r, i)
                }
            }
        }
        break;
    case "textarea":
        $g(e, n);
        break;
    case "select":
        t = n.value,
        t != null && fi(e, !!n.multiple, t, !1)
    }
}
;
Yg = Qd;
Xg = Ir;
var NE = {
    usingClientEntryPoint: !1,
    Events: [os, ei, tl, Gg, Qg, Qd]
}
  , oo = {
    findFiberByHostInstance: yr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , DE = {
    bundleType: oo.bundleType,
    version: oo.version,
    rendererPackageName: oo.rendererPackageName,
    rendererConfig: oo.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: vn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = Jg(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: oo.findFiberByHostInstance || AE,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Os = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Os.isDisabled && Os.supportsFiber)
        try {
            qa = Os.inject(DE),
            Xt = Os
        } catch {}
}
ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = NE;
ct.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!tf(t))
        throw Error(N(200));
    return RE(e, t, null, n)
}
;
ct.createRoot = function(e, t) {
    if (!tf(e))
        throw Error(N(299));
    var n = !1
      , r = ""
      , i = Nv;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    t = Zd(e, 1, !1, null, null, n, !1, r, i),
    e[hn] = t.current,
    Vo(e.nodeType === 8 ? e.parentNode : e),
    new ef(t)
}
;
ct.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(N(188)) : (e = Object.keys(e).join(","),
        Error(N(268, e)));
    return e = Jg(t),
    e = e === null ? null : e.stateNode,
    e
}
;
ct.flushSync = function(e) {
    return Ir(e)
}
;
ct.hydrate = function(e, t, n) {
    if (!cl(t))
        throw Error(N(200));
    return dl(null, e, t, !0, n)
}
;
ct.hydrateRoot = function(e, t, n) {
    if (!tf(e))
        throw Error(N(405));
    var r = n != null && n.hydratedSources || null
      , i = !1
      , o = ""
      , s = Nv;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0),
    n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    t = Mv(t, null, e, 1, n ?? null, i, !1, o, s),
    e[hn] = t.current,
    Vo(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            i = n._getVersion,
            i = i(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
    return new ul(t)
}
;
ct.render = function(e, t, n) {
    if (!cl(t))
        throw Error(N(200));
    return dl(null, e, t, !1, n)
}
;
ct.unmountComponentAtNode = function(e) {
    if (!cl(e))
        throw Error(N(40));
    return e._reactRootContainer ? (Ir(function() {
        dl(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[hn] = null
        })
    }),
    !0) : !1
}
;
ct.unstable_batchedUpdates = Qd;
ct.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!cl(n))
        throw Error(N(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(N(38));
    return dl(e, t, n, !1, r)
}
;
ct.version = "18.3.1-next-f1338f8080-20240426";
function Dv() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dv)
        } catch (e) {
            console.error(e)
        }
}
Dv(),
Dg.exports = ct;
var as = Dg.exports;
const Lv = xg(as);
var Ov, cp = as;
Ov = cp.createRoot,
cp.hydrateRoot;
var fl = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , hl = typeof window > "u" || "Deno"in globalThis;
function Mt() {}
function LE(e, t) {
    return typeof e == "function" ? e(t) : e
}
function OE(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function jE(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function Sc(e, t) {
    return typeof e == "function" ? e(t) : e
}
function IE(e, t) {
    return typeof e == "function" ? e(t) : e
}
function dp(e, t) {
    const {type: n="all", exact: r, fetchStatus: i, predicate: o, queryKey: s, stale: a} = e;
    if (s) {
        if (r) {
            if (t.queryHash !== nf(s, t.options))
                return !1
        } else if (!Go(t.queryKey, s))
            return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l)
            return !1
    }
    return !(typeof a == "boolean" && t.isStale() !== a || i && i !== t.state.fetchStatus || o && !o(t))
}
function fp(e, t) {
    const {exact: n, status: r, predicate: i, mutationKey: o} = e;
    if (o) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (Ko(t.options.mutationKey) !== Ko(o))
                return !1
        } else if (!Go(t.options.mutationKey, o))
            return !1
    }
    return !(r && t.state.status !== r || i && !i(t))
}
function nf(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || Ko)(e)
}
function Ko(e) {
    return JSON.stringify(e, (t, n) => Ec(n) ? Object.keys(n).sort().reduce( (r, i) => (r[i] = n[i],
    r), {}) : n)
}
function Go(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => Go(e[n], t[n])) : !1
}
function jv(e, t) {
    if (e === t)
        return e;
    const n = hp(e) && hp(t);
    if (n || Ec(e) && Ec(t)) {
        const r = n ? e : Object.keys(e)
          , i = r.length
          , o = n ? t : Object.keys(t)
          , s = o.length
          , a = n ? [] : {}
          , l = new Set(r);
        let u = 0;
        for (let c = 0; c < s; c++) {
            const d = n ? c : o[c];
            (!n && l.has(d) || n) && e[d] === void 0 && t[d] === void 0 ? (a[d] = void 0,
            u++) : (a[d] = jv(e[d], t[d]),
            a[d] === e[d] && e[d] !== void 0 && u++)
        }
        return i === s && u === i ? e : a
    }
    return t
}
function hp(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function Ec(e) {
    if (!pp(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!pp(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function pp(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function VE(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function FE(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? jv(e, t) : t
}
function _E(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function zE(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var rf = Symbol();
function Iv(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === rf ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Er, jn, Si, dg, BE = (dg = class extends fl {
    constructor() {
        super();
        J(this, Er);
        J(this, jn);
        J(this, Si);
        G(this, Si, t => {
            if (!hl && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        M(this, jn) || this.setEventListener(M(this, Si))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = M(this, jn)) == null || t.call(this),
        G(this, jn, void 0))
    }
    setEventListener(t) {
        var n;
        G(this, Si, t),
        (n = M(this, jn)) == null || n.call(this),
        G(this, jn, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        M(this, Er) !== t && (G(this, Er, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof M(this, Er) == "boolean" ? M(this, Er) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
Er = new WeakMap,
jn = new WeakMap,
Si = new WeakMap,
dg), Vv = new BE, Ei, In, Ci, fg, $E = (fg = class extends fl {
    constructor() {
        super();
        J(this, Ei, !0);
        J(this, In);
        J(this, Ci);
        G(this, Ci, t => {
            if (!hl && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        M(this, In) || this.setEventListener(M(this, Ci))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = M(this, In)) == null || t.call(this),
        G(this, In, void 0))
    }
    setEventListener(t) {
        var n;
        G(this, Ci, t),
        (n = M(this, In)) == null || n.call(this),
        G(this, In, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        M(this, Ei) !== t && (G(this, Ei, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return M(this, Ei)
    }
}
,
Ei = new WeakMap,
In = new WeakMap,
Ci = new WeakMap,
fg), ja = new $E;
function UE() {
    let e, t;
    const n = new Promise( (i, o) => {
        e = i,
        t = o
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(i) {
        Object.assign(n, i),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = i => {
        r({
            status: "fulfilled",
            value: i
        }),
        e(i)
    }
    ,
    n.reject = i => {
        r({
            status: "rejected",
            reason: i
        }),
        t(i)
    }
    ,
    n
}
function WE(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function Fv(e) {
    return (e ?? "online") === "online" ? ja.isOnline() : !0
}
var _v = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function su(e) {
    return e instanceof _v
}
function zv(e) {
    let t = !1, n = 0, r = !1, i;
    const o = UE()
      , s = g => {
        var x;
        r || (f(new _v(g)),
        (x = e.abort) == null || x.call(e))
    }
      , a = () => {
        t = !0
    }
      , l = () => {
        t = !1
    }
      , u = () => Vv.isFocused() && (e.networkMode === "always" || ja.isOnline()) && e.canRun()
      , c = () => Fv(e.networkMode) && e.canRun()
      , d = g => {
        var x;
        r || (r = !0,
        (x = e.onSuccess) == null || x.call(e, g),
        i == null || i(),
        o.resolve(g))
    }
      , f = g => {
        var x;
        r || (r = !0,
        (x = e.onError) == null || x.call(e, g),
        i == null || i(),
        o.reject(g))
    }
      , h = () => new Promise(g => {
        var x;
        i = m => {
            (r || u()) && g(m)
        }
        ,
        (x = e.onPause) == null || x.call(e)
    }
    ).then( () => {
        var g;
        i = void 0,
        r || (g = e.onContinue) == null || g.call(e)
    }
    )
      , v = () => {
        if (r)
            return;
        let g;
        const x = n === 0 ? e.initialPromise : void 0;
        try {
            g = x ?? e.fn()
        } catch (m) {
            g = Promise.reject(m)
        }
        Promise.resolve(g).then(d).catch(m => {
            var T;
            if (r)
                return;
            const p = e.retry ?? (hl ? 0 : 3)
              , y = e.retryDelay ?? WE
              , S = typeof y == "function" ? y(n, m) : y
              , C = p === !0 || typeof p == "number" && n < p || typeof p == "function" && p(n, m);
            if (t || !C) {
                f(m);
                return
            }
            n++,
            (T = e.onFail) == null || T.call(e, n, m),
            VE(S).then( () => u() ? void 0 : h()).then( () => {
                t ? f(m) : v()
            }
            )
        }
        )
    }
    ;
    return {
        promise: o,
        cancel: s,
        continue: () => (i == null || i(),
        o),
        cancelRetry: a,
        continueRetry: l,
        canStart: c,
        start: () => (c() ? v() : h().then(v),
        o)
    }
}
var HE = e => setTimeout(e, 0);
function KE() {
    let e = []
      , t = 0
      , n = a => {
        a()
    }
      , r = a => {
        a()
    }
      , i = HE;
    const o = a => {
        t ? e.push(a) : i( () => {
            n(a)
        }
        )
    }
      , s = () => {
        const a = e;
        e = [],
        a.length && i( () => {
            r( () => {
                a.forEach(l => {
                    n(l)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: a => {
            let l;
            t++;
            try {
                l = a()
            } finally {
                t--,
                t || s()
            }
            return l
        }
        ,
        batchCalls: a => (...l) => {
            o( () => {
                a(...l)
            }
            )
        }
        ,
        schedule: o,
        setNotifyFunction: a => {
            n = a
        }
        ,
        setBatchNotifyFunction: a => {
            r = a
        }
        ,
        setScheduler: a => {
            i = a
        }
    }
}
var Be = KE(), Cr, hg, Bv = (hg = class {
    constructor() {
        J(this, Cr)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        OE(this.gcTime) && G(this, Cr, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (hl ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        M(this, Cr) && (clearTimeout(M(this, Cr)),
        G(this, Cr, void 0))
    }
}
,
Cr = new WeakMap,
hg), Ti, Tr, ht, br, Ie, es, Pr, Nt, on, pg, GE = (pg = class extends Bv {
    constructor(t) {
        super();
        J(this, Nt);
        J(this, Ti);
        J(this, Tr);
        J(this, ht);
        J(this, br);
        J(this, Ie);
        J(this, es);
        J(this, Pr);
        G(this, Pr, !1),
        G(this, es, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        G(this, br, t.client),
        G(this, ht, M(this, br).getQueryCache()),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        G(this, Ti, YE(this.options)),
        this.state = t.state ?? M(this, Ti),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = M(this, Ie)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...M(this, es),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && M(this, ht).remove(this)
    }
    setData(t, n) {
        const r = FE(this.state.data, t, this.options);
        return Le(this, Nt, on).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        Le(this, Nt, on).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, i;
        const n = (r = M(this, Ie)) == null ? void 0 : r.promise;
        return (i = M(this, Ie)) == null || i.cancel(t),
        n ? n.then(Mt).catch(Mt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(M(this, Ti))
    }
    isActive() {
        return this.observers.some(t => IE(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === rf || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(t => Sc(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t=0) {
        return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !jE(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = M(this, Ie)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = M(this, Ie)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        M(this, ht).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (M(this, Ie) && (M(this, Pr) ? M(this, Ie).cancel({
            revert: !0
        }) : M(this, Ie).cancelRetry()),
        this.scheduleGc()),
        M(this, ht).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || Le(this, Nt, on).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var u, c, d;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (M(this, Ie))
                return M(this, Ie).continueRetry(),
                M(this, Ie).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const f = this.observers.find(h => h.options.queryFn);
            f && this.setOptions(f.options)
        }
        const r = new AbortController
          , i = f => {
            Object.defineProperty(f, "signal", {
                enumerable: !0,
                get: () => (G(this, Pr, !0),
                r.signal)
            })
        }
          , o = () => {
            const f = Iv(this.options, n)
              , v = ( () => {
                const g = {
                    client: M(this, br),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return i(g),
                g
            }
            )();
            return G(this, Pr, !1),
            this.options.persister ? this.options.persister(f, v, this) : f(v)
        }
          , a = ( () => {
            const f = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: M(this, br),
                state: this.state,
                fetchFn: o
            };
            return i(f),
            f
        }
        )();
        (u = this.options.behavior) == null || u.onFetch(a, this),
        G(this, Tr, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = a.fetchOptions) == null ? void 0 : c.meta)) && Le(this, Nt, on).call(this, {
            type: "fetch",
            meta: (d = a.fetchOptions) == null ? void 0 : d.meta
        });
        const l = f => {
            var h, v, g, x;
            su(f) && f.silent || Le(this, Nt, on).call(this, {
                type: "error",
                error: f
            }),
            su(f) || ((v = (h = M(this, ht).config).onError) == null || v.call(h, f, this),
            (x = (g = M(this, ht).config).onSettled) == null || x.call(g, this.state.data, f, this)),
            this.scheduleGc()
        }
        ;
        return G(this, Ie, zv({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: a.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: f => {
                var h, v, g, x;
                if (f === void 0) {
                    l(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(f)
                } catch (m) {
                    l(m);
                    return
                }
                (v = (h = M(this, ht).config).onSuccess) == null || v.call(h, f, this),
                (x = (g = M(this, ht).config).onSettled) == null || x.call(g, f, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: l,
            onFail: (f, h) => {
                Le(this, Nt, on).call(this, {
                    type: "failed",
                    failureCount: f,
                    error: h
                })
            }
            ,
            onPause: () => {
                Le(this, Nt, on).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                Le(this, Nt, on).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: a.options.retry,
            retryDelay: a.options.retryDelay,
            networkMode: a.options.networkMode,
            canRun: () => !0
        })),
        M(this, Ie).start()
    }
}
,
Ti = new WeakMap,
Tr = new WeakMap,
ht = new WeakMap,
br = new WeakMap,
Ie = new WeakMap,
es = new WeakMap,
Pr = new WeakMap,
Nt = new WeakSet,
on = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...QE(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return G(this, Tr, void 0),
            {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const i = t.error;
            return su(i) && i.revert && M(this, Tr) ? {
                ...M(this, Tr),
                fetchStatus: "idle"
            } : {
                ...r,
                error: i,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: i,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    Be.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        M(this, ht).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
pg);
function QE(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Fv(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function YE(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Ht, mg, XE = (mg = class extends fl {
    constructor(t={}) {
        super();
        J(this, Ht);
        this.config = t,
        G(this, Ht, new Map)
    }
    build(t, n, r) {
        const i = n.queryKey
          , o = n.queryHash ?? nf(i, n);
        let s = this.get(o);
        return s || (s = new GE({
            client: t,
            queryKey: i,
            queryHash: o,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(i)
        }),
        this.add(s)),
        s
    }
    add(t) {
        M(this, Ht).has(t.queryHash) || (M(this, Ht).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = M(this, Ht).get(t.queryHash);
        n && (t.destroy(),
        n === t && M(this, Ht).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        Be.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return M(this, Ht).get(t)
    }
    getAll() {
        return [...M(this, Ht).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => dp(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => dp(t, r)) : n
    }
    notify(t) {
        Be.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        Be.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        Be.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
Ht = new WeakMap,
mg), Kt, _e, kr, Gt, Rn, gg, qE = (gg = class extends Bv {
    constructor(t) {
        super();
        J(this, Gt);
        J(this, Kt);
        J(this, _e);
        J(this, kr);
        this.mutationId = t.mutationId,
        G(this, _e, t.mutationCache),
        G(this, Kt, []),
        this.state = t.state || ZE(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        M(this, Kt).includes(t) || (M(this, Kt).push(t),
        this.clearGcTimeout(),
        M(this, _e).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        G(this, Kt, M(this, Kt).filter(n => n !== t)),
        this.scheduleGc(),
        M(this, _e).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        M(this, Kt).length || (this.state.status === "pending" ? this.scheduleGc() : M(this, _e).remove(this))
    }
    continue() {
        var t;
        return ((t = M(this, kr)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var o, s, a, l, u, c, d, f, h, v, g, x, m, p, y, S, C, T, b, k;
        const n = () => {
            Le(this, Gt, Rn).call(this, {
                type: "continue"
            })
        }
        ;
        G(this, kr, zv({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (D, R) => {
                Le(this, Gt, Rn).call(this, {
                    type: "failed",
                    failureCount: D,
                    error: R
                })
            }
            ,
            onPause: () => {
                Le(this, Gt, Rn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => M(this, _e).canRun(this)
        }));
        const r = this.state.status === "pending"
          , i = !M(this, kr).canStart();
        try {
            if (r)
                n();
            else {
                Le(this, Gt, Rn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: i
                }),
                await ((s = (o = M(this, _e).config).onMutate) == null ? void 0 : s.call(o, t, this));
                const R = await ((l = (a = this.options).onMutate) == null ? void 0 : l.call(a, t));
                R !== this.state.context && Le(this, Gt, Rn).call(this, {
                    type: "pending",
                    context: R,
                    variables: t,
                    isPaused: i
                })
            }
            const D = await M(this, kr).start();
            return await ((c = (u = M(this, _e).config).onSuccess) == null ? void 0 : c.call(u, D, t, this.state.context, this)),
            await ((f = (d = this.options).onSuccess) == null ? void 0 : f.call(d, D, t, this.state.context)),
            await ((v = (h = M(this, _e).config).onSettled) == null ? void 0 : v.call(h, D, null, this.state.variables, this.state.context, this)),
            await ((x = (g = this.options).onSettled) == null ? void 0 : x.call(g, D, null, t, this.state.context)),
            Le(this, Gt, Rn).call(this, {
                type: "success",
                data: D
            }),
            D
        } catch (D) {
            try {
                throw await ((p = (m = M(this, _e).config).onError) == null ? void 0 : p.call(m, D, t, this.state.context, this)),
                await ((S = (y = this.options).onError) == null ? void 0 : S.call(y, D, t, this.state.context)),
                await ((T = (C = M(this, _e).config).onSettled) == null ? void 0 : T.call(C, void 0, D, this.state.variables, this.state.context, this)),
                await ((k = (b = this.options).onSettled) == null ? void 0 : k.call(b, void 0, D, t, this.state.context)),
                D
            } finally {
                Le(this, Gt, Rn).call(this, {
                    type: "error",
                    error: D
                })
            }
        } finally {
            M(this, _e).runNext(this)
        }
    }
}
,
Kt = new WeakMap,
_e = new WeakMap,
kr = new WeakMap,
Gt = new WeakSet,
Rn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    Be.batch( () => {
        M(this, Kt).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        M(this, _e).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
gg);
function ZE() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var ln, Dt, ts, yg, JE = (yg = class extends fl {
    constructor(t={}) {
        super();
        J(this, ln);
        J(this, Dt);
        J(this, ts);
        this.config = t,
        G(this, ln, new Set),
        G(this, Dt, new Map),
        G(this, ts, 0)
    }
    build(t, n, r) {
        const i = new qE({
            mutationCache: this,
            mutationId: ++ys(this, ts)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(i),
        i
    }
    add(t) {
        M(this, ln).add(t);
        const n = js(t);
        if (typeof n == "string") {
            const r = M(this, Dt).get(n);
            r ? r.push(t) : M(this, Dt).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (M(this, ln).delete(t)) {
            const n = js(t);
            if (typeof n == "string") {
                const r = M(this, Dt).get(n);
                if (r)
                    if (r.length > 1) {
                        const i = r.indexOf(t);
                        i !== -1 && r.splice(i, 1)
                    } else
                        r[0] === t && M(this, Dt).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = js(t);
        if (typeof n == "string") {
            const r = M(this, Dt).get(n)
              , i = r == null ? void 0 : r.find(o => o.state.status === "pending");
            return !i || i === t
        } else
            return !0
    }
    runNext(t) {
        var r;
        const n = js(t);
        if (typeof n == "string") {
            const i = (r = M(this, Dt).get(n)) == null ? void 0 : r.find(o => o !== t && o.state.isPaused);
            return (i == null ? void 0 : i.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        Be.batch( () => {
            M(this, ln).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }
            ),
            M(this, ln).clear(),
            M(this, Dt).clear()
        }
        )
    }
    getAll() {
        return Array.from(M(this, ln))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => fp(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => fp(t, n))
    }
    notify(t) {
        Be.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Be.batch( () => Promise.all(t.map(n => n.continue().catch(Mt))))
    }
}
,
ln = new WeakMap,
Dt = new WeakMap,
ts = new WeakMap,
yg);
function js(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}
function mp(e) {
    return {
        onFetch: (t, n) => {
            var c, d, f, h, v;
            const r = t.options
              , i = (f = (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : f.direction
              , o = ((h = t.state.data) == null ? void 0 : h.pages) || []
              , s = ((v = t.state.data) == null ? void 0 : v.pageParams) || [];
            let a = {
                pages: [],
                pageParams: []
            }
              , l = 0;
            const u = async () => {
                let g = !1;
                const x = y => {
                    Object.defineProperty(y, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? g = !0 : t.signal.addEventListener("abort", () => {
                            g = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , m = Iv(t.options, t.fetchOptions)
                  , p = async (y, S, C) => {
                    if (g)
                        return Promise.reject();
                    if (S == null && y.pages.length)
                        return Promise.resolve(y);
                    const b = ( () => {
                        const V = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: S,
                            direction: C ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        return x(V),
                        V
                    }
                    )()
                      , k = await m(b)
                      , {maxPages: D} = t.options
                      , R = C ? zE : _E;
                    return {
                        pages: R(y.pages, k, D),
                        pageParams: R(y.pageParams, S, D)
                    }
                }
                ;
                if (i && o.length) {
                    const y = i === "backward"
                      , S = y ? eC : gp
                      , C = {
                        pages: o,
                        pageParams: s
                    }
                      , T = S(r, C);
                    a = await p(C, T, y)
                } else {
                    const y = e ?? o.length;
                    do {
                        const S = l === 0 ? s[0] ?? r.initialPageParam : gp(r, a);
                        if (l > 0 && S == null)
                            break;
                        a = await p(a, S),
                        l++
                    } while (l < y)
                }
                return a
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var g, x;
                return (x = (g = t.options).persister) == null ? void 0 : x.call(g, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function gp(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function eC(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var me, Vn, Fn, bi, Pi, _n, ki, Ri, vg, tC = (vg = class {
    constructor(e={}) {
        J(this, me);
        J(this, Vn);
        J(this, Fn);
        J(this, bi);
        J(this, Pi);
        J(this, _n);
        J(this, ki);
        J(this, Ri);
        G(this, me, e.queryCache || new XE),
        G(this, Vn, e.mutationCache || new JE),
        G(this, Fn, e.defaultOptions || {}),
        G(this, bi, new Map),
        G(this, Pi, new Map),
        G(this, _n, 0)
    }
    mount() {
        ys(this, _n)._++,
        M(this, _n) === 1 && (G(this, ki, Vv.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            M(this, me).onFocus())
        }
        )),
        G(this, Ri, ja.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            M(this, me).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        ys(this, _n)._--,
        M(this, _n) === 0 && ((e = M(this, ki)) == null || e.call(this),
        G(this, ki, void 0),
        (t = M(this, Ri)) == null || t.call(this),
        G(this, Ri, void 0))
    }
    isFetching(e) {
        return M(this, me).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return M(this, Vn).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = M(this, me).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.defaultQueryOptions(e)
          , n = M(this, me).build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(Sc(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return M(this, me).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , i = M(this, me).get(r.queryHash)
          , o = i == null ? void 0 : i.state.data
          , s = LE(t, o);
        if (s !== void 0)
            return M(this, me).build(this, r).setData(s, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return Be.batch( () => M(this, me).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = M(this, me).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = M(this, me);
        Be.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = M(this, me);
        return Be.batch( () => (n.findAll(e).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = Be.batch( () => M(this, me).findAll(e).map(i => i.cancel(n)));
        return Promise.all(r).then(Mt).catch(Mt)
    }
    invalidateQueries(e, t={}) {
        return Be.batch( () => (M(this, me).findAll(e).forEach(n => {
            n.invalidate()
        }
        ),
        (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
        }, t)))
    }
    refetchQueries(e, t={}) {
        const n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = Be.batch( () => M(this, me).findAll(e).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
            let o = i.fetch(void 0, n);
            return n.throwOnError || (o = o.catch(Mt)),
            i.state.fetchStatus === "paused" ? Promise.resolve() : o
        }
        ));
        return Promise.all(r).then(Mt)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = M(this, me).build(this, t);
        return n.isStaleByTime(Sc(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(Mt).catch(Mt)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = mp(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(Mt).catch(Mt)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = mp(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return ja.isOnline() ? M(this, Vn).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return M(this, me)
    }
    getMutationCache() {
        return M(this, Vn)
    }
    getDefaultOptions() {
        return M(this, Fn)
    }
    setDefaultOptions(e) {
        G(this, Fn, e)
    }
    setQueryDefaults(e, t) {
        M(this, bi).set(Ko(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...M(this, bi).values()]
          , n = {};
        return t.forEach(r => {
            Go(e, r.queryKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        M(this, Pi).set(Ko(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...M(this, Pi).values()]
          , n = {};
        return t.forEach(r => {
            Go(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...M(this, Fn).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = nf(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.queryFn === rf && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...M(this, Fn).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        M(this, me).clear(),
        M(this, Vn).clear()
    }
}
,
me = new WeakMap,
Vn = new WeakMap,
Fn = new WeakMap,
bi = new WeakMap,
Pi = new WeakMap,
_n = new WeakMap,
ki = new WeakMap,
Ri = new WeakMap,
vg), nC = w.createContext(void 0), rC = ({client: e, children: t}) => (w.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
E.jsx(nC.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ia() {
    return Ia = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Ia.apply(this, arguments)
}
var $n;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)($n || ($n = {}));
const yp = "popstate";
function iC(e) {
    e === void 0 && (e = {});
    function t(r, i) {
        let {pathname: o, search: s, hash: a} = r.location;
        return Cc("", {
            pathname: o,
            search: s,
            hash: a
        }, i.state && i.state.usr || null, i.state && i.state.key || "default")
    }
    function n(r, i) {
        return typeof i == "string" ? i : Uv(i)
    }
    return sC(t, n, null, e)
}
function nt(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function $v(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function oC() {
    return Math.random().toString(36).substr(2, 8)
}
function vp(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function Cc(e, t, n, r) {
    return n === void 0 && (n = null),
    Ia({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? pl(t) : t, {
        state: n,
        key: t && t.key || r || oC()
    })
}
function Uv(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function pl(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function sC(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: i=document.defaultView, v5Compat: o=!1} = r
      , s = i.history
      , a = $n.Pop
      , l = null
      , u = c();
    u == null && (u = 0,
    s.replaceState(Ia({}, s.state, {
        idx: u
    }), ""));
    function c() {
        return (s.state || {
            idx: null
        }).idx
    }
    function d() {
        a = $n.Pop;
        let x = c()
          , m = x == null ? null : x - u;
        u = x,
        l && l({
            action: a,
            location: g.location,
            delta: m
        })
    }
    function f(x, m) {
        a = $n.Push;
        let p = Cc(g.location, x, m);
        u = c() + 1;
        let y = vp(p, u)
          , S = g.createHref(p);
        try {
            s.pushState(y, "", S)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError")
                throw C;
            i.location.assign(S)
        }
        o && l && l({
            action: a,
            location: g.location,
            delta: 1
        })
    }
    function h(x, m) {
        a = $n.Replace;
        let p = Cc(g.location, x, m);
        u = c();
        let y = vp(p, u)
          , S = g.createHref(p);
        s.replaceState(y, "", S),
        o && l && l({
            action: a,
            location: g.location,
            delta: 0
        })
    }
    function v(x) {
        let m = i.location.origin !== "null" ? i.location.origin : i.location.href
          , p = typeof x == "string" ? x : Uv(x);
        return p = p.replace(/ $/, "%20"),
        nt(m, "No window.location.(origin|href) available to create URL for href: " + p),
        new URL(p,m)
    }
    let g = {
        get action() {
            return a
        },
        get location() {
            return e(i, s)
        },
        listen(x) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return i.addEventListener(yp, d),
            l = x,
            () => {
                i.removeEventListener(yp, d),
                l = null
            }
        },
        createHref(x) {
            return t(i, x)
        },
        createURL: v,
        encodeLocation(x) {
            let m = v(x);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: f,
        replace: h,
        go(x) {
            return s.go(x)
        }
    };
    return g
}
var xp;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(xp || (xp = {}));
function aC(e, t, n) {
    return n === void 0 && (n = "/"),
    lC(e, t, n, !1)
}
function lC(e, t, n, r) {
    let i = typeof t == "string" ? pl(t) : t
      , o = Kv(i.pathname || "/", n);
    if (o == null)
        return null;
    let s = Wv(e);
    uC(s);
    let a = null;
    for (let l = 0; a == null && l < s.length; ++l) {
        let u = wC(o);
        a = vC(s[l], u, r)
    }
    return a
}
function Wv(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let i = (o, s, a) => {
        let l = {
            relativePath: a === void 0 ? o.path || "" : a,
            caseSensitive: o.caseSensitive === !0,
            childrenIndex: s,
            route: o
        };
        l.relativePath.startsWith("/") && (nt(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        l.relativePath = l.relativePath.slice(r.length));
        let u = vi([r, l.relativePath])
          , c = n.concat(l);
        o.children && o.children.length > 0 && (nt(o.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        Wv(o.children, t, c, u)),
        !(o.path == null && !o.index) && t.push({
            path: u,
            score: gC(u, o.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (o, s) => {
        var a;
        if (o.path === "" || !((a = o.path) != null && a.includes("?")))
            i(o, s);
        else
            for (let l of Hv(o.path))
                i(o, s, l)
    }
    ),
    t
}
function Hv(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , i = n.endsWith("?")
      , o = n.replace(/\?$/, "");
    if (r.length === 0)
        return i ? [o, ""] : [o];
    let s = Hv(r.join("/"))
      , a = [];
    return a.push(...s.map(l => l === "" ? o : [o, l].join("/"))),
    i && a.push(...s),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function uC(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : yC(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const cC = /^:[\w-]+$/
  , dC = 3
  , fC = 2
  , hC = 1
  , pC = 10
  , mC = -2
  , wp = e => e === "*";
function gC(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(wp) && (r += mC),
    t && (r += fC),
    n.filter(i => !wp(i)).reduce( (i, o) => i + (cC.test(o) ? dC : o === "" ? hC : pC), r)
}
function yC(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, i) => r === t[i]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function vC(e, t, n) {
    let {routesMeta: r} = e
      , i = {}
      , o = "/"
      , s = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a]
          , u = a === r.length - 1
          , c = o === "/" ? t : t.slice(o.length) || "/"
          , d = Sp({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: u
        }, c)
          , f = l.route;
        if (!d && u && n && !r[r.length - 1].route.index && (d = Sp({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: !1
        }, c)),
        !d)
            return null;
        Object.assign(i, d.params),
        s.push({
            params: i,
            pathname: vi([o, d.pathname]),
            pathnameBase: SC(vi([o, d.pathnameBase])),
            route: f
        }),
        d.pathnameBase !== "/" && (o = vi([o, d.pathnameBase]))
    }
    return s
}
function Sp(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = xC(e.path, e.caseSensitive, e.end)
      , i = t.match(n);
    if (!i)
        return null;
    let o = i[0]
      , s = o.replace(/(.)\/+$/, "$1")
      , a = i.slice(1);
    return {
        params: r.reduce( (u, c, d) => {
            let {paramName: f, isOptional: h} = c;
            if (f === "*") {
                let g = a[d] || "";
                s = o.slice(0, o.length - g.length).replace(/(.)\/+$/, "$1")
            }
            const v = a[d];
            return h && !v ? u[f] = void 0 : u[f] = (v || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: o,
        pathnameBase: s,
        pattern: e
    }
}
function xC(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    $v(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (s, a, l) => (r.push({
        paramName: a,
        isOptional: l != null
    }),
    l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"),
    [new RegExp(i,t ? void 0 : "i"), r]
}
function wC(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return $v(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function Kv(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const vi = e => e.join("/").replace(/\/\/+/g, "/")
  , SC = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function EC(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const Gv = ["post", "put", "patch", "delete"];
new Set(Gv);
const CC = ["get", ...Gv];
new Set(CC);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Va() {
    return Va = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Va.apply(this, arguments)
}
const TC = w.createContext(null)
  , bC = w.createContext(null)
  , Qv = w.createContext(null)
  , ml = w.createContext(null)
  , gl = w.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , Yv = w.createContext(null);
function of() {
    return w.useContext(ml) != null
}
function Xv() {
    return of() || nt(!1),
    w.useContext(ml).location
}
function PC(e, t) {
    return kC(e, t)
}
function kC(e, t, n, r) {
    of() || nt(!1);
    let {navigator: i} = w.useContext(Qv)
      , {matches: o} = w.useContext(gl)
      , s = o[o.length - 1]
      , a = s ? s.params : {};
    s && s.pathname;
    let l = s ? s.pathnameBase : "/";
    s && s.route;
    let u = Xv(), c;
    if (t) {
        var d;
        let x = typeof t == "string" ? pl(t) : t;
        l === "/" || (d = x.pathname) != null && d.startsWith(l) || nt(!1),
        c = x
    } else
        c = u;
    let f = c.pathname || "/"
      , h = f;
    if (l !== "/") {
        let x = l.replace(/^\//, "").split("/");
        h = "/" + f.replace(/^\//, "").split("/").slice(x.length).join("/")
    }
    let v = aC(e, {
        pathname: h
    })
      , g = DC(v && v.map(x => Object.assign({}, x, {
        params: Object.assign({}, a, x.params),
        pathname: vi([l, i.encodeLocation ? i.encodeLocation(x.pathname).pathname : x.pathname]),
        pathnameBase: x.pathnameBase === "/" ? l : vi([l, i.encodeLocation ? i.encodeLocation(x.pathnameBase).pathname : x.pathnameBase])
    })), o, n, r);
    return t && g ? w.createElement(ml.Provider, {
        value: {
            location: Va({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: $n.Pop
        }
    }, g) : g
}
function RC() {
    let e = IC()
      , t = EC(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , i = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return w.createElement(w.Fragment, null, w.createElement("h2", null, "Unexpected Application Error!"), w.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? w.createElement("pre", {
        style: i
    }, n) : null, null)
}
const AC = w.createElement(RC, null);
class MC extends w.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? w.createElement(gl.Provider, {
            value: this.props.routeContext
        }, w.createElement(Yv.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function NC(e) {
    let {routeContext: t, match: n, children: r} = e
      , i = w.useContext(TC);
    return i && i.static && i.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = n.route.id),
    w.createElement(gl.Provider, {
        value: t
    }, r)
}
function DC(e, t, n, r) {
    var i;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var o;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((o = r) != null && o.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let s = e
      , a = (i = n) == null ? void 0 : i.errors;
    if (a != null) {
        let c = s.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        c >= 0 || nt(!1),
        s = s.slice(0, Math.min(s.length, c + 1))
    }
    let l = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < s.length; c++) {
            let d = s[c];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = c),
            d.route.id) {
                let {loaderData: f, errors: h} = n
                  , v = d.route.loader && f[d.route.id] === void 0 && (!h || h[d.route.id] === void 0);
                if (d.route.lazy || v) {
                    l = !0,
                    u >= 0 ? s = s.slice(0, u + 1) : s = [s[0]];
                    break
                }
            }
        }
    return s.reduceRight( (c, d, f) => {
        let h, v = !1, g = null, x = null;
        n && (h = a && d.route.id ? a[d.route.id] : void 0,
        g = d.route.errorElement || AC,
        l && (u < 0 && f === 0 ? (v = !0,
        x = null) : u === f && (v = !0,
        x = d.route.hydrateFallbackElement || null)));
        let m = t.concat(s.slice(0, f + 1))
          , p = () => {
            let y;
            return h ? y = g : v ? y = x : d.route.Component ? y = w.createElement(d.route.Component, null) : d.route.element ? y = d.route.element : y = c,
            w.createElement(NC, {
                match: d,
                routeContext: {
                    outlet: c,
                    matches: m,
                    isDataRoute: n != null
                },
                children: y
            })
        }
        ;
        return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? w.createElement(MC, {
            location: n.location,
            revalidation: n.revalidation,
            component: g,
            error: h,
            children: p(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : p()
    }
    , null)
}
var Tc = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(Tc || {});
function LC(e) {
    let t = w.useContext(bC);
    return t || nt(!1),
    t
}
function OC(e) {
    let t = w.useContext(gl);
    return t || nt(!1),
    t
}
function jC(e) {
    let t = OC()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || nt(!1),
    n.route.id
}
function IC() {
    var e;
    let t = w.useContext(Yv)
      , n = LC(Tc.UseRouteError)
      , r = jC(Tc.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function VC(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function bc(e) {
    nt(!1)
}
function FC(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: i=$n.Pop, navigator: o, static: s=!1, future: a} = e;
    of() && nt(!1);
    let l = t.replace(/^\/*/, "/")
      , u = w.useMemo( () => ({
        basename: l,
        navigator: o,
        static: s,
        future: Va({
            v7_relativeSplatPath: !1
        }, a)
    }), [l, a, o, s]);
    typeof r == "string" && (r = pl(r));
    let {pathname: c="/", search: d="", hash: f="", state: h=null, key: v="default"} = r
      , g = w.useMemo( () => {
        let x = Kv(c, l);
        return x == null ? null : {
            location: {
                pathname: x,
                search: d,
                hash: f,
                state: h,
                key: v
            },
            navigationType: i
        }
    }
    , [l, c, d, f, h, v, i]);
    return g == null ? null : w.createElement(Qv.Provider, {
        value: u
    }, w.createElement(ml.Provider, {
        children: n,
        value: g
    }))
}
function _C(e) {
    let {children: t, location: n} = e;
    return PC(Pc(t), n)
}
new Promise( () => {}
);
function Pc(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return w.Children.forEach(e, (r, i) => {
        if (!w.isValidElement(r))
            return;
        let o = [...t, i];
        if (r.type === w.Fragment) {
            n.push.apply(n, Pc(r.props.children, o));
            return
        }
        r.type !== bc && nt(!1),
        !r.props.index || !r.props.children || nt(!1);
        let s = {
            id: r.props.id || o.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (s.children = Pc(r.props.children, o)),
        n.push(s)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const zC = "6";
try {
    window.__reactRouterVersion = zC
} catch {}
const BC = "startTransition"
  , Ep = Mg[BC];
function $C(e) {
    let {basename: t, children: n, future: r, window: i} = e
      , o = w.useRef();
    o.current == null && (o.current = iC({
        window: i,
        v5Compat: !0
    }));
    let s = o.current
      , [a,l] = w.useState({
        action: s.action,
        location: s.location
    })
      , {v7_startTransition: u} = r || {}
      , c = w.useCallback(d => {
        u && Ep ? Ep( () => l(d)) : l(d)
    }
    , [l, u]);
    return w.useLayoutEffect( () => s.listen(c), [s, c]),
    w.useEffect( () => VC(r), [r]),
    w.createElement(FC, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: s,
        future: r
    })
}
var Cp;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(Cp || (Cp = {}));
var Tp;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(Tp || (Tp = {}));
var bp = ["light", "dark"]
  , UC = "(prefers-color-scheme: dark)"
  , WC = w.createContext(void 0)
  , HC = {
    setTheme: e => {}
    ,
    themes: []
}
  , KC = () => {
    var e;
    return (e = w.useContext(WC)) != null ? e : HC
}
;
w.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: i, defaultTheme: o, value: s, attrs: a, nonce: l}) => {
    let u = o === "system"
      , c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${a.map(v => `'${v}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , d = i ? bp.includes(o) && o ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${o}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , f = (v, g=!1, x=!0) => {
        let m = s ? s[v] : v
          , p = g ? v + "|| ''" : `'${m}'`
          , y = "";
        return i && x && !g && bp.includes(v) && (y += `d.style.colorScheme = '${v}';`),
        n === "class" ? g || m ? y += `c.add(${p})` : y += "null" : m && (y += `d[s](n,${p})`),
        y
    }
      , h = e ? `!function(){${c}${f(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${UC}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f("dark")}}else{${f("light")}}}else if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${f(s ? "x[e]" : "e", !0)}}${u ? "" : "else{" + f(o, !1, !1) + "}"}${d}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${f(s ? "x[e]" : "e", !0)}}else{${f(o, !1, !1)};}${d}}catch(t){}}();`;
    return w.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: h
        }
    })
}
);
var GC = e => {
    switch (e) {
    case "success":
        return XC;
    case "info":
        return ZC;
    case "warning":
        return qC;
    case "error":
        return JC;
    default:
        return null
    }
}
  , QC = Array(12).fill(0)
  , YC = ({visible: e, className: t}) => L.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, L.createElement("div", {
    className: "sonner-spinner"
}, QC.map( (n, r) => L.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , XC = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , qC = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , ZC = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , JC = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, L.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , eT = L.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, L.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), L.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , tT = () => {
    let[e,t] = L.useState(document.hidden);
    return L.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , kc = 1
  , nT = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , i = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : kc++
              , o = this.toasts.find(a => a.id === i)
              , s = e.dismissible === void 0 ? !0 : e.dismissible;
            return this.dismissedToasts.has(i) && this.dismissedToasts.delete(i),
            o ? this.toasts = this.toasts.map(a => a.id === i ? (this.publish({
                ...a,
                ...e,
                id: i,
                title: n
            }),
            {
                ...a,
                ...e,
                id: i,
                dismissible: s,
                title: n
            }) : a) : this.addToast({
                title: n,
                ...r,
                dismissible: s,
                id: i
            }),
            i
        }
        ,
        this.dismiss = e => (this.dismissedToasts.add(e),
        e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e(), i = n !== void 0, o, s = r.then(async l => {
                if (o = ["resolve", l],
                L.isValidElement(l))
                    i = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: l
                    });
                else if (iT(l) && !l.ok) {
                    i = !1;
                    let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error
                      , c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                } else if (t.success !== void 0) {
                    i = !1;
                    let u = typeof t.success == "function" ? await t.success(l) : t.success
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: u,
                        description: c
                    })
                }
            }
            ).catch(async l => {
                if (o = ["reject", l],
                t.error !== void 0) {
                    i = !1;
                    let u = typeof t.error == "function" ? await t.error(l) : t.error
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                }
            }
            ).finally( () => {
                var l;
                i && (this.dismiss(n),
                n = void 0),
                (l = t.finally) == null || l.call(t)
            }
            ), a = () => new Promise( (l, u) => s.then( () => o[0] === "reject" ? u(o[1]) : l(o[1])).catch(u));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: a
            } : Object.assign(n, {
                unwrap: a
            })
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || kc++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
  , Ye = new nT
  , rT = (e, t) => {
    let n = (t == null ? void 0 : t.id) || kc++;
    return Ye.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , iT = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , oT = rT
  , sT = () => Ye.toasts
  , aT = () => Ye.getActiveToasts();
Object.assign(oT, {
    success: Ye.success,
    info: Ye.info,
    warning: Ye.warning,
    error: Ye.error,
    custom: Ye.custom,
    message: Ye.message,
    promise: Ye.promise,
    dismiss: Ye.dismiss,
    loading: Ye.loading
}, {
    getHistory: sT,
    getToasts: aT
});
function lT(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
lT(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Is(e) {
    return e.label !== void 0
}
var uT = 3
  , cT = "32px"
  , dT = "16px"
  , Pp = 4e3
  , fT = 356
  , hT = 14
  , pT = 20
  , mT = 200;
function Pt(...e) {
    return e.filter(Boolean).join(" ")
}
function gT(e) {
    let[t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
var yT = e => {
    var t, n, r, i, o, s, a, l, u, c, d;
    let {invert: f, toast: h, unstyled: v, interacting: g, setHeights: x, visibleToasts: m, heights: p, index: y, toasts: S, expanded: C, removeToast: T, defaultRichColors: b, closeButton: k, style: D, cancelButtonStyle: R, actionButtonStyle: V, className: j="", descriptionClassName: U="", duration: O, position: W, gap: z, loadingIcon: H, expandByDefault: P, classNames: A, icons: I, closeButtonAriaLabel: $="Close toast", pauseWhenPageIsHidden: B} = e
      , [Y,q] = L.useState(null)
      , [ve,De] = L.useState(null)
      , [ee,Br] = L.useState(!1)
      , [xn,cr] = L.useState(!1)
      , [wn,$r] = L.useState(!1)
      , [Sn,ps] = L.useState(!1)
      , [Al,ms] = L.useState(!1)
      , [Ml,Xi] = L.useState(0)
      , [Ur,Yf] = L.useState(0)
      , qi = L.useRef(h.duration || O || Pp)
      , Xf = L.useRef(null)
      , dr = L.useRef(null)
      , Zw = y === 0
      , Jw = y + 1 <= m
      , ft = h.type
      , Wr = h.dismissible !== !1
      , e1 = h.className || ""
      , t1 = h.descriptionClassName || ""
      , gs = L.useMemo( () => p.findIndex(K => K.toastId === h.id) || 0, [p, h.id])
      , n1 = L.useMemo( () => {
        var K;
        return (K = h.closeButton) != null ? K : k
    }
    , [h.closeButton, k])
      , qf = L.useMemo( () => h.duration || O || Pp, [h.duration, O])
      , Nl = L.useRef(0)
      , Hr = L.useRef(0)
      , Zf = L.useRef(0)
      , Kr = L.useRef(null)
      , [r1,i1] = W.split("-")
      , Jf = L.useMemo( () => p.reduce( (K, ne, le) => le >= gs ? K : K + ne.height, 0), [p, gs])
      , eh = tT()
      , o1 = h.invert || f
      , Dl = ft === "loading";
    Hr.current = L.useMemo( () => gs * z + Jf, [gs, Jf]),
    L.useEffect( () => {
        qi.current = qf
    }
    , [qf]),
    L.useEffect( () => {
        Br(!0)
    }
    , []),
    L.useEffect( () => {
        let K = dr.current;
        if (K) {
            let ne = K.getBoundingClientRect().height;
            return Yf(ne),
            x(le => [{
                toastId: h.id,
                height: ne,
                position: h.position
            }, ...le]),
            () => x(le => le.filter(Et => Et.toastId !== h.id))
        }
    }
    , [x, h.id]),
    L.useLayoutEffect( () => {
        if (!ee)
            return;
        let K = dr.current
          , ne = K.style.height;
        K.style.height = "auto";
        let le = K.getBoundingClientRect().height;
        K.style.height = ne,
        Yf(le),
        x(Et => Et.find(Ct => Ct.toastId === h.id) ? Et.map(Ct => Ct.toastId === h.id ? {
            ...Ct,
            height: le
        } : Ct) : [{
            toastId: h.id,
            height: le,
            position: h.position
        }, ...Et])
    }
    , [ee, h.title, h.description, x, h.id]);
    let En = L.useCallback( () => {
        cr(!0),
        Xi(Hr.current),
        x(K => K.filter(ne => ne.toastId !== h.id)),
        setTimeout( () => {
            T(h)
        }
        , mT)
    }
    , [h, T, x, Hr]);
    L.useEffect( () => {
        if (h.promise && ft === "loading" || h.duration === 1 / 0 || h.type === "loading")
            return;
        let K;
        return C || g || B && eh ? ( () => {
            if (Zf.current < Nl.current) {
                let ne = new Date().getTime() - Nl.current;
                qi.current = qi.current - ne
            }
            Zf.current = new Date().getTime()
        }
        )() : qi.current !== 1 / 0 && (Nl.current = new Date().getTime(),
        K = setTimeout( () => {
            var ne;
            (ne = h.onAutoClose) == null || ne.call(h, h),
            En()
        }
        , qi.current)),
        () => clearTimeout(K)
    }
    , [C, g, h, ft, B, eh, En]),
    L.useEffect( () => {
        h.delete && En()
    }
    , [En, h.delete]);
    function s1() {
        var K, ne, le;
        return I != null && I.loading ? L.createElement("div", {
            className: Pt(A == null ? void 0 : A.loader, (K = h == null ? void 0 : h.classNames) == null ? void 0 : K.loader, "sonner-loader"),
            "data-visible": ft === "loading"
        }, I.loading) : H ? L.createElement("div", {
            className: Pt(A == null ? void 0 : A.loader, (ne = h == null ? void 0 : h.classNames) == null ? void 0 : ne.loader, "sonner-loader"),
            "data-visible": ft === "loading"
        }, H) : L.createElement(YC, {
            className: Pt(A == null ? void 0 : A.loader, (le = h == null ? void 0 : h.classNames) == null ? void 0 : le.loader),
            visible: ft === "loading"
        })
    }
    return L.createElement("li", {
        tabIndex: 0,
        ref: dr,
        className: Pt(j, e1, A == null ? void 0 : A.toast, (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast, A == null ? void 0 : A.default, A == null ? void 0 : A[ft], (n = h == null ? void 0 : h.classNames) == null ? void 0 : n[ft]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = h.richColors) != null ? r : b,
        "data-styled": !(h.jsx || h.unstyled || v),
        "data-mounted": ee,
        "data-promise": !!h.promise,
        "data-swiped": Al,
        "data-removed": xn,
        "data-visible": Jw,
        "data-y-position": r1,
        "data-x-position": i1,
        "data-index": y,
        "data-front": Zw,
        "data-swiping": wn,
        "data-dismissible": Wr,
        "data-type": ft,
        "data-invert": o1,
        "data-swipe-out": Sn,
        "data-swipe-direction": ve,
        "data-expanded": !!(C || P && ee),
        style: {
            "--index": y,
            "--toasts-before": y,
            "--z-index": S.length - y,
            "--offset": `${xn ? Ml : Hr.current}px`,
            "--initial-height": P ? "auto" : `${Ur}px`,
            ...D,
            ...h.style
        },
        onDragEnd: () => {
            $r(!1),
            q(null),
            Kr.current = null
        }
        ,
        onPointerDown: K => {
            Dl || !Wr || (Xf.current = new Date,
            Xi(Hr.current),
            K.target.setPointerCapture(K.pointerId),
            K.target.tagName !== "BUTTON" && ($r(!0),
            Kr.current = {
                x: K.clientX,
                y: K.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var K, ne, le, Et;
            if (Sn || !Wr)
                return;
            Kr.current = null;
            let Ct = Number(((K = dr.current) == null ? void 0 : K.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , Cn = Number(((ne = dr.current) == null ? void 0 : ne.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , fr = new Date().getTime() - ((le = Xf.current) == null ? void 0 : le.getTime())
              , Tt = Y === "x" ? Ct : Cn
              , Tn = Math.abs(Tt) / fr;
            if (Math.abs(Tt) >= pT || Tn > .11) {
                Xi(Hr.current),
                (Et = h.onDismiss) == null || Et.call(h, h),
                De(Y === "x" ? Ct > 0 ? "right" : "left" : Cn > 0 ? "down" : "up"),
                En(),
                ps(!0),
                ms(!1);
                return
            }
            $r(!1),
            q(null)
        }
        ,
        onPointerMove: K => {
            var ne, le, Et, Ct;
            if (!Kr.current || !Wr || ((ne = window.getSelection()) == null ? void 0 : ne.toString().length) > 0)
                return;
            let Cn = K.clientY - Kr.current.y
              , fr = K.clientX - Kr.current.x
              , Tt = (le = e.swipeDirections) != null ? le : gT(W);
            !Y && (Math.abs(fr) > 1 || Math.abs(Cn) > 1) && q(Math.abs(fr) > Math.abs(Cn) ? "x" : "y");
            let Tn = {
                x: 0,
                y: 0
            };
            Y === "y" ? (Tt.includes("top") || Tt.includes("bottom")) && (Tt.includes("top") && Cn < 0 || Tt.includes("bottom") && Cn > 0) && (Tn.y = Cn) : Y === "x" && (Tt.includes("left") || Tt.includes("right")) && (Tt.includes("left") && fr < 0 || Tt.includes("right") && fr > 0) && (Tn.x = fr),
            (Math.abs(Tn.x) > 0 || Math.abs(Tn.y) > 0) && ms(!0),
            (Et = dr.current) == null || Et.style.setProperty("--swipe-amount-x", `${Tn.x}px`),
            (Ct = dr.current) == null || Ct.style.setProperty("--swipe-amount-y", `${Tn.y}px`)
        }
    }, n1 && !h.jsx ? L.createElement("button", {
        "aria-label": $,
        "data-disabled": Dl,
        "data-close-button": !0,
        onClick: Dl || !Wr ? () => {}
        : () => {
            var K;
            En(),
            (K = h.onDismiss) == null || K.call(h, h)
        }
        ,
        className: Pt(A == null ? void 0 : A.closeButton, (i = h == null ? void 0 : h.classNames) == null ? void 0 : i.closeButton)
    }, (o = I == null ? void 0 : I.close) != null ? o : eT) : null, h.jsx || w.isValidElement(h.title) ? h.jsx ? h.jsx : typeof h.title == "function" ? h.title() : h.title : L.createElement(L.Fragment, null, ft || h.icon || h.promise ? L.createElement("div", {
        "data-icon": "",
        className: Pt(A == null ? void 0 : A.icon, (s = h == null ? void 0 : h.classNames) == null ? void 0 : s.icon)
    }, h.promise || h.type === "loading" && !h.icon ? h.icon || s1() : null, h.type !== "loading" ? h.icon || (I == null ? void 0 : I[ft]) || GC(ft) : null) : null, L.createElement("div", {
        "data-content": "",
        className: Pt(A == null ? void 0 : A.content, (a = h == null ? void 0 : h.classNames) == null ? void 0 : a.content)
    }, L.createElement("div", {
        "data-title": "",
        className: Pt(A == null ? void 0 : A.title, (l = h == null ? void 0 : h.classNames) == null ? void 0 : l.title)
    }, typeof h.title == "function" ? h.title() : h.title), h.description ? L.createElement("div", {
        "data-description": "",
        className: Pt(U, t1, A == null ? void 0 : A.description, (u = h == null ? void 0 : h.classNames) == null ? void 0 : u.description)
    }, typeof h.description == "function" ? h.description() : h.description) : null), w.isValidElement(h.cancel) ? h.cancel : h.cancel && Is(h.cancel) ? L.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: h.cancelButtonStyle || R,
        onClick: K => {
            var ne, le;
            Is(h.cancel) && Wr && ((le = (ne = h.cancel).onClick) == null || le.call(ne, K),
            En())
        }
        ,
        className: Pt(A == null ? void 0 : A.cancelButton, (c = h == null ? void 0 : h.classNames) == null ? void 0 : c.cancelButton)
    }, h.cancel.label) : null, w.isValidElement(h.action) ? h.action : h.action && Is(h.action) ? L.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: h.actionButtonStyle || V,
        onClick: K => {
            var ne, le;
            Is(h.action) && ((le = (ne = h.action).onClick) == null || le.call(ne, K),
            !K.defaultPrevented && En())
        }
        ,
        className: Pt(A == null ? void 0 : A.actionButton, (d = h == null ? void 0 : h.classNames) == null ? void 0 : d.actionButton)
    }, h.action.label) : null))
}
;
function kp() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function vT(e, t) {
    let n = {};
    return [e, t].forEach( (r, i) => {
        let o = i === 1
          , s = o ? "--mobile-offset" : "--offset"
          , a = o ? dT : cT;
        function l(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${s}-${c}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${s}-${u}`] = a : n[`${s}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : l(a)
    }
    ),
    n
}
var xT = w.forwardRef(function(e, t) {
    let {invert: n, position: r="bottom-right", hotkey: i=["altKey", "KeyT"], expand: o, closeButton: s, className: a, offset: l, mobileOffset: u, theme: c="light", richColors: d, duration: f, style: h, visibleToasts: v=uT, toastOptions: g, dir: x=kp(), gap: m=hT, loadingIcon: p, icons: y, containerAriaLabel: S="Notifications", pauseWhenPageIsHidden: C} = e
      , [T,b] = L.useState([])
      , k = L.useMemo( () => Array.from(new Set([r].concat(T.filter(B => B.position).map(B => B.position)))), [T, r])
      , [D,R] = L.useState([])
      , [V,j] = L.useState(!1)
      , [U,O] = L.useState(!1)
      , [W,z] = L.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , H = L.useRef(null)
      , P = i.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , A = L.useRef(null)
      , I = L.useRef(!1)
      , $ = L.useCallback(B => {
        b(Y => {
            var q;
            return (q = Y.find(ve => ve.id === B.id)) != null && q.delete || Ye.dismiss(B.id),
            Y.filter( ({id: ve}) => ve !== B.id)
        }
        )
    }
    , []);
    return L.useEffect( () => Ye.subscribe(B => {
        if (B.dismiss) {
            b(Y => Y.map(q => q.id === B.id ? {
                ...q,
                delete: !0
            } : q));
            return
        }
        setTimeout( () => {
            Lv.flushSync( () => {
                b(Y => {
                    let q = Y.findIndex(ve => ve.id === B.id);
                    return q !== -1 ? [...Y.slice(0, q), {
                        ...Y[q],
                        ...B
                    }, ...Y.slice(q + 1)] : [B, ...Y]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    L.useEffect( () => {
        if (c !== "system") {
            z(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? z("dark") : z("light")),
        typeof window > "u")
            return;
        let B = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            B.addEventListener("change", ({matches: Y}) => {
                z(Y ? "dark" : "light")
            }
            )
        } catch {
            B.addListener( ({matches: q}) => {
                try {
                    z(q ? "dark" : "light")
                } catch (ve) {
                    console.error(ve)
                }
            }
            )
        }
    }
    , [c]),
    L.useEffect( () => {
        T.length <= 1 && j(!1)
    }
    , [T]),
    L.useEffect( () => {
        let B = Y => {
            var q, ve;
            i.every(De => Y[De] || Y.code === De) && (j(!0),
            (q = H.current) == null || q.focus()),
            Y.code === "Escape" && (document.activeElement === H.current || (ve = H.current) != null && ve.contains(document.activeElement)) && j(!1)
        }
        ;
        return document.addEventListener("keydown", B),
        () => document.removeEventListener("keydown", B)
    }
    , [i]),
    L.useEffect( () => {
        if (H.current)
            return () => {
                A.current && (A.current.focus({
                    preventScroll: !0
                }),
                A.current = null,
                I.current = !1)
            }
    }
    , [H.current]),
    L.createElement("section", {
        ref: t,
        "aria-label": `${S} ${P}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, k.map( (B, Y) => {
        var q;
        let[ve,De] = B.split("-");
        return T.length ? L.createElement("ol", {
            key: B,
            dir: x === "auto" ? kp() : x,
            tabIndex: -1,
            ref: H,
            className: a,
            "data-sonner-toaster": !0,
            "data-theme": W,
            "data-y-position": ve,
            "data-lifted": V && T.length > 1 && !o,
            "data-x-position": De,
            style: {
                "--front-toast-height": `${((q = D[0]) == null ? void 0 : q.height) || 0}px`,
                "--width": `${fT}px`,
                "--gap": `${m}px`,
                ...h,
                ...vT(l, u)
            },
            onBlur: ee => {
                I.current && !ee.currentTarget.contains(ee.relatedTarget) && (I.current = !1,
                A.current && (A.current.focus({
                    preventScroll: !0
                }),
                A.current = null))
            }
            ,
            onFocus: ee => {
                ee.target instanceof HTMLElement && ee.target.dataset.dismissible === "false" || I.current || (I.current = !0,
                A.current = ee.relatedTarget)
            }
            ,
            onMouseEnter: () => j(!0),
            onMouseMove: () => j(!0),
            onMouseLeave: () => {
                U || j(!1)
            }
            ,
            onDragEnd: () => j(!1),
            onPointerDown: ee => {
                ee.target instanceof HTMLElement && ee.target.dataset.dismissible === "false" || O(!0)
            }
            ,
            onPointerUp: () => O(!1)
        }, T.filter(ee => !ee.position && Y === 0 || ee.position === B).map( (ee, Br) => {
            var xn, cr;
            return L.createElement(yT, {
                key: ee.id,
                icons: y,
                index: Br,
                toast: ee,
                defaultRichColors: d,
                duration: (xn = g == null ? void 0 : g.duration) != null ? xn : f,
                className: g == null ? void 0 : g.className,
                descriptionClassName: g == null ? void 0 : g.descriptionClassName,
                invert: n,
                visibleToasts: v,
                closeButton: (cr = g == null ? void 0 : g.closeButton) != null ? cr : s,
                interacting: U,
                position: B,
                style: g == null ? void 0 : g.style,
                unstyled: g == null ? void 0 : g.unstyled,
                classNames: g == null ? void 0 : g.classNames,
                cancelButtonStyle: g == null ? void 0 : g.cancelButtonStyle,
                actionButtonStyle: g == null ? void 0 : g.actionButtonStyle,
                removeToast: $,
                toasts: T.filter(wn => wn.position == ee.position),
                heights: D.filter(wn => wn.position == ee.position),
                setHeights: R,
                expandByDefault: o,
                gap: m,
                loadingIcon: p,
                expanded: V,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        }
        )) : null
    }
    ))
});
const wT = ({...e}) => {
    const {theme: t="system"} = KC();
    return E.jsx(xT, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
  , ST = 1
  , ET = 1e6;
let au = 0;
function CT() {
    return au = (au + 1) % Number.MAX_SAFE_INTEGER,
    au.toString()
}
const lu = new Map
  , Rp = e => {
    if (lu.has(e))
        return;
    const t = setTimeout( () => {
        lu.delete(e),
        To({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , ET);
    lu.set(e, t)
}
  , TT = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, ST)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? Rp(n) : e.toasts.forEach(r => {
                Rp(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , na = [];
let ra = {
    toasts: []
};
function To(e) {
    ra = TT(ra, e),
    na.forEach(t => {
        t(ra)
    }
    )
}
function bT({...e}) {
    const t = CT()
      , n = i => To({
        type: "UPDATE_TOAST",
        toast: {
            ...i,
            id: t
        }
    })
      , r = () => To({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return To({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: i => {
                i || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function PT() {
    const [e,t] = w.useState(ra);
    return w.useEffect( () => (na.push(t),
    () => {
        const n = na.indexOf(t);
        n > -1 && na.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: bT,
        dismiss: n => To({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function Ce(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(i) {
        if (e == null || e(i),
        n === !1 || !i.defaultPrevented)
            return t == null ? void 0 : t(i)
    }
}
function Ap(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function qv(...e) {
    return t => {
        let n = !1;
        const r = e.map(i => {
            const o = Ap(i, t);
            return !n && typeof o == "function" && (n = !0),
            o
        }
        );
        if (n)
            return () => {
                for (let i = 0; i < r.length; i++) {
                    const o = r[i];
                    typeof o == "function" ? o() : Ap(e[i], null)
                }
            }
    }
}
function _t(...e) {
    return w.useCallback(qv(...e), e)
}
function yl(e, t=[]) {
    let n = [];
    function r(o, s) {
        const a = w.createContext(s)
          , l = n.length;
        n = [...n, s];
        const u = d => {
            var m;
            const {scope: f, children: h, ...v} = d
              , g = ((m = f == null ? void 0 : f[e]) == null ? void 0 : m[l]) || a
              , x = w.useMemo( () => v, Object.values(v));
            return E.jsx(g.Provider, {
                value: x,
                children: h
            })
        }
        ;
        u.displayName = o + "Provider";
        function c(d, f) {
            var g;
            const h = ((g = f == null ? void 0 : f[e]) == null ? void 0 : g[l]) || a
              , v = w.useContext(h);
            if (v)
                return v;
            if (s !== void 0)
                return s;
            throw new Error(`\`${d}\` must be used within \`${o}\``)
        }
        return [u, c]
    }
    const i = () => {
        const o = n.map(s => w.createContext(s));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || o;
            return w.useMemo( () => ({
                [`__scope${e}`]: {
                    ...a,
                    [e]: l
                }
            }), [a, l])
        }
    }
    ;
    return i.scopeName = e,
    [r, kT(i, ...t)]
}
function kT(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(i => ({
            useScope: i(),
            scopeName: i.scopeName
        }));
        return function(o) {
            const s = r.reduce( (a, {useScope: l, scopeName: u}) => {
                const d = l(o)[`__scope${u}`];
                return {
                    ...a,
                    ...d
                }
            }
            , {});
            return w.useMemo( () => ({
                [`__scope${t.scopeName}`]: s
            }), [s])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function Rc(e) {
    const t = RT(e)
      , n = w.forwardRef( (r, i) => {
        const {children: o, ...s} = r
          , a = w.Children.toArray(o)
          , l = a.find(MT);
        if (l) {
            const u = l.props.children
              , c = a.map(d => d === l ? w.Children.count(u) > 1 ? w.Children.only(null) : w.isValidElement(u) ? u.props.children : null : d);
            return E.jsx(t, {
                ...s,
                ref: i,
                children: w.isValidElement(u) ? w.cloneElement(u, void 0, c) : null
            })
        }
        return E.jsx(t, {
            ...s,
            ref: i,
            children: o
        })
    }
    );
    return n.displayName = `${e}.Slot`,
    n
}
function RT(e) {
    const t = w.forwardRef( (n, r) => {
        const {children: i, ...o} = n;
        if (w.isValidElement(i)) {
            const s = DT(i)
              , a = NT(o, i.props);
            return i.type !== w.Fragment && (a.ref = r ? qv(r, s) : s),
            w.cloneElement(i, a)
        }
        return w.Children.count(i) > 1 ? w.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var Zv = Symbol("radix.slottable");
function AT(e) {
    const t = ({children: n}) => E.jsx(E.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`,
    t.__radixId = Zv,
    t
}
function MT(e) {
    return w.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === Zv
}
function NT(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const i = e[r]
          , o = t[r];
        /^on[A-Z]/.test(r) ? i && o ? n[r] = (...a) => {
            const l = o(...a);
            return i(...a),
            l
        }
        : i && (n[r] = i) : r === "style" ? n[r] = {
            ...i,
            ...o
        } : r === "className" && (n[r] = [i, o].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function DT(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function LT(e) {
    const t = e + "CollectionProvider"
      , [n,r] = yl(t)
      , [i,o] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , s = g => {
        const {scope: x, children: m} = g
          , p = L.useRef(null)
          , y = L.useRef(new Map).current;
        return E.jsx(i, {
            scope: x,
            itemMap: y,
            collectionRef: p,
            children: m
        })
    }
    ;
    s.displayName = t;
    const a = e + "CollectionSlot"
      , l = Rc(a)
      , u = L.forwardRef( (g, x) => {
        const {scope: m, children: p} = g
          , y = o(a, m)
          , S = _t(x, y.collectionRef);
        return E.jsx(l, {
            ref: S,
            children: p
        })
    }
    );
    u.displayName = a;
    const c = e + "CollectionItemSlot"
      , d = "data-radix-collection-item"
      , f = Rc(c)
      , h = L.forwardRef( (g, x) => {
        const {scope: m, children: p, ...y} = g
          , S = L.useRef(null)
          , C = _t(x, S)
          , T = o(c, m);
        return L.useEffect( () => (T.itemMap.set(S, {
            ref: S,
            ...y
        }),
        () => void T.itemMap.delete(S))),
        E.jsx(f, {
            [d]: "",
            ref: C,
            children: p
        })
    }
    );
    h.displayName = c;
    function v(g) {
        const x = o(e + "CollectionConsumer", g);
        return L.useCallback( () => {
            const p = x.collectionRef.current;
            if (!p)
                return [];
            const y = Array.from(p.querySelectorAll(`[${d}]`));
            return Array.from(x.itemMap.values()).sort( (T, b) => y.indexOf(T.ref.current) - y.indexOf(b.ref.current))
        }
        , [x.collectionRef, x.itemMap])
    }
    return [{
        Provider: s,
        Slot: u,
        ItemSlot: h
    }, v, r]
}
var OT = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , rt = OT.reduce( (e, t) => {
    const n = Rc(`Primitive.${t}`)
      , r = w.forwardRef( (i, o) => {
        const {asChild: s, ...a} = i
          , l = s ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        E.jsx(l, {
            ...a,
            ref: o
        })
    }
    );
    return r.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: r
    }
}
, {});
function Jv(e, t) {
    e && as.flushSync( () => e.dispatchEvent(t))
}
function er(e) {
    const t = w.useRef(e);
    return w.useEffect( () => {
        t.current = e
    }
    ),
    w.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function jT(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = er(e);
    w.useEffect( () => {
        const r = i => {
            i.key === "Escape" && n(i)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var IT = "DismissableLayer", Ac = "dismissableLayer.update", VT = "dismissableLayer.pointerDownOutside", FT = "dismissableLayer.focusOutside", Mp, e0 = w.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), sf = w.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: i, onFocusOutside: o, onInteractOutside: s, onDismiss: a, ...l} = e
      , u = w.useContext(e0)
      , [c,d] = w.useState(null)
      , f = (c == null ? void 0 : c.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,h] = w.useState({})
      , v = _t(t, b => d(b))
      , g = Array.from(u.layers)
      , [x] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , m = g.indexOf(x)
      , p = c ? g.indexOf(c) : -1
      , y = u.layersWithOutsidePointerEventsDisabled.size > 0
      , S = p >= m
      , C = zT(b => {
        const k = b.target
          , D = [...u.branches].some(R => R.contains(k));
        !S || D || (i == null || i(b),
        s == null || s(b),
        b.defaultPrevented || a == null || a())
    }
    , f)
      , T = BT(b => {
        const k = b.target;
        [...u.branches].some(R => R.contains(k)) || (o == null || o(b),
        s == null || s(b),
        b.defaultPrevented || a == null || a())
    }
    , f);
    return jT(b => {
        p === u.layers.size - 1 && (r == null || r(b),
        !b.defaultPrevented && a && (b.preventDefault(),
        a()))
    }
    , f),
    w.useEffect( () => {
        if (c)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Mp = f.body.style.pointerEvents,
            f.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(c)),
            u.layers.add(c),
            Np(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (f.body.style.pointerEvents = Mp)
            }
    }
    , [c, f, n, u]),
    w.useEffect( () => () => {
        c && (u.layers.delete(c),
        u.layersWithOutsidePointerEventsDisabled.delete(c),
        Np())
    }
    , [c, u]),
    w.useEffect( () => {
        const b = () => h({});
        return document.addEventListener(Ac, b),
        () => document.removeEventListener(Ac, b)
    }
    , []),
    E.jsx(rt.div, {
        ...l,
        ref: v,
        style: {
            pointerEvents: y ? S ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: Ce(e.onFocusCapture, T.onFocusCapture),
        onBlurCapture: Ce(e.onBlurCapture, T.onBlurCapture),
        onPointerDownCapture: Ce(e.onPointerDownCapture, C.onPointerDownCapture)
    })
}
);
sf.displayName = IT;
var _T = "DismissableLayerBranch"
  , t0 = w.forwardRef( (e, t) => {
    const n = w.useContext(e0)
      , r = w.useRef(null)
      , i = _t(t, r);
    return w.useEffect( () => {
        const o = r.current;
        if (o)
            return n.branches.add(o),
            () => {
                n.branches.delete(o)
            }
    }
    , [n.branches]),
    E.jsx(rt.div, {
        ...e,
        ref: i
    })
}
);
t0.displayName = _T;
function zT(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = er(e)
      , r = w.useRef(!1)
      , i = w.useRef( () => {}
    );
    return w.useEffect( () => {
        const o = a => {
            if (a.target && !r.current) {
                let l = function() {
                    n0(VT, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: a
                };
                a.pointerType === "touch" ? (t.removeEventListener("click", i.current),
                i.current = l,
                t.addEventListener("click", i.current, {
                    once: !0
                })) : l()
            } else
                t.removeEventListener("click", i.current);
            r.current = !1
        }
          , s = window.setTimeout( () => {
            t.addEventListener("pointerdown", o)
        }
        , 0);
        return () => {
            window.clearTimeout(s),
            t.removeEventListener("pointerdown", o),
            t.removeEventListener("click", i.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function BT(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = er(e)
      , r = w.useRef(!1);
    return w.useEffect( () => {
        const i = o => {
            o.target && !r.current && n0(FT, n, {
                originalEvent: o
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", i),
        () => t.removeEventListener("focusin", i)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function Np() {
    const e = new CustomEvent(Ac);
    document.dispatchEvent(e)
}
function n0(e, t, n, {discrete: r}) {
    const i = n.originalEvent.target
      , o = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && i.addEventListener(e, t, {
        once: !0
    }),
    r ? Jv(i, o) : i.dispatchEvent(o)
}
var $T = sf
  , UT = t0
  , tr = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {}
  , WT = "Portal"
  , r0 = w.forwardRef( (e, t) => {
    var a;
    const {container: n, ...r} = e
      , [i,o] = w.useState(!1);
    tr( () => o(!0), []);
    const s = n || i && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
    return s ? Lv.createPortal(E.jsx(rt.div, {
        ...r,
        ref: t
    }), s) : null
}
);
r0.displayName = WT;
function HT(e, t) {
    return w.useReducer( (n, r) => t[n][r] ?? n, e)
}
var af = e => {
    const {present: t, children: n} = e
      , r = KT(t)
      , i = typeof n == "function" ? n({
        present: r.isPresent
    }) : w.Children.only(n)
      , o = _t(r.ref, GT(i));
    return typeof n == "function" || r.isPresent ? w.cloneElement(i, {
        ref: o
    }) : null
}
;
af.displayName = "Presence";
function KT(e) {
    const [t,n] = w.useState()
      , r = w.useRef(null)
      , i = w.useRef(e)
      , o = w.useRef("none")
      , s = e ? "mounted" : "unmounted"
      , [a,l] = HT(s, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return w.useEffect( () => {
        const u = Vs(r.current);
        o.current = a === "mounted" ? u : "none"
    }
    , [a]),
    tr( () => {
        const u = r.current
          , c = i.current;
        if (c !== e) {
            const f = o.current
              , h = Vs(u);
            e ? l("MOUNT") : h === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && f !== h ? "ANIMATION_OUT" : "UNMOUNT"),
            i.current = e
        }
    }
    , [e, l]),
    tr( () => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ?? window
              , d = h => {
                const g = Vs(r.current).includes(h.animationName);
                if (h.target === t && g && (l("ANIMATION_END"),
                !i.current)) {
                    const x = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = c.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = x)
                    }
                    )
                }
            }
              , f = h => {
                h.target === t && (o.current = Vs(r.current))
            }
            ;
            return t.addEventListener("animationstart", f),
            t.addEventListener("animationcancel", d),
            t.addEventListener("animationend", d),
            () => {
                c.clearTimeout(u),
                t.removeEventListener("animationstart", f),
                t.removeEventListener("animationcancel", d),
                t.removeEventListener("animationend", d)
            }
        } else
            l("ANIMATION_END")
    }
    , [t, l]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: w.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null,
            n(u)
        }
        , [])
    }
}
function Vs(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function GT(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
var QT = Mg[" useInsertionEffect ".trim().toString()] || tr;
function YT({prop: e, defaultProp: t, onChange: n= () => {}
, caller: r}) {
    const [i,o,s] = XT({
        defaultProp: t,
        onChange: n
    })
      , a = e !== void 0
      , l = a ? e : i;
    {
        const c = w.useRef(e !== void 0);
        w.useEffect( () => {
            const d = c.current;
            d !== a && console.warn(`${r} is changing from ${d ? "controlled" : "uncontrolled"} to ${a ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            c.current = a
        }
        , [a, r])
    }
    const u = w.useCallback(c => {
        var d;
        if (a) {
            const f = qT(c) ? c(e) : c;
            f !== e && ((d = s.current) == null || d.call(s, f))
        } else
            o(c)
    }
    , [a, e, o, s]);
    return [l, u]
}
function XT({defaultProp: e, onChange: t}) {
    const [n,r] = w.useState(e)
      , i = w.useRef(n)
      , o = w.useRef(t);
    return QT( () => {
        o.current = t
    }
    , [t]),
    w.useEffect( () => {
        var s;
        i.current !== n && ((s = o.current) == null || s.call(o, n),
        i.current = n)
    }
    , [n, i]),
    [n, r, o]
}
function qT(e) {
    return typeof e == "function"
}
var ZT = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , JT = "VisuallyHidden"
  , vl = w.forwardRef( (e, t) => E.jsx(rt.span, {
    ...e,
    ref: t,
    style: {
        ...ZT,
        ...e.style
    }
}));
vl.displayName = JT;
var eb = vl
  , lf = "ToastProvider"
  , [uf,tb,nb] = LT("Toast")
  , [i0,vD] = yl("Toast", [nb])
  , [rb,xl] = i0(lf)
  , o0 = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: i="right", swipeThreshold: o=50, children: s} = e
      , [a,l] = w.useState(null)
      , [u,c] = w.useState(0)
      , d = w.useRef(!1)
      , f = w.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${lf}\`. Expected non-empty \`string\`.`),
    E.jsx(uf.Provider, {
        scope: t,
        children: E.jsx(rb, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: i,
            swipeThreshold: o,
            toastCount: u,
            viewport: a,
            onViewportChange: l,
            onToastAdd: w.useCallback( () => c(h => h + 1), []),
            onToastRemove: w.useCallback( () => c(h => h - 1), []),
            isFocusedToastEscapeKeyDownRef: d,
            isClosePausedRef: f,
            children: s
        })
    })
}
;
o0.displayName = lf;
var s0 = "ToastViewport"
  , ib = ["F8"]
  , Mc = "toast.viewportPause"
  , Nc = "toast.viewportResume"
  , a0 = w.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=ib, label: i="Notifications ({hotkey})", ...o} = e
      , s = xl(s0, n)
      , a = tb(n)
      , l = w.useRef(null)
      , u = w.useRef(null)
      , c = w.useRef(null)
      , d = w.useRef(null)
      , f = _t(t, d, s.onViewportChange)
      , h = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , v = s.toastCount > 0;
    w.useEffect( () => {
        const x = m => {
            var y;
            r.length !== 0 && r.every(S => m[S] || m.code === S) && ((y = d.current) == null || y.focus())
        }
        ;
        return document.addEventListener("keydown", x),
        () => document.removeEventListener("keydown", x)
    }
    , [r]),
    w.useEffect( () => {
        const x = l.current
          , m = d.current;
        if (v && x && m) {
            const p = () => {
                if (!s.isClosePausedRef.current) {
                    const T = new CustomEvent(Mc);
                    m.dispatchEvent(T),
                    s.isClosePausedRef.current = !0
                }
            }
              , y = () => {
                if (s.isClosePausedRef.current) {
                    const T = new CustomEvent(Nc);
                    m.dispatchEvent(T),
                    s.isClosePausedRef.current = !1
                }
            }
              , S = T => {
                !x.contains(T.relatedTarget) && y()
            }
              , C = () => {
                x.contains(document.activeElement) || y()
            }
            ;
            return x.addEventListener("focusin", p),
            x.addEventListener("focusout", S),
            x.addEventListener("pointermove", p),
            x.addEventListener("pointerleave", C),
            window.addEventListener("blur", p),
            window.addEventListener("focus", y),
            () => {
                x.removeEventListener("focusin", p),
                x.removeEventListener("focusout", S),
                x.removeEventListener("pointermove", p),
                x.removeEventListener("pointerleave", C),
                window.removeEventListener("blur", p),
                window.removeEventListener("focus", y)
            }
        }
    }
    , [v, s.isClosePausedRef]);
    const g = w.useCallback( ({tabbingDirection: x}) => {
        const p = a().map(y => {
            const S = y.ref.current
              , C = [S, ...yb(S)];
            return x === "forwards" ? C : C.reverse()
        }
        );
        return (x === "forwards" ? p.reverse() : p).flat()
    }
    , [a]);
    return w.useEffect( () => {
        const x = d.current;
        if (x) {
            const m = p => {
                var C, T, b;
                const y = p.altKey || p.ctrlKey || p.metaKey;
                if (p.key === "Tab" && !y) {
                    const k = document.activeElement
                      , D = p.shiftKey;
                    if (p.target === x && D) {
                        (C = u.current) == null || C.focus();
                        return
                    }
                    const j = g({
                        tabbingDirection: D ? "backwards" : "forwards"
                    })
                      , U = j.findIndex(O => O === k);
                    uu(j.slice(U + 1)) ? p.preventDefault() : D ? (T = u.current) == null || T.focus() : (b = c.current) == null || b.focus()
                }
            }
            ;
            return x.addEventListener("keydown", m),
            () => x.removeEventListener("keydown", m)
        }
    }
    , [a, g]),
    E.jsxs(UT, {
        ref: l,
        role: "region",
        "aria-label": i.replace("{hotkey}", h),
        tabIndex: -1,
        style: {
            pointerEvents: v ? void 0 : "none"
        },
        children: [v && E.jsx(Dc, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const x = g({
                    tabbingDirection: "forwards"
                });
                uu(x)
            }
        }), E.jsx(uf.Slot, {
            scope: n,
            children: E.jsx(rt.ol, {
                tabIndex: -1,
                ...o,
                ref: f
            })
        }), v && E.jsx(Dc, {
            ref: c,
            onFocusFromOutsideViewport: () => {
                const x = g({
                    tabbingDirection: "backwards"
                });
                uu(x)
            }
        })]
    })
}
);
a0.displayName = s0;
var l0 = "ToastFocusProxy"
  , Dc = w.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...i} = e
      , o = xl(l0, n);
    return E.jsx(vl, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...i,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: s => {
            var u;
            const a = s.relatedTarget;
            !((u = o.viewport) != null && u.contains(a)) && r()
        }
    })
}
);
Dc.displayName = l0;
var ls = "Toast"
  , ob = "toast.swipeStart"
  , sb = "toast.swipeMove"
  , ab = "toast.swipeCancel"
  , lb = "toast.swipeEnd"
  , u0 = w.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: i, onOpenChange: o, ...s} = e
      , [a,l] = YT({
        prop: r,
        defaultProp: i ?? !0,
        onChange: o,
        caller: ls
    });
    return E.jsx(af, {
        present: n || a,
        children: E.jsx(db, {
            open: a,
            ...s,
            ref: t,
            onClose: () => l(!1),
            onPause: er(e.onPause),
            onResume: er(e.onResume),
            onSwipeStart: Ce(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: Ce(e.onSwipeMove, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${d}px`)
            }
            ),
            onSwipeCancel: Ce(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: Ce(e.onSwipeEnd, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${d}px`),
                l(!1)
            }
            )
        })
    })
}
);
u0.displayName = ls;
var [ub,cb] = i0(ls, {
    onClose() {}
})
  , db = w.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: i, open: o, onClose: s, onEscapeKeyDown: a, onPause: l, onResume: u, onSwipeStart: c, onSwipeMove: d, onSwipeCancel: f, onSwipeEnd: h, ...v} = e
      , g = xl(ls, n)
      , [x,m] = w.useState(null)
      , p = _t(t, O => m(O))
      , y = w.useRef(null)
      , S = w.useRef(null)
      , C = i || g.duration
      , T = w.useRef(0)
      , b = w.useRef(C)
      , k = w.useRef(0)
      , {onToastAdd: D, onToastRemove: R} = g
      , V = er( () => {
        var W;
        (x == null ? void 0 : x.contains(document.activeElement)) && ((W = g.viewport) == null || W.focus()),
        s()
    }
    )
      , j = w.useCallback(O => {
        !O || O === 1 / 0 || (window.clearTimeout(k.current),
        T.current = new Date().getTime(),
        k.current = window.setTimeout(V, O))
    }
    , [V]);
    w.useEffect( () => {
        const O = g.viewport;
        if (O) {
            const W = () => {
                j(b.current),
                u == null || u()
            }
              , z = () => {
                const H = new Date().getTime() - T.current;
                b.current = b.current - H,
                window.clearTimeout(k.current),
                l == null || l()
            }
            ;
            return O.addEventListener(Mc, z),
            O.addEventListener(Nc, W),
            () => {
                O.removeEventListener(Mc, z),
                O.removeEventListener(Nc, W)
            }
        }
    }
    , [g.viewport, C, l, u, j]),
    w.useEffect( () => {
        o && !g.isClosePausedRef.current && j(C)
    }
    , [o, C, g.isClosePausedRef, j]),
    w.useEffect( () => (D(),
    () => R()), [D, R]);
    const U = w.useMemo( () => x ? g0(x) : null, [x]);
    return g.viewport ? E.jsxs(E.Fragment, {
        children: [U && E.jsx(fb, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: U
        }), E.jsx(ub, {
            scope: n,
            onClose: V,
            children: as.createPortal(E.jsx(uf.ItemSlot, {
                scope: n,
                children: E.jsx($T, {
                    asChild: !0,
                    onEscapeKeyDown: Ce(a, () => {
                        g.isFocusedToastEscapeKeyDownRef.current || V(),
                        g.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: E.jsx(rt.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": o ? "open" : "closed",
                        "data-swipe-direction": g.swipeDirection,
                        ...v,
                        ref: p,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Ce(e.onKeyDown, O => {
                            O.key === "Escape" && (a == null || a(O.nativeEvent),
                            O.nativeEvent.defaultPrevented || (g.isFocusedToastEscapeKeyDownRef.current = !0,
                            V()))
                        }
                        ),
                        onPointerDown: Ce(e.onPointerDown, O => {
                            O.button === 0 && (y.current = {
                                x: O.clientX,
                                y: O.clientY
                            })
                        }
                        ),
                        onPointerMove: Ce(e.onPointerMove, O => {
                            if (!y.current)
                                return;
                            const W = O.clientX - y.current.x
                              , z = O.clientY - y.current.y
                              , H = !!S.current
                              , P = ["left", "right"].includes(g.swipeDirection)
                              , A = ["left", "up"].includes(g.swipeDirection) ? Math.min : Math.max
                              , I = P ? A(0, W) : 0
                              , $ = P ? 0 : A(0, z)
                              , B = O.pointerType === "touch" ? 10 : 2
                              , Y = {
                                x: I,
                                y: $
                            }
                              , q = {
                                originalEvent: O,
                                delta: Y
                            };
                            H ? (S.current = Y,
                            Fs(sb, d, q, {
                                discrete: !1
                            })) : Dp(Y, g.swipeDirection, B) ? (S.current = Y,
                            Fs(ob, c, q, {
                                discrete: !1
                            }),
                            O.target.setPointerCapture(O.pointerId)) : (Math.abs(W) > B || Math.abs(z) > B) && (y.current = null)
                        }
                        ),
                        onPointerUp: Ce(e.onPointerUp, O => {
                            const W = S.current
                              , z = O.target;
                            if (z.hasPointerCapture(O.pointerId) && z.releasePointerCapture(O.pointerId),
                            S.current = null,
                            y.current = null,
                            W) {
                                const H = O.currentTarget
                                  , P = {
                                    originalEvent: O,
                                    delta: W
                                };
                                Dp(W, g.swipeDirection, g.swipeThreshold) ? Fs(lb, h, P, {
                                    discrete: !0
                                }) : Fs(ab, f, P, {
                                    discrete: !0
                                }),
                                H.addEventListener("click", A => A.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), g.viewport)
        })]
    }) : null
}
)
  , fb = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , i = xl(ls, t)
      , [o,s] = w.useState(!1)
      , [a,l] = w.useState(!1);
    return mb( () => s(!0)),
    w.useEffect( () => {
        const u = window.setTimeout( () => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    a ? null : E.jsx(r0, {
        asChild: !0,
        children: E.jsx(vl, {
            ...r,
            children: o && E.jsxs(E.Fragment, {
                children: [i.label, " ", n]
            })
        })
    })
}
  , hb = "ToastTitle"
  , c0 = w.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return E.jsx(rt.div, {
        ...r,
        ref: t
    })
}
);
c0.displayName = hb;
var pb = "ToastDescription"
  , d0 = w.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return E.jsx(rt.div, {
        ...r,
        ref: t
    })
}
);
d0.displayName = pb;
var f0 = "ToastAction"
  , h0 = w.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? E.jsx(m0, {
        altText: n,
        asChild: !0,
        children: E.jsx(cf, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${f0}\`. Expected non-empty \`string\`.`),
    null)
}
);
h0.displayName = f0;
var p0 = "ToastClose"
  , cf = w.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , i = cb(p0, n);
    return E.jsx(m0, {
        asChild: !0,
        children: E.jsx(rt.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: Ce(e.onClick, i.onClose)
        })
    })
}
);
cf.displayName = p0;
var m0 = w.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...i} = e;
    return E.jsx(rt.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...i,
        ref: t
    })
}
);
function g0(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        gb(r)) {
            const i = r.ariaHidden || r.hidden || r.style.display === "none"
              , o = r.dataset.radixToastAnnounceExclude === "";
            if (!i)
                if (o) {
                    const s = r.dataset.radixToastAnnounceAlt;
                    s && t.push(s)
                } else
                    t.push(...g0(r))
        }
    }
    ),
    t
}
function Fs(e, t, n, {discrete: r}) {
    const i = n.originalEvent.currentTarget
      , o = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && i.addEventListener(e, t, {
        once: !0
    }),
    r ? Jv(i, o) : i.dispatchEvent(o)
}
var Dp = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , i = Math.abs(e.y)
      , o = r > i;
    return t === "left" || t === "right" ? o && r > n : !o && i > n
}
;
function mb(e= () => {}
) {
    const t = er(e);
    tr( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function gb(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function yb(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const i = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || i ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function uu(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var vb = o0
  , y0 = a0
  , v0 = u0
  , x0 = c0
  , w0 = d0
  , S0 = h0
  , E0 = cf;
function C0(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++)
                e[t] && (n = C0(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function T0() {
    for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++)
        (e = arguments[n]) && (t = C0(e)) && (r && (r += " "),
        r += t);
    return r
}
const Lp = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , Op = T0
  , xb = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return Op(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: i, defaultVariants: o} = t
      , s = Object.keys(i).map(u => {
        const c = n == null ? void 0 : n[u]
          , d = o == null ? void 0 : o[u];
        if (c === null)
            return null;
        const f = Lp(c) || Lp(d);
        return i[u][f]
    }
    )
      , a = n && Object.entries(n).reduce( (u, c) => {
        let[d,f] = c;
        return f === void 0 || (u[d] = f),
        u
    }
    , {})
      , l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, c) => {
        let {class: d, className: f, ...h} = c;
        return Object.entries(h).every(v => {
            let[g,x] = v;
            return Array.isArray(x) ? x.includes({
                ...o,
                ...a
            }[g]) : {
                ...o,
                ...a
            }[g] === x
        }
        ) ? [...u, d, f] : u
    }
    , []);
    return Op(e, s, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wb = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , b0 = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Sb = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eb = w.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: i="", children: o, iconNode: s, ...a}, l) => w.createElement("svg", {
    ref: l,
    ...Sb,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: b0("lucide", i),
    ...a
}, [...s.map( ([u,c]) => w.createElement(u, c)), ...Array.isArray(o) ? o : [o]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qe = (e, t) => {
    const n = w.forwardRef( ({className: r, ...i}, o) => w.createElement(Eb, {
        ref: o,
        iconNode: t,
        className: b0(`lucide-${wb(e)}`, r),
        ...i
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cb = Qe("ArrowRight", [["path", {
    d: "M5 12h14",
    key: "1ays0h"
}], ["path", {
    d: "m12 5 7 7-7 7",
    key: "xquz4c"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tb = Qe("Atom", [["circle", {
    cx: "12",
    cy: "12",
    r: "1",
    key: "41hilf"
}], ["path", {
    d: "M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z",
    key: "1l2ple"
}], ["path", {
    d: "M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z",
    key: "1wam0m"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bb = Qe("Cpu", [["rect", {
    width: "16",
    height: "16",
    x: "4",
    y: "4",
    rx: "2",
    key: "14l7u7"
}], ["rect", {
    width: "6",
    height: "6",
    x: "9",
    y: "9",
    rx: "1",
    key: "5aljv4"
}], ["path", {
    d: "M15 2v2",
    key: "13l42r"
}], ["path", {
    d: "M15 20v2",
    key: "15mkzm"
}], ["path", {
    d: "M2 15h2",
    key: "1gxd5l"
}], ["path", {
    d: "M2 9h2",
    key: "1bbxkp"
}], ["path", {
    d: "M20 15h2",
    key: "19e6y8"
}], ["path", {
    d: "M20 9h2",
    key: "19tzq7"
}], ["path", {
    d: "M9 2v2",
    key: "165o2o"
}], ["path", {
    d: "M9 20v2",
    key: "i2bqo8"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pb = Qe("Crosshair", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["line", {
    x1: "22",
    x2: "18",
    y1: "12",
    y2: "12",
    key: "l9bcsi"
}], ["line", {
    x1: "6",
    x2: "2",
    y1: "12",
    y2: "12",
    key: "13hhkx"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "6",
    y2: "2",
    key: "10w3f3"
}], ["line", {
    x1: "12",
    x2: "12",
    y1: "22",
    y2: "18",
    key: "15g9kq"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kb = Qe("Factory", [["path", {
    d: "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
    key: "159hny"
}], ["path", {
    d: "M17 18h1",
    key: "uldtlt"
}], ["path", {
    d: "M12 18h1",
    key: "s9uhes"
}], ["path", {
    d: "M7 18h1",
    key: "1neino"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rb = Qe("FileDown", [["path", {
    d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    key: "1rqfz7"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "M12 18v-6",
    key: "17g6i2"
}], ["path", {
    d: "m9 15 3 3 3-3",
    key: "1npd3o"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ab = Qe("FlaskConical", [["path", {
    d: "M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2",
    key: "pzvekw"
}], ["path", {
    d: "M8.5 2h7",
    key: "csnxdl"
}], ["path", {
    d: "M7 16h10",
    key: "wp8him"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mb = Qe("Gauge", [["path", {
    d: "m12 14 4-4",
    key: "9kzdfg"
}], ["path", {
    d: "M3.34 19a10 10 0 1 1 17.32 0",
    key: "19p75a"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nb = Qe("GraduationCap", [["path", {
    d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
    key: "j76jl0"
}], ["path", {
    d: "M22 10v6",
    key: "1lu8f3"
}], ["path", {
    d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5",
    key: "1r8lef"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Db = Qe("Mail", [["rect", {
    width: "20",
    height: "16",
    x: "2",
    y: "4",
    rx: "2",
    key: "18n3k1"
}], ["path", {
    d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",
    key: "1ocrg3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lb = Qe("Menu", [["line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12",
    key: "1e0a9i"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6",
    key: "1owob3"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18",
    key: "yk5zj1"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ob = Qe("Microscope", [["path", {
    d: "M6 18h8",
    key: "1borvv"
}], ["path", {
    d: "M3 22h18",
    key: "8prr45"
}], ["path", {
    d: "M14 22a7 7 0 1 0 0-14h-1",
    key: "1jwaiy"
}], ["path", {
    d: "M9 14h2",
    key: "197e7h"
}], ["path", {
    d: "M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",
    key: "1bmzmy"
}], ["path", {
    d: "M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",
    key: "1drr47"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jb = Qe("Shield", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ib = Qe("Thermometer", [["path", {
    d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z",
    key: "17jzev"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P0 = Qe("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]])
  , df = "-"
  , Vb = e => {
    const t = _b(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: s => {
            const a = s.split(df);
            return a[0] === "" && a.length !== 1 && a.shift(),
            k0(a, t) || Fb(s)
        }
        ,
        getConflictingClassGroupIds: (s, a) => {
            const l = n[s] || [];
            return a && r[s] ? [...l, ...r[s]] : l
        }
    }
}
  , k0 = (e, t) => {
    var s;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , i = r ? k0(e.slice(1), r) : void 0;
    if (i)
        return i;
    if (t.validators.length === 0)
        return;
    const o = e.join(df);
    return (s = t.validators.find( ({validator: a}) => a(o))) == null ? void 0 : s.classGroupId
}
  , jp = /^\[(.+)\]$/
  , Fb = e => {
    if (jp.test(e)) {
        const t = jp.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , _b = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return Bb(Object.entries(e.classGroups), n).forEach( ([o,s]) => {
        Lc(s, r, o, t)
    }
    ),
    r
}
  , Lc = (e, t, n, r) => {
    e.forEach(i => {
        if (typeof i == "string") {
            const o = i === "" ? t : Ip(t, i);
            o.classGroupId = n;
            return
        }
        if (typeof i == "function") {
            if (zb(i)) {
                Lc(i(r), t, n, r);
                return
            }
            t.validators.push({
                validator: i,
                classGroupId: n
            });
            return
        }
        Object.entries(i).forEach( ([o,s]) => {
            Lc(s, Ip(t, o), n, r)
        }
        )
    }
    )
}
  , Ip = (e, t) => {
    let n = e;
    return t.split(df).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , zb = e => e.isThemeGetter
  , Bb = (e, t) => t ? e.map( ([n,r]) => {
    const i = r.map(o => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map( ([s,a]) => [t + s, a])) : o);
    return [n, i]
}
) : e
  , $b = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const i = (o, s) => {
        n.set(o, s),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(o) {
            let s = n.get(o);
            if (s !== void 0)
                return s;
            if ((s = r.get(o)) !== void 0)
                return i(o, s),
                s
        },
        set(o, s) {
            n.has(o) ? n.set(o, s) : i(o, s)
        }
    }
}
  , R0 = "!"
  , Ub = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , i = t[0]
      , o = t.length
      , s = a => {
        const l = [];
        let u = 0, c = 0, d;
        for (let x = 0; x < a.length; x++) {
            let m = a[x];
            if (u === 0) {
                if (m === i && (r || a.slice(x, x + o) === t)) {
                    l.push(a.slice(c, x)),
                    c = x + o;
                    continue
                }
                if (m === "/") {
                    d = x;
                    continue
                }
            }
            m === "[" ? u++ : m === "]" && u--
        }
        const f = l.length === 0 ? a : a.substring(c)
          , h = f.startsWith(R0)
          , v = h ? f.substring(1) : f
          , g = d && d > c ? d - c : void 0;
        return {
            modifiers: l,
            hasImportantModifier: h,
            baseClassName: v,
            maybePostfixModifierPosition: g
        }
    }
    ;
    return n ? a => n({
        className: a,
        parseClassName: s
    }) : s
}
  , Wb = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , Hb = e => ({
    cache: $b(e.cacheSize),
    parseClassName: Ub(e),
    ...Vb(e)
})
  , Kb = /\s+/
  , Gb = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i} = t
      , o = []
      , s = e.trim().split(Kb);
    let a = "";
    for (let l = s.length - 1; l >= 0; l -= 1) {
        const u = s[l]
          , {modifiers: c, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: h} = n(u);
        let v = !!h
          , g = r(v ? f.substring(0, h) : f);
        if (!g) {
            if (!v) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            if (g = r(f),
            !g) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            v = !1
        }
        const x = Wb(c).join(":")
          , m = d ? x + R0 : x
          , p = m + g;
        if (o.includes(p))
            continue;
        o.push(p);
        const y = i(g, v);
        for (let S = 0; S < y.length; ++S) {
            const C = y[S];
            o.push(m + C)
        }
        a = u + (a.length > 0 ? " " + a : a)
    }
    return a
}
;
function Qb() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = A0(t)) && (r && (r += " "),
        r += n);
    return r
}
const A0 = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = A0(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function Yb(e, ...t) {
    let n, r, i, o = s;
    function s(l) {
        const u = t.reduce( (c, d) => d(c), e());
        return n = Hb(u),
        r = n.cache.get,
        i = n.cache.set,
        o = a,
        a(l)
    }
    function a(l) {
        const u = r(l);
        if (u)
            return u;
        const c = Gb(l, n);
        return i(l, c),
        c
    }
    return function() {
        return o(Qb.apply(null, arguments))
    }
}
const oe = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , M0 = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , Xb = /^\d+\/\d+$/
  , qb = new Set(["px", "full", "screen"])
  , Zb = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , Jb = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , eP = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , tP = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , nP = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , rn = e => xi(e) || qb.has(e) || Xb.test(e)
  , Pn = e => Wi(e, "length", cP)
  , xi = e => !!e && !Number.isNaN(Number(e))
  , cu = e => Wi(e, "number", xi)
  , so = e => !!e && Number.isInteger(Number(e))
  , rP = e => e.endsWith("%") && xi(e.slice(0, -1))
  , Q = e => M0.test(e)
  , kn = e => Zb.test(e)
  , iP = new Set(["length", "size", "percentage"])
  , oP = e => Wi(e, iP, N0)
  , sP = e => Wi(e, "position", N0)
  , aP = new Set(["image", "url"])
  , lP = e => Wi(e, aP, fP)
  , uP = e => Wi(e, "", dP)
  , ao = () => !0
  , Wi = (e, t, n) => {
    const r = M0.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , cP = e => Jb.test(e) && !eP.test(e)
  , N0 = () => !1
  , dP = e => tP.test(e)
  , fP = e => nP.test(e)
  , hP = () => {
    const e = oe("colors")
      , t = oe("spacing")
      , n = oe("blur")
      , r = oe("brightness")
      , i = oe("borderColor")
      , o = oe("borderRadius")
      , s = oe("borderSpacing")
      , a = oe("borderWidth")
      , l = oe("contrast")
      , u = oe("grayscale")
      , c = oe("hueRotate")
      , d = oe("invert")
      , f = oe("gap")
      , h = oe("gradientColorStops")
      , v = oe("gradientColorStopPositions")
      , g = oe("inset")
      , x = oe("margin")
      , m = oe("opacity")
      , p = oe("padding")
      , y = oe("saturate")
      , S = oe("scale")
      , C = oe("sepia")
      , T = oe("skew")
      , b = oe("space")
      , k = oe("translate")
      , D = () => ["auto", "contain", "none"]
      , R = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , V = () => ["auto", Q, t]
      , j = () => [Q, t]
      , U = () => ["", rn, Pn]
      , O = () => ["auto", xi, Q]
      , W = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , z = () => ["solid", "dashed", "dotted", "double", "none"]
      , H = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , P = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , A = () => ["", "0", Q]
      , I = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , $ = () => [xi, Q];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [ao],
            spacing: [rn, Pn],
            blur: ["none", "", kn, Q],
            brightness: $(),
            borderColor: [e],
            borderRadius: ["none", "", "full", kn, Q],
            borderSpacing: j(),
            borderWidth: U(),
            contrast: $(),
            grayscale: A(),
            hueRotate: $(),
            invert: A(),
            gap: j(),
            gradientColorStops: [e],
            gradientColorStopPositions: [rP, Pn],
            inset: V(),
            margin: V(),
            opacity: $(),
            padding: j(),
            saturate: $(),
            scale: $(),
            sepia: A(),
            skew: $(),
            space: j(),
            translate: j()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", Q]
            }],
            container: ["container"],
            columns: [{
                columns: [kn]
            }],
            "break-after": [{
                "break-after": I()
            }],
            "break-before": [{
                "break-before": I()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...W(), Q]
            }],
            overflow: [{
                overflow: R()
            }],
            "overflow-x": [{
                "overflow-x": R()
            }],
            "overflow-y": [{
                "overflow-y": R()
            }],
            overscroll: [{
                overscroll: D()
            }],
            "overscroll-x": [{
                "overscroll-x": D()
            }],
            "overscroll-y": [{
                "overscroll-y": D()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [g]
            }],
            "inset-x": [{
                "inset-x": [g]
            }],
            "inset-y": [{
                "inset-y": [g]
            }],
            start: [{
                start: [g]
            }],
            end: [{
                end: [g]
            }],
            top: [{
                top: [g]
            }],
            right: [{
                right: [g]
            }],
            bottom: [{
                bottom: [g]
            }],
            left: [{
                left: [g]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", so, Q]
            }],
            basis: [{
                basis: V()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", Q]
            }],
            grow: [{
                grow: A()
            }],
            shrink: [{
                shrink: A()
            }],
            order: [{
                order: ["first", "last", "none", so, Q]
            }],
            "grid-cols": [{
                "grid-cols": [ao]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", so, Q]
                }, Q]
            }],
            "col-start": [{
                "col-start": O()
            }],
            "col-end": [{
                "col-end": O()
            }],
            "grid-rows": [{
                "grid-rows": [ao]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [so, Q]
                }, Q]
            }],
            "row-start": [{
                "row-start": O()
            }],
            "row-end": [{
                "row-end": O()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", Q]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", Q]
            }],
            gap: [{
                gap: [f]
            }],
            "gap-x": [{
                "gap-x": [f]
            }],
            "gap-y": [{
                "gap-y": [f]
            }],
            "justify-content": [{
                justify: ["normal", ...P()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...P(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...P(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [p]
            }],
            px: [{
                px: [p]
            }],
            py: [{
                py: [p]
            }],
            ps: [{
                ps: [p]
            }],
            pe: [{
                pe: [p]
            }],
            pt: [{
                pt: [p]
            }],
            pr: [{
                pr: [p]
            }],
            pb: [{
                pb: [p]
            }],
            pl: [{
                pl: [p]
            }],
            m: [{
                m: [x]
            }],
            mx: [{
                mx: [x]
            }],
            my: [{
                my: [x]
            }],
            ms: [{
                ms: [x]
            }],
            me: [{
                me: [x]
            }],
            mt: [{
                mt: [x]
            }],
            mr: [{
                mr: [x]
            }],
            mb: [{
                mb: [x]
            }],
            ml: [{
                ml: [x]
            }],
            "space-x": [{
                "space-x": [b]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [b]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", Q, t]
            }],
            "min-w": [{
                "min-w": [Q, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [Q, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [kn]
                }, kn]
            }],
            h: [{
                h: [Q, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [Q, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [Q, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [Q, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", kn, Pn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", cu]
            }],
            "font-family": [{
                font: [ao]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", Q]
            }],
            "line-clamp": [{
                "line-clamp": ["none", xi, cu]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", rn, Q]
            }],
            "list-image": [{
                "list-image": ["none", Q]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", Q]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [m]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [m]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...z(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", rn, Pn]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", rn, Q]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: j()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Q]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", Q]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [m]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...W(), sP]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", oP]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, lP]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [v]
            }],
            "gradient-via-pos": [{
                via: [v]
            }],
            "gradient-to-pos": [{
                to: [v]
            }],
            "gradient-from": [{
                from: [h]
            }],
            "gradient-via": [{
                via: [h]
            }],
            "gradient-to": [{
                to: [h]
            }],
            rounded: [{
                rounded: [o]
            }],
            "rounded-s": [{
                "rounded-s": [o]
            }],
            "rounded-e": [{
                "rounded-e": [o]
            }],
            "rounded-t": [{
                "rounded-t": [o]
            }],
            "rounded-r": [{
                "rounded-r": [o]
            }],
            "rounded-b": [{
                "rounded-b": [o]
            }],
            "rounded-l": [{
                "rounded-l": [o]
            }],
            "rounded-ss": [{
                "rounded-ss": [o]
            }],
            "rounded-se": [{
                "rounded-se": [o]
            }],
            "rounded-ee": [{
                "rounded-ee": [o]
            }],
            "rounded-es": [{
                "rounded-es": [o]
            }],
            "rounded-tl": [{
                "rounded-tl": [o]
            }],
            "rounded-tr": [{
                "rounded-tr": [o]
            }],
            "rounded-br": [{
                "rounded-br": [o]
            }],
            "rounded-bl": [{
                "rounded-bl": [o]
            }],
            "border-w": [{
                border: [a]
            }],
            "border-w-x": [{
                "border-x": [a]
            }],
            "border-w-y": [{
                "border-y": [a]
            }],
            "border-w-s": [{
                "border-s": [a]
            }],
            "border-w-e": [{
                "border-e": [a]
            }],
            "border-w-t": [{
                "border-t": [a]
            }],
            "border-w-r": [{
                "border-r": [a]
            }],
            "border-w-b": [{
                "border-b": [a]
            }],
            "border-w-l": [{
                "border-l": [a]
            }],
            "border-opacity": [{
                "border-opacity": [m]
            }],
            "border-style": [{
                border: [...z(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [a]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [a]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [m]
            }],
            "divide-style": [{
                divide: z()
            }],
            "border-color": [{
                border: [i]
            }],
            "border-color-x": [{
                "border-x": [i]
            }],
            "border-color-y": [{
                "border-y": [i]
            }],
            "border-color-s": [{
                "border-s": [i]
            }],
            "border-color-e": [{
                "border-e": [i]
            }],
            "border-color-t": [{
                "border-t": [i]
            }],
            "border-color-r": [{
                "border-r": [i]
            }],
            "border-color-b": [{
                "border-b": [i]
            }],
            "border-color-l": [{
                "border-l": [i]
            }],
            "divide-color": [{
                divide: [i]
            }],
            "outline-style": [{
                outline: ["", ...z()]
            }],
            "outline-offset": [{
                "outline-offset": [rn, Q]
            }],
            "outline-w": [{
                outline: [rn, Pn]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: U()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [m]
            }],
            "ring-offset-w": [{
                "ring-offset": [rn, Pn]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", kn, uP]
            }],
            "shadow-color": [{
                shadow: [ao]
            }],
            opacity: [{
                opacity: [m]
            }],
            "mix-blend": [{
                "mix-blend": [...H(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": H()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [l]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", kn, Q]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [c]
            }],
            invert: [{
                invert: [d]
            }],
            saturate: [{
                saturate: [y]
            }],
            sepia: [{
                sepia: [C]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [l]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [c]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [d]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [m]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [y]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [C]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [s]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [s]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [s]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", Q]
            }],
            duration: [{
                duration: $()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", Q]
            }],
            delay: [{
                delay: $()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", Q]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [S]
            }],
            "scale-x": [{
                "scale-x": [S]
            }],
            "scale-y": [{
                "scale-y": [S]
            }],
            rotate: [{
                rotate: [so, Q]
            }],
            "translate-x": [{
                "translate-x": [k]
            }],
            "translate-y": [{
                "translate-y": [k]
            }],
            "skew-x": [{
                "skew-x": [T]
            }],
            "skew-y": [{
                "skew-y": [T]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", Q]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Q]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": j()
            }],
            "scroll-mx": [{
                "scroll-mx": j()
            }],
            "scroll-my": [{
                "scroll-my": j()
            }],
            "scroll-ms": [{
                "scroll-ms": j()
            }],
            "scroll-me": [{
                "scroll-me": j()
            }],
            "scroll-mt": [{
                "scroll-mt": j()
            }],
            "scroll-mr": [{
                "scroll-mr": j()
            }],
            "scroll-mb": [{
                "scroll-mb": j()
            }],
            "scroll-ml": [{
                "scroll-ml": j()
            }],
            "scroll-p": [{
                "scroll-p": j()
            }],
            "scroll-px": [{
                "scroll-px": j()
            }],
            "scroll-py": [{
                "scroll-py": j()
            }],
            "scroll-ps": [{
                "scroll-ps": j()
            }],
            "scroll-pe": [{
                "scroll-pe": j()
            }],
            "scroll-pt": [{
                "scroll-pt": j()
            }],
            "scroll-pr": [{
                "scroll-pr": j()
            }],
            "scroll-pb": [{
                "scroll-pb": j()
            }],
            "scroll-pl": [{
                "scroll-pl": j()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", Q]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [rn, Pn, cu]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , pP = Yb(hP);
function zr(...e) {
    return pP(T0(e))
}
const mP = vb
  , D0 = w.forwardRef( ({className: e, ...t}, n) => E.jsx(y0, {
    ref: n,
    className: zr("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
D0.displayName = y0.displayName;
const gP = xb("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , L0 = w.forwardRef( ({className: e, variant: t, ...n}, r) => E.jsx(v0, {
    ref: r,
    className: zr(gP({
        variant: t
    }), e),
    ...n
}));
L0.displayName = v0.displayName;
const yP = w.forwardRef( ({className: e, ...t}, n) => E.jsx(S0, {
    ref: n,
    className: zr("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
yP.displayName = S0.displayName;
const O0 = w.forwardRef( ({className: e, ...t}, n) => E.jsx(E0, {
    ref: n,
    className: zr("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: E.jsx(P0, {
        className: "h-4 w-4"
    })
}));
O0.displayName = E0.displayName;
const j0 = w.forwardRef( ({className: e, ...t}, n) => E.jsx(x0, {
    ref: n,
    className: zr("text-sm font-semibold", e),
    ...t
}));
j0.displayName = x0.displayName;
const I0 = w.forwardRef( ({className: e, ...t}, n) => E.jsx(w0, {
    ref: n,
    className: zr("text-sm opacity-90", e),
    ...t
}));
I0.displayName = w0.displayName;
function vP() {
    const {toasts: e} = PT();
    return E.jsxs(mP, {
        children: [e.map(function({id: t, title: n, description: r, action: i, ...o}) {
            return E.jsxs(L0, {
                ...o,
                children: [E.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && E.jsx(j0, {
                        children: n
                    }), r && E.jsx(I0, {
                        children: r
                    })]
                }), i, E.jsx(O0, {})]
            }, t)
        }), E.jsx(D0, {})]
    })
}
const xP = ["top", "right", "bottom", "left"]
  , nr = Math.min
  , ot = Math.max
  , Fa = Math.round
  , _s = Math.floor
  , Zt = e => ({
    x: e,
    y: e
})
  , wP = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , SP = {
    start: "end",
    end: "start"
};
function Oc(e, t, n) {
    return ot(e, nr(t, n))
}
function gn(e, t) {
    return typeof e == "function" ? e(t) : e
}
function yn(e) {
    return e.split("-")[0]
}
function Hi(e) {
    return e.split("-")[1]
}
function ff(e) {
    return e === "x" ? "y" : "x"
}
function hf(e) {
    return e === "y" ? "height" : "width"
}
const EP = new Set(["top", "bottom"]);
function Yt(e) {
    return EP.has(yn(e)) ? "y" : "x"
}
function pf(e) {
    return ff(Yt(e))
}
function CP(e, t, n) {
    n === void 0 && (n = !1);
    const r = Hi(e)
      , i = pf(e)
      , o = hf(i);
    let s = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[o] > t.floating[o] && (s = _a(s)),
    [s, _a(s)]
}
function TP(e) {
    const t = _a(e);
    return [jc(e), t, jc(t)]
}
function jc(e) {
    return e.replace(/start|end/g, t => SP[t])
}
const Vp = ["left", "right"]
  , Fp = ["right", "left"]
  , bP = ["top", "bottom"]
  , PP = ["bottom", "top"];
function kP(e, t, n) {
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? Fp : Vp : t ? Vp : Fp;
    case "left":
    case "right":
        return t ? bP : PP;
    default:
        return []
    }
}
function RP(e, t, n, r) {
    const i = Hi(e);
    let o = kP(yn(e), n === "start", r);
    return i && (o = o.map(s => s + "-" + i),
    t && (o = o.concat(o.map(jc)))),
    o
}
function _a(e) {
    return e.replace(/left|right|bottom|top/g, t => wP[t])
}
function AP(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function V0(e) {
    return typeof e != "number" ? AP(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function za(e) {
    const {x: t, y: n, width: r, height: i} = e;
    return {
        width: r,
        height: i,
        top: n,
        left: t,
        right: t + r,
        bottom: n + i,
        x: t,
        y: n
    }
}
function _p(e, t, n) {
    let {reference: r, floating: i} = e;
    const o = Yt(t)
      , s = pf(t)
      , a = hf(s)
      , l = yn(t)
      , u = o === "y"
      , c = r.x + r.width / 2 - i.width / 2
      , d = r.y + r.height / 2 - i.height / 2
      , f = r[a] / 2 - i[a] / 2;
    let h;
    switch (l) {
    case "top":
        h = {
            x: c,
            y: r.y - i.height
        };
        break;
    case "bottom":
        h = {
            x: c,
            y: r.y + r.height
        };
        break;
    case "right":
        h = {
            x: r.x + r.width,
            y: d
        };
        break;
    case "left":
        h = {
            x: r.x - i.width,
            y: d
        };
        break;
    default:
        h = {
            x: r.x,
            y: r.y
        }
    }
    switch (Hi(t)) {
    case "start":
        h[s] -= f * (n && u ? -1 : 1);
        break;
    case "end":
        h[s] += f * (n && u ? -1 : 1);
        break
    }
    return h
}
const MP = async (e, t, n) => {
    const {placement: r="bottom", strategy: i="absolute", middleware: o=[], platform: s} = n
      , a = o.filter(Boolean)
      , l = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let u = await s.getElementRects({
        reference: e,
        floating: t,
        strategy: i
    })
      , {x: c, y: d} = _p(u, r, l)
      , f = r
      , h = {}
      , v = 0;
    for (let g = 0; g < a.length; g++) {
        const {name: x, fn: m} = a[g]
          , {x: p, y, data: S, reset: C} = await m({
            x: c,
            y: d,
            initialPlacement: r,
            placement: f,
            strategy: i,
            middlewareData: h,
            rects: u,
            platform: s,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = p ?? c,
        d = y ?? d,
        h = {
            ...h,
            [x]: {
                ...h[x],
                ...S
            }
        },
        C && v <= 50 && (v++,
        typeof C == "object" && (C.placement && (f = C.placement),
        C.rects && (u = C.rects === !0 ? await s.getElementRects({
            reference: e,
            floating: t,
            strategy: i
        }) : C.rects),
        {x: c, y: d} = _p(u, f, l)),
        g = -1)
    }
    return {
        x: c,
        y: d,
        placement: f,
        strategy: i,
        middlewareData: h
    }
}
;
async function Qo(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: i, platform: o, rects: s, elements: a, strategy: l} = e
      , {boundary: u="clippingAncestors", rootBoundary: c="viewport", elementContext: d="floating", altBoundary: f=!1, padding: h=0} = gn(t, e)
      , v = V0(h)
      , x = a[f ? d === "floating" ? "reference" : "floating" : d]
      , m = za(await o.getClippingRect({
        element: (n = await (o.isElement == null ? void 0 : o.isElement(x))) == null || n ? x : x.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(a.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: l
    }))
      , p = d === "floating" ? {
        x: r,
        y: i,
        width: s.floating.width,
        height: s.floating.height
    } : s.reference
      , y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a.floating))
      , S = await (o.isElement == null ? void 0 : o.isElement(y)) ? await (o.getScale == null ? void 0 : o.getScale(y)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , C = za(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: a,
        rect: p,
        offsetParent: y,
        strategy: l
    }) : p);
    return {
        top: (m.top - C.top + v.top) / S.y,
        bottom: (C.bottom - m.bottom + v.bottom) / S.y,
        left: (m.left - C.left + v.left) / S.x,
        right: (C.right - m.right + v.right) / S.x
    }
}
const NP = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: i, rects: o, platform: s, elements: a, middlewareData: l} = t
          , {element: u, padding: c=0} = gn(e, t) || {};
        if (u == null)
            return {};
        const d = V0(c)
          , f = {
            x: n,
            y: r
        }
          , h = pf(i)
          , v = hf(h)
          , g = await s.getDimensions(u)
          , x = h === "y"
          , m = x ? "top" : "left"
          , p = x ? "bottom" : "right"
          , y = x ? "clientHeight" : "clientWidth"
          , S = o.reference[v] + o.reference[h] - f[h] - o.floating[v]
          , C = f[h] - o.reference[h]
          , T = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
        let b = T ? T[y] : 0;
        (!b || !await (s.isElement == null ? void 0 : s.isElement(T))) && (b = a.floating[y] || o.floating[v]);
        const k = S / 2 - C / 2
          , D = b / 2 - g[v] / 2 - 1
          , R = nr(d[m], D)
          , V = nr(d[p], D)
          , j = R
          , U = b - g[v] - V
          , O = b / 2 - g[v] / 2 + k
          , W = Oc(j, O, U)
          , z = !l.arrow && Hi(i) != null && O !== W && o.reference[v] / 2 - (O < j ? R : V) - g[v] / 2 < 0
          , H = z ? O < j ? O - j : O - U : 0;
        return {
            [h]: f[h] + H,
            data: {
                [h]: W,
                centerOffset: O - W - H,
                ...z && {
                    alignmentOffset: H
                }
            },
            reset: z
        }
    }
})
  , DP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: i, middlewareData: o, rects: s, initialPlacement: a, platform: l, elements: u} = t
              , {mainAxis: c=!0, crossAxis: d=!0, fallbackPlacements: f, fallbackStrategy: h="bestFit", fallbackAxisSideDirection: v="none", flipAlignment: g=!0, ...x} = gn(e, t);
            if ((n = o.arrow) != null && n.alignmentOffset)
                return {};
            const m = yn(i)
              , p = Yt(a)
              , y = yn(a) === a
              , S = await (l.isRTL == null ? void 0 : l.isRTL(u.floating))
              , C = f || (y || !g ? [_a(a)] : TP(a))
              , T = v !== "none";
            !f && T && C.push(...RP(a, g, v, S));
            const b = [a, ...C]
              , k = await Qo(t, x)
              , D = [];
            let R = ((r = o.flip) == null ? void 0 : r.overflows) || [];
            if (c && D.push(k[m]),
            d) {
                const O = CP(i, s, S);
                D.push(k[O[0]], k[O[1]])
            }
            if (R = [...R, {
                placement: i,
                overflows: D
            }],
            !D.every(O => O <= 0)) {
                var V, j;
                const O = (((V = o.flip) == null ? void 0 : V.index) || 0) + 1
                  , W = b[O];
                if (W && (!(d === "alignment" ? p !== Yt(W) : !1) || R.every(P => P.overflows[0] > 0 && Yt(P.placement) === p)))
                    return {
                        data: {
                            index: O,
                            overflows: R
                        },
                        reset: {
                            placement: W
                        }
                    };
                let z = (j = R.filter(H => H.overflows[0] <= 0).sort( (H, P) => H.overflows[1] - P.overflows[1])[0]) == null ? void 0 : j.placement;
                if (!z)
                    switch (h) {
                    case "bestFit":
                        {
                            var U;
                            const H = (U = R.filter(P => {
                                if (T) {
                                    const A = Yt(P.placement);
                                    return A === p || A === "y"
                                }
                                return !0
                            }
                            ).map(P => [P.placement, P.overflows.filter(A => A > 0).reduce( (A, I) => A + I, 0)]).sort( (P, A) => P[1] - A[1])[0]) == null ? void 0 : U[0];
                            H && (z = H);
                            break
                        }
                    case "initialPlacement":
                        z = a;
                        break
                    }
                if (i !== z)
                    return {
                        reset: {
                            placement: z
                        }
                    }
            }
            return {}
        }
    }
};
function zp(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function Bp(e) {
    return xP.some(t => e[t] >= 0)
}
const LP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...i} = gn(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const o = await Qo(t, {
                        ...i,
                        elementContext: "reference"
                    })
                      , s = zp(o, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: s,
                            referenceHidden: Bp(s)
                        }
                    }
                }
            case "escaped":
                {
                    const o = await Qo(t, {
                        ...i,
                        altBoundary: !0
                    })
                      , s = zp(o, n.floating);
                    return {
                        data: {
                            escapedOffsets: s,
                            escaped: Bp(s)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
}
  , F0 = new Set(["left", "top"]);
async function OP(e, t) {
    const {placement: n, platform: r, elements: i} = e
      , o = await (r.isRTL == null ? void 0 : r.isRTL(i.floating))
      , s = yn(n)
      , a = Hi(n)
      , l = Yt(n) === "y"
      , u = F0.has(s) ? -1 : 1
      , c = o && l ? -1 : 1
      , d = gn(t, e);
    let {mainAxis: f, crossAxis: h, alignmentAxis: v} = typeof d == "number" ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return a && typeof v == "number" && (h = a === "end" ? v * -1 : v),
    l ? {
        x: h * c,
        y: f * u
    } : {
        x: f * u,
        y: h * c
    }
}
const jP = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: i, y: o, placement: s, middlewareData: a} = t
              , l = await OP(t, e);
            return s === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
                x: i + l.x,
                y: o + l.y,
                data: {
                    ...l,
                    placement: s
                }
            }
        }
    }
}
  , IP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: i} = t
              , {mainAxis: o=!0, crossAxis: s=!1, limiter: a={
                fn: x => {
                    let {x: m, y: p} = x;
                    return {
                        x: m,
                        y: p
                    }
                }
            }, ...l} = gn(e, t)
              , u = {
                x: n,
                y: r
            }
              , c = await Qo(t, l)
              , d = Yt(yn(i))
              , f = ff(d);
            let h = u[f]
              , v = u[d];
            if (o) {
                const x = f === "y" ? "top" : "left"
                  , m = f === "y" ? "bottom" : "right"
                  , p = h + c[x]
                  , y = h - c[m];
                h = Oc(p, h, y)
            }
            if (s) {
                const x = d === "y" ? "top" : "left"
                  , m = d === "y" ? "bottom" : "right"
                  , p = v + c[x]
                  , y = v - c[m];
                v = Oc(p, v, y)
            }
            const g = a.fn({
                ...t,
                [f]: h,
                [d]: v
            });
            return {
                ...g,
                data: {
                    x: g.x - n,
                    y: g.y - r,
                    enabled: {
                        [f]: o,
                        [d]: s
                    }
                }
            }
        }
    }
}
  , VP = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: i, rects: o, middlewareData: s} = t
              , {offset: a=0, mainAxis: l=!0, crossAxis: u=!0} = gn(e, t)
              , c = {
                x: n,
                y: r
            }
              , d = Yt(i)
              , f = ff(d);
            let h = c[f]
              , v = c[d];
            const g = gn(a, t)
              , x = typeof g == "number" ? {
                mainAxis: g,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...g
            };
            if (l) {
                const y = f === "y" ? "height" : "width"
                  , S = o.reference[f] - o.floating[y] + x.mainAxis
                  , C = o.reference[f] + o.reference[y] - x.mainAxis;
                h < S ? h = S : h > C && (h = C)
            }
            if (u) {
                var m, p;
                const y = f === "y" ? "width" : "height"
                  , S = F0.has(yn(i))
                  , C = o.reference[d] - o.floating[y] + (S && ((m = s.offset) == null ? void 0 : m[d]) || 0) + (S ? 0 : x.crossAxis)
                  , T = o.reference[d] + o.reference[y] + (S ? 0 : ((p = s.offset) == null ? void 0 : p[d]) || 0) - (S ? x.crossAxis : 0);
                v < C ? v = C : v > T && (v = T)
            }
            return {
                [f]: h,
                [d]: v
            }
        }
    }
}
  , FP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: i, rects: o, platform: s, elements: a} = t
              , {apply: l= () => {}
            , ...u} = gn(e, t)
              , c = await Qo(t, u)
              , d = yn(i)
              , f = Hi(i)
              , h = Yt(i) === "y"
              , {width: v, height: g} = o.floating;
            let x, m;
            d === "top" || d === "bottom" ? (x = d,
            m = f === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (m = d,
            x = f === "end" ? "top" : "bottom");
            const p = g - c.top - c.bottom
              , y = v - c.left - c.right
              , S = nr(g - c[x], p)
              , C = nr(v - c[m], y)
              , T = !t.middlewareData.shift;
            let b = S
              , k = C;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (k = y),
            (r = t.middlewareData.shift) != null && r.enabled.y && (b = p),
            T && !f) {
                const R = ot(c.left, 0)
                  , V = ot(c.right, 0)
                  , j = ot(c.top, 0)
                  , U = ot(c.bottom, 0);
                h ? k = v - 2 * (R !== 0 || V !== 0 ? R + V : ot(c.left, c.right)) : b = g - 2 * (j !== 0 || U !== 0 ? j + U : ot(c.top, c.bottom))
            }
            await l({
                ...t,
                availableWidth: k,
                availableHeight: b
            });
            const D = await s.getDimensions(a.floating);
            return v !== D.width || g !== D.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function wl() {
    return typeof window < "u"
}
function Ki(e) {
    return _0(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function lt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function nn(e) {
    var t;
    return (t = (_0(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function _0(e) {
    return wl() ? e instanceof Node || e instanceof lt(e).Node : !1
}
function zt(e) {
    return wl() ? e instanceof Element || e instanceof lt(e).Element : !1
}
function en(e) {
    return wl() ? e instanceof HTMLElement || e instanceof lt(e).HTMLElement : !1
}
function $p(e) {
    return !wl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof lt(e).ShadowRoot
}
const _P = new Set(["inline", "contents"]);
function us(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: i} = Bt(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !_P.has(i)
}
const zP = new Set(["table", "td", "th"]);
function BP(e) {
    return zP.has(Ki(e))
}
const $P = [":popover-open", ":modal"];
function Sl(e) {
    return $P.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
const UP = ["transform", "translate", "scale", "rotate", "perspective"]
  , WP = ["transform", "translate", "scale", "rotate", "perspective", "filter"]
  , HP = ["paint", "layout", "strict", "content"];
function mf(e) {
    const t = gf()
      , n = zt(e) ? Bt(e) : e;
    return UP.some(r => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || WP.some(r => (n.willChange || "").includes(r)) || HP.some(r => (n.contain || "").includes(r))
}
function KP(e) {
    let t = rr(e);
    for (; en(t) && !Ii(t); ) {
        if (mf(t))
            return t;
        if (Sl(t))
            return null;
        t = rr(t)
    }
    return null
}
function gf() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const GP = new Set(["html", "body", "#document"]);
function Ii(e) {
    return GP.has(Ki(e))
}
function Bt(e) {
    return lt(e).getComputedStyle(e)
}
function El(e) {
    return zt(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function rr(e) {
    if (Ki(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || $p(e) && e.host || nn(e);
    return $p(t) ? t.host : t
}
function z0(e) {
    const t = rr(e);
    return Ii(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : en(t) && us(t) ? t : z0(t)
}
function Yo(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const i = z0(e)
      , o = i === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , s = lt(i);
    if (o) {
        const a = Ic(s);
        return t.concat(s, s.visualViewport || [], us(i) ? i : [], a && n ? Yo(a) : [])
    }
    return t.concat(i, Yo(i, [], n))
}
function Ic(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function B0(e) {
    const t = Bt(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const i = en(e)
      , o = i ? e.offsetWidth : n
      , s = i ? e.offsetHeight : r
      , a = Fa(n) !== o || Fa(r) !== s;
    return a && (n = o,
    r = s),
    {
        width: n,
        height: r,
        $: a
    }
}
function yf(e) {
    return zt(e) ? e : e.contextElement
}
function wi(e) {
    const t = yf(e);
    if (!en(t))
        return Zt(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: i, $: o} = B0(t);
    let s = (o ? Fa(n.width) : n.width) / r
      , a = (o ? Fa(n.height) : n.height) / i;
    return (!s || !Number.isFinite(s)) && (s = 1),
    (!a || !Number.isFinite(a)) && (a = 1),
    {
        x: s,
        y: a
    }
}
const QP = Zt(0);
function $0(e) {
    const t = lt(e);
    return !gf() || !t.visualViewport ? QP : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function YP(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== lt(e) ? !1 : t
}
function Vr(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const i = e.getBoundingClientRect()
      , o = yf(e);
    let s = Zt(1);
    t && (r ? zt(r) && (s = wi(r)) : s = wi(e));
    const a = YP(o, n, r) ? $0(o) : Zt(0);
    let l = (i.left + a.x) / s.x
      , u = (i.top + a.y) / s.y
      , c = i.width / s.x
      , d = i.height / s.y;
    if (o) {
        const f = lt(o)
          , h = r && zt(r) ? lt(r) : r;
        let v = f
          , g = Ic(v);
        for (; g && r && h !== v; ) {
            const x = wi(g)
              , m = g.getBoundingClientRect()
              , p = Bt(g)
              , y = m.left + (g.clientLeft + parseFloat(p.paddingLeft)) * x.x
              , S = m.top + (g.clientTop + parseFloat(p.paddingTop)) * x.y;
            l *= x.x,
            u *= x.y,
            c *= x.x,
            d *= x.y,
            l += y,
            u += S,
            v = lt(g),
            g = Ic(v)
        }
    }
    return za({
        width: c,
        height: d,
        x: l,
        y: u
    })
}
function vf(e, t) {
    const n = El(e).scrollLeft;
    return t ? t.left + n : Vr(nn(e)).left + n
}
function U0(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect()
      , i = r.left + t.scrollLeft - (n ? 0 : vf(e, r))
      , o = r.top + t.scrollTop;
    return {
        x: i,
        y: o
    }
}
function XP(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: i} = e;
    const o = i === "fixed"
      , s = nn(r)
      , a = t ? Sl(t.floating) : !1;
    if (r === s || a && o)
        return n;
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = Zt(1);
    const c = Zt(0)
      , d = en(r);
    if ((d || !d && !o) && ((Ki(r) !== "body" || us(s)) && (l = El(r)),
    en(r))) {
        const h = Vr(r);
        u = wi(r),
        c.x = h.x + r.clientLeft,
        c.y = h.y + r.clientTop
    }
    const f = s && !d && !o ? U0(s, l, !0) : Zt(0);
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + c.x + f.x,
        y: n.y * u.y - l.scrollTop * u.y + c.y + f.y
    }
}
function qP(e) {
    return Array.from(e.getClientRects())
}
function ZP(e) {
    const t = nn(e)
      , n = El(e)
      , r = e.ownerDocument.body
      , i = ot(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , o = ot(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let s = -n.scrollLeft + vf(e);
    const a = -n.scrollTop;
    return Bt(r).direction === "rtl" && (s += ot(t.clientWidth, r.clientWidth) - i),
    {
        width: i,
        height: o,
        x: s,
        y: a
    }
}
function JP(e, t) {
    const n = lt(e)
      , r = nn(e)
      , i = n.visualViewport;
    let o = r.clientWidth
      , s = r.clientHeight
      , a = 0
      , l = 0;
    if (i) {
        o = i.width,
        s = i.height;
        const u = gf();
        (!u || u && t === "fixed") && (a = i.offsetLeft,
        l = i.offsetTop)
    }
    return {
        width: o,
        height: s,
        x: a,
        y: l
    }
}
const ek = new Set(["absolute", "fixed"]);
function tk(e, t) {
    const n = Vr(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , i = n.left + e.clientLeft
      , o = en(e) ? wi(e) : Zt(1)
      , s = e.clientWidth * o.x
      , a = e.clientHeight * o.y
      , l = i * o.x
      , u = r * o.y;
    return {
        width: s,
        height: a,
        x: l,
        y: u
    }
}
function Up(e, t, n) {
    let r;
    if (t === "viewport")
        r = JP(e, n);
    else if (t === "document")
        r = ZP(nn(e));
    else if (zt(t))
        r = tk(t, n);
    else {
        const i = $0(e);
        r = {
            x: t.x - i.x,
            y: t.y - i.y,
            width: t.width,
            height: t.height
        }
    }
    return za(r)
}
function W0(e, t) {
    const n = rr(e);
    return n === t || !zt(n) || Ii(n) ? !1 : Bt(n).position === "fixed" || W0(n, t)
}
function nk(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = Yo(e, [], !1).filter(a => zt(a) && Ki(a) !== "body")
      , i = null;
    const o = Bt(e).position === "fixed";
    let s = o ? rr(e) : e;
    for (; zt(s) && !Ii(s); ) {
        const a = Bt(s)
          , l = mf(s);
        !l && a.position === "fixed" && (i = null),
        (o ? !l && !i : !l && a.position === "static" && !!i && ek.has(i.position) || us(s) && !l && W0(e, s)) ? r = r.filter(c => c !== s) : i = a,
        s = rr(s)
    }
    return t.set(e, r),
    r
}
function rk(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: i} = e;
    const s = [...n === "clippingAncestors" ? Sl(t) ? [] : nk(t, this._c) : [].concat(n), r]
      , a = s[0]
      , l = s.reduce( (u, c) => {
        const d = Up(t, c, i);
        return u.top = ot(d.top, u.top),
        u.right = nr(d.right, u.right),
        u.bottom = nr(d.bottom, u.bottom),
        u.left = ot(d.left, u.left),
        u
    }
    , Up(t, a, i));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}
function ik(e) {
    const {width: t, height: n} = B0(e);
    return {
        width: t,
        height: n
    }
}
function ok(e, t, n) {
    const r = en(t)
      , i = nn(t)
      , o = n === "fixed"
      , s = Vr(e, !0, o, t);
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = Zt(0);
    function u() {
        l.x = vf(i)
    }
    if (r || !r && !o)
        if ((Ki(t) !== "body" || us(i)) && (a = El(t)),
        r) {
            const h = Vr(t, !0, o, t);
            l.x = h.x + t.clientLeft,
            l.y = h.y + t.clientTop
        } else
            i && u();
    o && !r && i && u();
    const c = i && !r && !o ? U0(i, a) : Zt(0)
      , d = s.left + a.scrollLeft - l.x - c.x
      , f = s.top + a.scrollTop - l.y - c.y;
    return {
        x: d,
        y: f,
        width: s.width,
        height: s.height
    }
}
function du(e) {
    return Bt(e).position === "static"
}
function Wp(e, t) {
    if (!en(e) || Bt(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return nn(e) === n && (n = n.ownerDocument.body),
    n
}
function H0(e, t) {
    const n = lt(e);
    if (Sl(e))
        return n;
    if (!en(e)) {
        let i = rr(e);
        for (; i && !Ii(i); ) {
            if (zt(i) && !du(i))
                return i;
            i = rr(i)
        }
        return n
    }
    let r = Wp(e, t);
    for (; r && BP(r) && du(r); )
        r = Wp(r, t);
    return r && Ii(r) && du(r) && !mf(r) ? n : r || KP(e) || n
}
const sk = async function(e) {
    const t = this.getOffsetParent || H0
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: ok(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function ak(e) {
    return Bt(e).direction === "rtl"
}
const lk = {
    convertOffsetParentRelativeRectToViewportRelativeRect: XP,
    getDocumentElement: nn,
    getClippingRect: rk,
    getOffsetParent: H0,
    getElementRects: sk,
    getClientRects: qP,
    getDimensions: ik,
    getScale: wi,
    isElement: zt,
    isRTL: ak
};
function K0(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}
function uk(e, t) {
    let n = null, r;
    const i = nn(e);
    function o() {
        var a;
        clearTimeout(r),
        (a = n) == null || a.disconnect(),
        n = null
    }
    function s(a, l) {
        a === void 0 && (a = !1),
        l === void 0 && (l = 1),
        o();
        const u = e.getBoundingClientRect()
          , {left: c, top: d, width: f, height: h} = u;
        if (a || t(),
        !f || !h)
            return;
        const v = _s(d)
          , g = _s(i.clientWidth - (c + f))
          , x = _s(i.clientHeight - (d + h))
          , m = _s(c)
          , y = {
            rootMargin: -v + "px " + -g + "px " + -x + "px " + -m + "px",
            threshold: ot(0, nr(1, l)) || 1
        };
        let S = !0;
        function C(T) {
            const b = T[0].intersectionRatio;
            if (b !== l) {
                if (!S)
                    return s();
                b ? s(!1, b) : r = setTimeout( () => {
                    s(!1, 1e-7)
                }
                , 1e3)
            }
            b === 1 && !K0(u, e.getBoundingClientRect()) && s(),
            S = !1
        }
        try {
            n = new IntersectionObserver(C,{
                ...y,
                root: i.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(C,y)
        }
        n.observe(e)
    }
    return s(!0),
    o
}
function ck(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: i=!0, ancestorResize: o=!0, elementResize: s=typeof ResizeObserver == "function", layoutShift: a=typeof IntersectionObserver == "function", animationFrame: l=!1} = r
      , u = yf(e)
      , c = i || o ? [...u ? Yo(u) : [], ...Yo(t)] : [];
    c.forEach(m => {
        i && m.addEventListener("scroll", n, {
            passive: !0
        }),
        o && m.addEventListener("resize", n)
    }
    );
    const d = u && a ? uk(u, n) : null;
    let f = -1
      , h = null;
    s && (h = new ResizeObserver(m => {
        let[p] = m;
        p && p.target === u && h && (h.unobserve(t),
        cancelAnimationFrame(f),
        f = requestAnimationFrame( () => {
            var y;
            (y = h) == null || y.observe(t)
        }
        )),
        n()
    }
    ),
    u && !l && h.observe(u),
    h.observe(t));
    let v, g = l ? Vr(e) : null;
    l && x();
    function x() {
        const m = Vr(e);
        g && !K0(g, m) && n(),
        g = m,
        v = requestAnimationFrame(x)
    }
    return n(),
    () => {
        var m;
        c.forEach(p => {
            i && p.removeEventListener("scroll", n),
            o && p.removeEventListener("resize", n)
        }
        ),
        d == null || d(),
        (m = h) == null || m.disconnect(),
        h = null,
        l && cancelAnimationFrame(v)
    }
}
const dk = jP
  , fk = IP
  , hk = DP
  , pk = FP
  , mk = LP
  , Hp = NP
  , gk = VP
  , yk = (e, t, n) => {
    const r = new Map
      , i = {
        platform: lk,
        ...n
    }
      , o = {
        ...i.platform,
        _c: r
    };
    return MP(e, t, {
        ...i,
        platform: o
    })
}
;
var vk = typeof document < "u"
  , xk = function() {}
  , ia = vk ? w.useLayoutEffect : xk;
function Ba(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, i;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!Ba(e[r], t[r]))
                    return !1;
            return !0
        }
        if (i = Object.keys(e),
        n = i.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, i[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const o = i[r];
            if (!(o === "_owner" && e.$$typeof) && !Ba(e[o], t[o]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function G0(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function Kp(e, t) {
    const n = G0(e);
    return Math.round(t * n) / n
}
function fu(e) {
    const t = w.useRef(e);
    return ia( () => {
        t.current = e
    }
    ),
    t
}
function wk(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: i, elements: {reference: o, floating: s}={}, transform: a=!0, whileElementsMounted: l, open: u} = e
      , [c,d] = w.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [f,h] = w.useState(r);
    Ba(f, r) || h(r);
    const [v,g] = w.useState(null)
      , [x,m] = w.useState(null)
      , p = w.useCallback(P => {
        P !== T.current && (T.current = P,
        g(P))
    }
    , [])
      , y = w.useCallback(P => {
        P !== b.current && (b.current = P,
        m(P))
    }
    , [])
      , S = o || v
      , C = s || x
      , T = w.useRef(null)
      , b = w.useRef(null)
      , k = w.useRef(c)
      , D = l != null
      , R = fu(l)
      , V = fu(i)
      , j = fu(u)
      , U = w.useCallback( () => {
        if (!T.current || !b.current)
            return;
        const P = {
            placement: t,
            strategy: n,
            middleware: f
        };
        V.current && (P.platform = V.current),
        yk(T.current, b.current, P).then(A => {
            const I = {
                ...A,
                isPositioned: j.current !== !1
            };
            O.current && !Ba(k.current, I) && (k.current = I,
            as.flushSync( () => {
                d(I)
            }
            ))
        }
        )
    }
    , [f, t, n, V, j]);
    ia( () => {
        u === !1 && k.current.isPositioned && (k.current.isPositioned = !1,
        d(P => ({
            ...P,
            isPositioned: !1
        })))
    }
    , [u]);
    const O = w.useRef(!1);
    ia( () => (O.current = !0,
    () => {
        O.current = !1
    }
    ), []),
    ia( () => {
        if (S && (T.current = S),
        C && (b.current = C),
        S && C) {
            if (R.current)
                return R.current(S, C, U);
            U()
        }
    }
    , [S, C, U, R, D]);
    const W = w.useMemo( () => ({
        reference: T,
        floating: b,
        setReference: p,
        setFloating: y
    }), [p, y])
      , z = w.useMemo( () => ({
        reference: S,
        floating: C
    }), [S, C])
      , H = w.useMemo( () => {
        const P = {
            position: n,
            left: 0,
            top: 0
        };
        if (!z.floating)
            return P;
        const A = Kp(z.floating, c.x)
          , I = Kp(z.floating, c.y);
        return a ? {
            ...P,
            transform: "translate(" + A + "px, " + I + "px)",
            ...G0(z.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: A,
            top: I
        }
    }
    , [n, a, z.floating, c.x, c.y]);
    return w.useMemo( () => ({
        ...c,
        update: U,
        refs: W,
        elements: z,
        floatingStyles: H
    }), [c, U, W, z, H])
}
const Sk = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: i} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? Hp({
                element: r.current,
                padding: i
            }).fn(n) : {} : r ? Hp({
                element: r,
                padding: i
            }).fn(n) : {}
        }
    }
}
  , Ek = (e, t) => ({
    ...dk(e),
    options: [e, t]
})
  , Ck = (e, t) => ({
    ...fk(e),
    options: [e, t]
})
  , Tk = (e, t) => ({
    ...gk(e),
    options: [e, t]
})
  , bk = (e, t) => ({
    ...hk(e),
    options: [e, t]
})
  , Pk = (e, t) => ({
    ...pk(e),
    options: [e, t]
})
  , kk = (e, t) => ({
    ...mk(e),
    options: [e, t]
})
  , Rk = (e, t) => ({
    ...Sk(e),
    options: [e, t]
});
var Ak = "Arrow"
  , Q0 = w.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: i=5, ...o} = e;
    return E.jsx(rt.svg, {
        ...o,
        ref: t,
        width: r,
        height: i,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : E.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
Q0.displayName = Ak;
var Mk = Q0;
function Nk(e) {
    const [t,n] = w.useState(void 0);
    return tr( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(i => {
                if (!Array.isArray(i) || !i.length)
                    return;
                const o = i[0];
                let s, a;
                if ("borderBoxSize"in o) {
                    const l = o.borderBoxSize
                      , u = Array.isArray(l) ? l[0] : l;
                    s = u.inlineSize,
                    a = u.blockSize
                } else
                    s = e.offsetWidth,
                    a = e.offsetHeight;
                n({
                    width: s,
                    height: a
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var Y0 = "Popper"
  , [X0,q0] = yl(Y0)
  , [xD,Z0] = X0(Y0)
  , J0 = "PopperAnchor"
  , ex = w.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...i} = e
      , o = Z0(J0, n)
      , s = w.useRef(null)
      , a = _t(t, s);
    return w.useEffect( () => {
        o.onAnchorChange((r == null ? void 0 : r.current) || s.current)
    }
    ),
    r ? null : E.jsx(rt.div, {
        ...i,
        ref: a
    })
}
);
ex.displayName = J0;
var xf = "PopperContent"
  , [Dk,Lk] = X0(xf)
  , tx = w.forwardRef( (e, t) => {
    var ee, Br, xn, cr, wn, $r;
    const {__scopePopper: n, side: r="bottom", sideOffset: i=0, align: o="center", alignOffset: s=0, arrowPadding: a=0, avoidCollisions: l=!0, collisionBoundary: u=[], collisionPadding: c=0, sticky: d="partial", hideWhenDetached: f=!1, updatePositionStrategy: h="optimized", onPlaced: v, ...g} = e
      , x = Z0(xf, n)
      , [m,p] = w.useState(null)
      , y = _t(t, Sn => p(Sn))
      , [S,C] = w.useState(null)
      , T = Nk(S)
      , b = (T == null ? void 0 : T.width) ?? 0
      , k = (T == null ? void 0 : T.height) ?? 0
      , D = r + (o !== "center" ? "-" + o : "")
      , R = typeof c == "number" ? c : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...c
    }
      , V = Array.isArray(u) ? u : [u]
      , j = V.length > 0
      , U = {
        padding: R,
        boundary: V.filter(jk),
        altBoundary: j
    }
      , {refs: O, floatingStyles: W, placement: z, isPositioned: H, middlewareData: P} = wk({
        strategy: "fixed",
        placement: D,
        whileElementsMounted: (...Sn) => ck(...Sn, {
            animationFrame: h === "always"
        }),
        elements: {
            reference: x.anchor
        },
        middleware: [Ek({
            mainAxis: i + k,
            alignmentAxis: s
        }), l && Ck({
            mainAxis: !0,
            crossAxis: !1,
            limiter: d === "partial" ? Tk() : void 0,
            ...U
        }), l && bk({
            ...U
        }), Pk({
            ...U,
            apply: ({elements: Sn, rects: ps, availableWidth: Al, availableHeight: ms}) => {
                const {width: Ml, height: Xi} = ps.reference
                  , Ur = Sn.floating.style;
                Ur.setProperty("--radix-popper-available-width", `${Al}px`),
                Ur.setProperty("--radix-popper-available-height", `${ms}px`),
                Ur.setProperty("--radix-popper-anchor-width", `${Ml}px`),
                Ur.setProperty("--radix-popper-anchor-height", `${Xi}px`)
            }
        }), S && Rk({
            element: S,
            padding: a
        }), Ik({
            arrowWidth: b,
            arrowHeight: k
        }), f && kk({
            strategy: "referenceHidden",
            ...U
        })]
    })
      , [A,I] = ix(z)
      , $ = er(v);
    tr( () => {
        H && ($ == null || $())
    }
    , [H, $]);
    const B = (ee = P.arrow) == null ? void 0 : ee.x
      , Y = (Br = P.arrow) == null ? void 0 : Br.y
      , q = ((xn = P.arrow) == null ? void 0 : xn.centerOffset) !== 0
      , [ve,De] = w.useState();
    return tr( () => {
        m && De(window.getComputedStyle(m).zIndex)
    }
    , [m]),
    E.jsx("div", {
        ref: O.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...W,
            transform: H ? W.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: ve,
            "--radix-popper-transform-origin": [(cr = P.transformOrigin) == null ? void 0 : cr.x, (wn = P.transformOrigin) == null ? void 0 : wn.y].join(" "),
            ...(($r = P.hide) == null ? void 0 : $r.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: E.jsx(Dk, {
            scope: n,
            placedSide: A,
            onArrowChange: C,
            arrowX: B,
            arrowY: Y,
            shouldHideArrow: q,
            children: E.jsx(rt.div, {
                "data-side": A,
                "data-align": I,
                ...g,
                ref: y,
                style: {
                    ...g.style,
                    animation: H ? void 0 : "none"
                }
            })
        })
    })
}
);
tx.displayName = xf;
var nx = "PopperArrow"
  , Ok = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , rx = w.forwardRef(function(t, n) {
    const {__scopePopper: r, ...i} = t
      , o = Lk(nx, r)
      , s = Ok[o.placedSide];
    return E.jsx("span", {
        ref: o.onArrowChange,
        style: {
            position: "absolute",
            left: o.arrowX,
            top: o.arrowY,
            [s]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[o.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[o.placedSide],
            visibility: o.shouldHideArrow ? "hidden" : void 0
        },
        children: E.jsx(Mk, {
            ...i,
            ref: n,
            style: {
                ...i.style,
                display: "block"
            }
        })
    })
});
rx.displayName = nx;
function jk(e) {
    return e !== null
}
var Ik = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var x, m, p;
        const {placement: n, rects: r, middlewareData: i} = t
          , s = ((x = i.arrow) == null ? void 0 : x.centerOffset) !== 0
          , a = s ? 0 : e.arrowWidth
          , l = s ? 0 : e.arrowHeight
          , [u,c] = ix(n)
          , d = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c]
          , f = (((m = i.arrow) == null ? void 0 : m.x) ?? 0) + a / 2
          , h = (((p = i.arrow) == null ? void 0 : p.y) ?? 0) + l / 2;
        let v = ""
          , g = "";
        return u === "bottom" ? (v = s ? d : `${f}px`,
        g = `${-l}px`) : u === "top" ? (v = s ? d : `${f}px`,
        g = `${r.floating.height + l}px`) : u === "right" ? (v = `${-l}px`,
        g = s ? d : `${h}px`) : u === "left" && (v = `${r.floating.width + l}px`,
        g = s ? d : `${h}px`),
        {
            data: {
                x: v,
                y: g
            }
        }
    }
});
function ix(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var Vk = ex
  , Fk = tx
  , _k = rx
  , [Cl,wD] = yl("Tooltip", [q0])
  , wf = q0()
  , ox = "TooltipProvider"
  , zk = 700
  , Gp = "tooltip.open"
  , [Bk,sx] = Cl(ox)
  , ax = e => {
    const {__scopeTooltip: t, delayDuration: n=zk, skipDelayDuration: r=300, disableHoverableContent: i=!1, children: o} = e
      , s = w.useRef(!0)
      , a = w.useRef(!1)
      , l = w.useRef(0);
    return w.useEffect( () => {
        const u = l.current;
        return () => window.clearTimeout(u)
    }
    , []),
    E.jsx(Bk, {
        scope: t,
        isOpenDelayedRef: s,
        delayDuration: n,
        onOpen: w.useCallback( () => {
            window.clearTimeout(l.current),
            s.current = !1
        }
        , []),
        onClose: w.useCallback( () => {
            window.clearTimeout(l.current),
            l.current = window.setTimeout( () => s.current = !0, r)
        }
        , [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: w.useCallback(u => {
            a.current = u
        }
        , []),
        disableHoverableContent: i,
        children: o
    })
}
;
ax.displayName = ox;
var lx = "Tooltip"
  , [SD,Tl] = Cl(lx)
  , Vc = "TooltipTrigger"
  , $k = w.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , i = Tl(Vc, n)
      , o = sx(Vc, n)
      , s = wf(n)
      , a = w.useRef(null)
      , l = _t(t, a, i.onTriggerChange)
      , u = w.useRef(!1)
      , c = w.useRef(!1)
      , d = w.useCallback( () => u.current = !1, []);
    return w.useEffect( () => () => document.removeEventListener("pointerup", d), [d]),
    E.jsx(Vk, {
        asChild: !0,
        ...s,
        children: E.jsx(rt.button, {
            "aria-describedby": i.open ? i.contentId : void 0,
            "data-state": i.stateAttribute,
            ...r,
            ref: l,
            onPointerMove: Ce(e.onPointerMove, f => {
                f.pointerType !== "touch" && !c.current && !o.isPointerInTransitRef.current && (i.onTriggerEnter(),
                c.current = !0)
            }
            ),
            onPointerLeave: Ce(e.onPointerLeave, () => {
                i.onTriggerLeave(),
                c.current = !1
            }
            ),
            onPointerDown: Ce(e.onPointerDown, () => {
                i.open && i.onClose(),
                u.current = !0,
                document.addEventListener("pointerup", d, {
                    once: !0
                })
            }
            ),
            onFocus: Ce(e.onFocus, () => {
                u.current || i.onOpen()
            }
            ),
            onBlur: Ce(e.onBlur, i.onClose),
            onClick: Ce(e.onClick, i.onClose)
        })
    })
}
);
$k.displayName = Vc;
var Uk = "TooltipPortal"
  , [ED,Wk] = Cl(Uk, {
    forceMount: void 0
})
  , Vi = "TooltipContent"
  , ux = w.forwardRef( (e, t) => {
    const n = Wk(Vi, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: i="top", ...o} = e
      , s = Tl(Vi, e.__scopeTooltip);
    return E.jsx(af, {
        present: r || s.open,
        children: s.disableHoverableContent ? E.jsx(cx, {
            side: i,
            ...o,
            ref: t
        }) : E.jsx(Hk, {
            side: i,
            ...o,
            ref: t
        })
    })
}
)
  , Hk = w.forwardRef( (e, t) => {
    const n = Tl(Vi, e.__scopeTooltip)
      , r = sx(Vi, e.__scopeTooltip)
      , i = w.useRef(null)
      , o = _t(t, i)
      , [s,a] = w.useState(null)
      , {trigger: l, onClose: u} = n
      , c = i.current
      , {onPointerInTransitChange: d} = r
      , f = w.useCallback( () => {
        a(null),
        d(!1)
    }
    , [d])
      , h = w.useCallback( (v, g) => {
        const x = v.currentTarget
          , m = {
            x: v.clientX,
            y: v.clientY
        }
          , p = Xk(m, x.getBoundingClientRect())
          , y = qk(m, p)
          , S = Zk(g.getBoundingClientRect())
          , C = e2([...y, ...S]);
        a(C),
        d(!0)
    }
    , [d]);
    return w.useEffect( () => () => f(), [f]),
    w.useEffect( () => {
        if (l && c) {
            const v = x => h(x, c)
              , g = x => h(x, l);
            return l.addEventListener("pointerleave", v),
            c.addEventListener("pointerleave", g),
            () => {
                l.removeEventListener("pointerleave", v),
                c.removeEventListener("pointerleave", g)
            }
        }
    }
    , [l, c, h, f]),
    w.useEffect( () => {
        if (s) {
            const v = g => {
                const x = g.target
                  , m = {
                    x: g.clientX,
                    y: g.clientY
                }
                  , p = (l == null ? void 0 : l.contains(x)) || (c == null ? void 0 : c.contains(x))
                  , y = !Jk(m, s);
                p ? f() : y && (f(),
                u())
            }
            ;
            return document.addEventListener("pointermove", v),
            () => document.removeEventListener("pointermove", v)
        }
    }
    , [l, c, s, u, f]),
    E.jsx(cx, {
        ...e,
        ref: o
    })
}
)
  , [Kk,Gk] = Cl(lx, {
    isInside: !1
})
  , Qk = AT("TooltipContent")
  , cx = w.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": i, onEscapeKeyDown: o, onPointerDownOutside: s, ...a} = e
      , l = Tl(Vi, n)
      , u = wf(n)
      , {onClose: c} = l;
    return w.useEffect( () => (document.addEventListener(Gp, c),
    () => document.removeEventListener(Gp, c)), [c]),
    w.useEffect( () => {
        if (l.trigger) {
            const d = f => {
                const h = f.target;
                h != null && h.contains(l.trigger) && c()
            }
            ;
            return window.addEventListener("scroll", d, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", d, {
                capture: !0
            })
        }
    }
    , [l.trigger, c]),
    E.jsx(sf, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: o,
        onPointerDownOutside: s,
        onFocusOutside: d => d.preventDefault(),
        onDismiss: c,
        children: E.jsxs(Fk, {
            "data-state": l.stateAttribute,
            ...u,
            ...a,
            ref: t,
            style: {
                ...a.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [E.jsx(Qk, {
                children: r
            }), E.jsx(Kk, {
                scope: n,
                isInside: !0,
                children: E.jsx(eb, {
                    id: l.contentId,
                    role: "tooltip",
                    children: i || r
                })
            })]
        })
    })
}
);
ux.displayName = Vi;
var dx = "TooltipArrow"
  , Yk = w.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , i = wf(n);
    return Gk(dx, n).isInside ? null : E.jsx(_k, {
        ...i,
        ...r,
        ref: t
    })
}
);
Yk.displayName = dx;
function Xk(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , i = Math.abs(t.right - e.x)
      , o = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, o)) {
    case o:
        return "left";
    case i:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function qk(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function Zk(e) {
    const {top: t, right: n, bottom: r, left: i} = e;
    return [{
        x: i,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: i,
        y: r
    }]
}
function Jk(e, t) {
    const {x: n, y: r} = e;
    let i = !1;
    for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
        const a = t[o]
          , l = t[s]
          , u = a.x
          , c = a.y
          , d = l.x
          , f = l.y;
        c > r != f > r && n < (d - u) * (r - c) / (f - c) + u && (i = !i)
    }
    return i
}
function e2(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    t2(t)
}
function t2(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const i = e[r];
        for (; t.length >= 2; ) {
            const o = t[t.length - 1]
              , s = t[t.length - 2];
            if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x))
                t.pop();
            else
                break
        }
        t.push(i)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const i = e[r];
        for (; n.length >= 2; ) {
            const o = n[n.length - 1]
              , s = n[n.length - 2];
            if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x))
                n.pop();
            else
                break
        }
        n.push(i)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var n2 = ax
  , fx = ux;
const r2 = n2
  , i2 = w.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => E.jsx(fx, {
    ref: r,
    sideOffset: t,
    className: zr("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
i2.displayName = fx.displayName;
const hx = w.createContext({});
function o2(e) {
    const t = w.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const s2 = typeof window < "u"
  , a2 = s2 ? w.useLayoutEffect : w.useEffect
  , Sf = w.createContext(null);
function Ef(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function $a(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const tn = (e, t, n) => n > t ? t : n < e ? e : n;
let bl = () => {}
  , Fi = () => {}
;
const ir = {}
  , px = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function mx(e) {
    return typeof e == "object" && e !== null
}
const gx = e => /^0[^.\s]+$/u.test(e);
function yx(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const xt = e => e
  , l2 = (e, t) => n => t(e(n))
  , cs = (...e) => e.reduce(l2)
  , Xo = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
;
class Cf {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return Ef(this.subscriptions, t),
        () => $a(this.subscriptions, t)
    }
    notify(t, n, r) {
        const i = this.subscriptions.length;
        if (i)
            if (i === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let o = 0; o < i; o++) {
                    const s = this.subscriptions[o];
                    s && s(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const tt = e => e * 1e3
  , yt = e => e / 1e3;
function vx(e, t) {
    return t ? e * (1e3 / t) : 0
}
const xx = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , u2 = 1e-7
  , c2 = 12;
function d2(e, t, n, r, i) {
    let o, s, a = 0;
    do
        s = t + (n - t) / 2,
        o = xx(s, r, i) - e,
        o > 0 ? n = s : t = s;
    while (Math.abs(o) > u2 && ++a < c2);
    return s
}
function ds(e, t, n, r) {
    if (e === t && n === r)
        return xt;
    const i = o => d2(o, 0, 1, e, n);
    return o => o === 0 || o === 1 ? o : xx(i(o), t, r)
}
const wx = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , Sx = e => t => 1 - e(1 - t)
  , Ex = ds(.33, 1.53, .69, .99)
  , Tf = Sx(Ex)
  , Cx = wx(Tf)
  , Tx = e => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * Tf(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , bf = e => 1 - Math.sin(Math.acos(e))
  , bx = Sx(bf)
  , Px = wx(bf)
  , f2 = ds(.42, 0, 1, 1)
  , h2 = ds(0, 0, .58, 1)
  , kx = ds(.42, 0, .58, 1)
  , p2 = e => Array.isArray(e) && typeof e[0] != "number"
  , Rx = e => Array.isArray(e) && typeof e[0] == "number"
  , Qp = {
    linear: xt,
    easeIn: f2,
    easeInOut: kx,
    easeOut: h2,
    circIn: bf,
    circInOut: Px,
    circOut: bx,
    backIn: Tf,
    backInOut: Cx,
    backOut: Ex,
    anticipate: Tx
}
  , m2 = e => typeof e == "string"
  , Yp = e => {
    if (Rx(e)) {
        Fi(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
        const [t,n,r,i] = e;
        return ds(t, n, r, i)
    } else if (m2(e))
        return Fi(Qp[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"),
        Qp[e];
    return e
}
  , zs = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"]
  , Xp = {
    value: null,
    addProjectionMetrics: null
};
function g2(e, t) {
    let n = new Set
      , r = new Set
      , i = !1
      , o = !1;
    const s = new WeakSet;
    let a = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , l = 0;
    function u(d) {
        s.has(d) && (c.schedule(d),
        e()),
        l++,
        d(a)
    }
    const c = {
        schedule: (d, f=!1, h=!1) => {
            const g = h && i ? n : r;
            return f && s.add(d),
            g.add(d),
            d
        }
        ,
        cancel: d => {
            r.delete(d),
            s.delete(d)
        }
        ,
        process: d => {
            if (a = d,
            i) {
                o = !0;
                return
            }
            i = !0;
            const f = n;
            n = r,
            r = f,
            n.forEach(u),
            t && Xp.value && Xp.value.frameloop[t].push(l),
            l = 0,
            n.clear(),
            i = !1,
            o && (o = !1,
            c.process(d))
        }
    };
    return c
}
const y2 = 40;
function Ax(e, t) {
    let n = !1
      , r = !0;
    const i = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , o = () => n = !0
      , s = zs.reduce( (y, S) => (y[S] = g2(o, t ? S : void 0),
    y), {})
      , {setup: a, read: l, resolveKeyframes: u, preUpdate: c, update: d, preRender: f, render: h, postRender: v} = s
      , g = () => {
        const y = ir.useManualTiming
          , S = y ? i.timestamp : performance.now();
        n = !1,
        y || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(S - i.timestamp, y2), 1)),
        i.timestamp = S,
        i.isProcessing = !0,
        a.process(i),
        l.process(i),
        u.process(i),
        c.process(i),
        d.process(i),
        f.process(i),
        h.process(i),
        v.process(i),
        i.isProcessing = !1,
        n && t && (r = !1,
        e(g))
    }
      , x = () => {
        n = !0,
        r = !0,
        i.isProcessing || e(g)
    }
    ;
    return {
        schedule: zs.reduce( (y, S) => {
            const C = s[S];
            return y[S] = (T, b=!1, k=!1) => (n || x(),
            C.schedule(T, b, k)),
            y
        }
        , {}),
        cancel: y => {
            for (let S = 0; S < zs.length; S++)
                s[zs[S]].cancel(y)
        }
        ,
        state: i,
        steps: s
    }
}
const {schedule: ie, cancel: or, state: Re, steps: hu} = Ax(typeof requestAnimationFrame < "u" ? requestAnimationFrame : xt, !0);
let oa;
function v2() {
    oa = void 0
}
const $e = {
    now: () => (oa === void 0 && $e.set(Re.isProcessing || ir.useManualTiming ? Re.timestamp : performance.now()),
    oa),
    set: e => {
        oa = e,
        queueMicrotask(v2)
    }
}
  , Mx = e => t => typeof t == "string" && t.startsWith(e)
  , Nx = Mx("--")
  , x2 = Mx("var(--")
  , Pf = e => x2(e) ? w2.test(e.split("/*")[0].trim()) : !1
  , w2 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function qp(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const Gi = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , qo = {
    ...Gi,
    transform: e => tn(0, 1, e)
}
  , Bs = {
    ...Gi,
    default: 1
}
  , bo = e => Math.round(e * 1e5) / 1e5
  , kf = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function S2(e) {
    return e == null
}
const E2 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , Rf = (e, t) => n => !!(typeof n == "string" && E2.test(n) && n.startsWith(e) || t && !S2(n) && Object.prototype.hasOwnProperty.call(n, t))
  , Dx = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [i,o,s,a] = r.match(kf);
    return {
        [e]: parseFloat(i),
        [t]: parseFloat(o),
        [n]: parseFloat(s),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , C2 = e => tn(0, 255, e)
  , pu = {
    ...Gi,
    transform: e => Math.round(C2(e))
}
  , wr = {
    test: Rf("rgb", "red"),
    parse: Dx("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + pu.transform(e) + ", " + pu.transform(t) + ", " + pu.transform(n) + ", " + bo(qo.transform(r)) + ")"
};
function T2(e) {
    let t = ""
      , n = ""
      , r = ""
      , i = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    i = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    i = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    i += i),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
const Fc = {
    test: Rf("#"),
    parse: T2,
    transform: wr.transform
}
  , fs = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , An = fs("deg")
  , Jt = fs("%")
  , _ = fs("px")
  , b2 = fs("vh")
  , P2 = fs("vw")
  , Zp = {
    ...Jt,
    parse: e => Jt.parse(e) / 100,
    transform: e => Jt.transform(e * 100)
}
  , ai = {
    test: Rf("hsl", "hue"),
    parse: Dx("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + Jt.transform(bo(t)) + ", " + Jt.transform(bo(n)) + ", " + bo(qo.transform(r)) + ")"
}
  , xe = {
    test: e => wr.test(e) || Fc.test(e) || ai.test(e),
    parse: e => wr.test(e) ? wr.parse(e) : ai.test(e) ? ai.parse(e) : Fc.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? wr.transform(e) : ai.transform(e),
    getAnimatableNone: e => {
        const t = xe.parse(e);
        return t.alpha = 0,
        xe.transform(t)
    }
}
  , k2 = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function R2(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(kf)) == null ? void 0 : t.length) || 0) + (((n = e.match(k2)) == null ? void 0 : n.length) || 0) > 0
}
const Lx = "number"
  , Ox = "color"
  , A2 = "var"
  , M2 = "var("
  , Jp = "${}"
  , N2 = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function _i(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , i = [];
    let o = 0;
    const a = t.replace(N2, l => (xe.test(l) ? (r.color.push(o),
    i.push(Ox),
    n.push(xe.parse(l))) : l.startsWith(M2) ? (r.var.push(o),
    i.push(A2),
    n.push(l)) : (r.number.push(o),
    i.push(Lx),
    n.push(parseFloat(l))),
    ++o,
    Jp)).split(Jp);
    return {
        values: n,
        split: a,
        indexes: r,
        types: i
    }
}
function D2(e) {
    return _i(e).values
}
function jx({split: e, types: t}) {
    const n = e.length;
    return r => {
        let i = "";
        for (let o = 0; o < n; o++)
            if (i += e[o],
            r[o] !== void 0) {
                const s = t[o];
                s === Lx ? i += bo(r[o]) : s === Ox ? i += xe.transform(r[o]) : i += r[o]
            }
        return i
    }
}
function L2(e) {
    return jx(_i(e))
}
const O2 = e => typeof e == "number" ? 0 : xe.test(e) ? xe.getAnimatableNone(e) : e
  , j2 = (e, t) => typeof e == "number" ? t != null && t.trim().endsWith("/") ? e : 0 : O2(e);
function I2(e) {
    const t = _i(e);
    return jx(t)(t.values.map( (r, i) => j2(r, t.split[i])))
}
const Vt = {
    test: R2,
    parse: D2,
    createTransformer: L2,
    getAnimatableNone: I2
};
function mu(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function V2({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let i = 0
      , o = 0
      , s = 0;
    if (!t)
        i = o = s = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t
          , l = 2 * n - a;
        i = mu(l, a, e + 1 / 3),
        o = mu(l, a, e),
        s = mu(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(o * 255),
        blue: Math.round(s * 255),
        alpha: r
    }
}
function Ua(e, t) {
    return n => n > 0 ? t : e
}
const fe = (e, t, n) => e + (t - e) * n
  , gu = (e, t, n) => {
    const r = e * e
      , i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i)
}
  , F2 = [Fc, wr, ai]
  , _2 = e => F2.find(t => t.test(e));
function em(e) {
    const t = _2(e);
    if (bl(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"),
    !t)
        return !1;
    let n = t.parse(e);
    return t === ai && (n = V2(n)),
    n
}
const tm = (e, t) => {
    const n = em(e)
      , r = em(t);
    if (!n || !r)
        return Ua(e, t);
    const i = {
        ...n
    };
    return o => (i.red = gu(n.red, r.red, o),
    i.green = gu(n.green, r.green, o),
    i.blue = gu(n.blue, r.blue, o),
    i.alpha = fe(n.alpha, r.alpha, o),
    wr.transform(i))
}
  , _c = new Set(["none", "hidden"]);
function z2(e, t) {
    return _c.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function B2(e, t) {
    return n => fe(e, t, n)
}
function Af(e) {
    return typeof e == "number" ? B2 : typeof e == "string" ? Pf(e) ? Ua : xe.test(e) ? tm : W2 : Array.isArray(e) ? Ix : typeof e == "object" ? xe.test(e) ? tm : $2 : Ua
}
function Ix(e, t) {
    const n = [...e]
      , r = n.length
      , i = e.map( (o, s) => Af(o)(o, t[s]));
    return o => {
        for (let s = 0; s < r; s++)
            n[s] = i[s](o);
        return n
    }
}
function $2(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = Af(e[i])(e[i], t[i]));
    return i => {
        for (const o in r)
            n[o] = r[o](i);
        return n
    }
}
function U2(e, t) {
    const n = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let i = 0; i < t.values.length; i++) {
        const o = t.types[i]
          , s = e.indexes[o][r[o]]
          , a = e.values[s] ?? 0;
        n[i] = a,
        r[o]++
    }
    return n
}
const W2 = (e, t) => {
    const n = Vt.createTransformer(t)
      , r = _i(e)
      , i = _i(t);
    return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? _c.has(e) && !i.values.length || _c.has(t) && !r.values.length ? z2(e, t) : cs(Ix(U2(r, i), i.values), n) : (bl(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"),
    Ua(e, t))
}
;
function Vx(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? fe(e, t, n) : Af(e)(e, t)
}
const H2 = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: (n=!0) => ie.update(t, n),
        stop: () => or(t),
        now: () => Re.isProcessing ? Re.timestamp : $e.now()
    }
}
  , Fx = (e, t, n=10) => {
    let r = "";
    const i = Math.max(Math.round(t / n), 2);
    for (let o = 0; o < i; o++)
        r += Math.round(e(o / (i - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
  , Wa = 2e4;
function Mf(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Wa; )
        t += n,
        r = e.next(t);
    return t >= Wa ? 1 / 0 : t
}
function K2(e, t=100, n) {
    const r = n({
        ...e,
        keyframes: [0, t]
    })
      , i = Math.min(Mf(r), Wa);
    return {
        type: "keyframes",
        ease: o => r.next(i * o).value / t,
        duration: yt(i)
    }
}
const ce = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
};
function zc(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const G2 = 12;
function Q2(e, t, n) {
    let r = n;
    for (let i = 1; i < G2; i++)
        r = r - e(r) / t(r);
    return r
}
const yu = .001;
function Y2({duration: e=ce.duration, bounce: t=ce.bounce, velocity: n=ce.velocity, mass: r=ce.mass}) {
    let i, o;
    bl(e <= tt(ce.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    let s = 1 - t;
    s = tn(ce.minDamping, ce.maxDamping, s),
    e = tn(ce.minDuration, ce.maxDuration, yt(e)),
    s < 1 ? (i = u => {
        const c = u * s
          , d = c * e
          , f = c - n
          , h = zc(u, s)
          , v = Math.exp(-d);
        return yu - f / h * v
    }
    ,
    o = u => {
        const d = u * s * e
          , f = d * n + n
          , h = Math.pow(s, 2) * Math.pow(u, 2) * e
          , v = Math.exp(-d)
          , g = zc(Math.pow(u, 2), s);
        return (-i(u) + yu > 0 ? -1 : 1) * ((f - h) * v) / g
    }
    ) : (i = u => {
        const c = Math.exp(-u * e)
          , d = (u - n) * e + 1;
        return -yu + c * d
    }
    ,
    o = u => {
        const c = Math.exp(-u * e)
          , d = (n - u) * (e * e);
        return c * d
    }
    );
    const a = 5 / e
      , l = Q2(i, o, a);
    if (e = tt(e),
    isNaN(l))
        return {
            stiffness: ce.stiffness,
            damping: ce.damping,
            duration: e
        };
    {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: s * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const X2 = ["duration", "bounce"]
  , q2 = ["stiffness", "damping", "mass"];
function nm(e, t) {
    return t.some(n => e[n] !== void 0)
}
function Z2(e) {
    let t = {
        velocity: ce.velocity,
        stiffness: ce.stiffness,
        damping: ce.damping,
        mass: ce.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!nm(e, q2) && nm(e, X2))
        if (t.velocity = 0,
        e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , i = r * r
              , o = 2 * tn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
            t = {
                ...t,
                mass: ce.mass,
                stiffness: i,
                damping: o
            }
        } else {
            const n = Y2({
                ...e,
                velocity: 0
            });
            t = {
                ...t,
                ...n,
                mass: ce.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function Ha(e=ce.visualDuration, t=ce.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {restSpeed: r, restDelta: i} = n;
    const o = n.keyframes[0]
      , s = n.keyframes[n.keyframes.length - 1]
      , a = {
        done: !1,
        value: o
    }
      , {stiffness: l, damping: u, mass: c, duration: d, velocity: f, isResolvedFromDuration: h} = Z2({
        ...n,
        velocity: -yt(n.velocity || 0)
    })
      , v = f || 0
      , g = u / (2 * Math.sqrt(l * c))
      , x = s - o
      , m = yt(Math.sqrt(l / c))
      , p = Math.abs(x) < 5;
    r || (r = p ? ce.restSpeed.granular : ce.restSpeed.default),
    i || (i = p ? ce.restDelta.granular : ce.restDelta.default);
    let y, S, C, T, b, k;
    if (g < 1)
        C = zc(m, g),
        T = (v + g * m * x) / C,
        y = R => {
            const V = Math.exp(-g * m * R);
            return s - V * (T * Math.sin(C * R) + x * Math.cos(C * R))
        }
        ,
        b = g * m * T + x * C,
        k = g * m * x - T * C,
        S = R => Math.exp(-g * m * R) * (b * Math.sin(C * R) + k * Math.cos(C * R));
    else if (g === 1) {
        y = V => s - Math.exp(-m * V) * (x + (v + m * x) * V);
        const R = v + m * x;
        S = V => Math.exp(-m * V) * (m * R * V - v)
    } else {
        const R = m * Math.sqrt(g * g - 1);
        y = O => {
            const W = Math.exp(-g * m * O)
              , z = Math.min(R * O, 300);
            return s - W * ((v + g * m * x) * Math.sinh(z) + R * x * Math.cosh(z)) / R
        }
        ;
        const V = (v + g * m * x) / R
          , j = g * m * V - x * R
          , U = g * m * x - V * R;
        S = O => {
            const W = Math.exp(-g * m * O)
              , z = Math.min(R * O, 300);
            return W * (j * Math.sinh(z) + U * Math.cosh(z))
        }
    }
    const D = {
        calculatedDuration: h && d || null,
        velocity: R => tt(S(R)),
        next: R => {
            if (!h && g < 1) {
                const j = Math.exp(-g * m * R)
                  , U = Math.sin(C * R)
                  , O = Math.cos(C * R)
                  , W = s - j * (T * U + x * O)
                  , z = tt(j * (b * U + k * O));
                return a.done = Math.abs(z) <= r && Math.abs(s - W) <= i,
                a.value = a.done ? s : W,
                a
            }
            const V = y(R);
            if (h)
                a.done = R >= d;
            else {
                const j = tt(S(R));
                a.done = Math.abs(j) <= r && Math.abs(s - V) <= i
            }
            return a.value = a.done ? s : V,
            a
        }
        ,
        toString: () => {
            const R = Math.min(Mf(D), Wa)
              , V = Fx(j => D.next(R * j).value, R, 30);
            return R + "ms " + V
        }
        ,
        toTransition: () => {}
    };
    return D
}
Ha.applyToOptions = e => {
    const t = K2(e, 100, Ha);
    return e.ease = t.ease,
    e.duration = tt(t.duration),
    e.type = "keyframes",
    e
}
;
const J2 = 5;
function _x(e, t, n) {
    const r = Math.max(t - J2, 0);
    return vx(n - e(r), t - r)
}
function Bc({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: i=10, bounceStiffness: o=500, modifyTarget: s, min: a, max: l, restDelta: u=.5, restSpeed: c}) {
    const d = e[0]
      , f = {
        done: !1,
        value: d
    }
      , h = k => a !== void 0 && k < a || l !== void 0 && k > l
      , v = k => a === void 0 ? l : l === void 0 || Math.abs(a - k) < Math.abs(l - k) ? a : l;
    let g = n * t;
    const x = d + g
      , m = s === void 0 ? x : s(x);
    m !== x && (g = m - d);
    const p = k => -g * Math.exp(-k / r)
      , y = k => m + p(k)
      , S = k => {
        const D = p(k)
          , R = y(k);
        f.done = Math.abs(D) <= u,
        f.value = f.done ? m : R
    }
    ;
    let C, T;
    const b = k => {
        h(f.value) && (C = k,
        T = Ha({
            keyframes: [f.value, v(f.value)],
            velocity: _x(y, k, f.value),
            damping: i,
            stiffness: o,
            restDelta: u,
            restSpeed: c
        }))
    }
    ;
    return b(0),
    {
        calculatedDuration: null,
        next: k => {
            let D = !1;
            return !T && C === void 0 && (D = !0,
            S(k),
            b(k)),
            C !== void 0 && k >= C ? T.next(k - C) : (!D && S(k),
            f)
        }
    }
}
function eR(e, t, n) {
    const r = []
      , i = n || ir.mix || Vx
      , o = e.length - 1;
    for (let s = 0; s < o; s++) {
        let a = i(e[s], e[s + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[s] || xt : t;
            a = cs(l, a)
        }
        r.push(a)
    }
    return r
}
function tR(e, t, {clamp: n=!0, ease: r, mixer: i}={}) {
    const o = e.length;
    if (Fi(o === t.length, "Both input and output ranges must be the same length", "range-length"),
    o === 1)
        return () => t[0];
    if (o === 2 && t[0] === t[1])
        return () => t[1];
    const s = e[0] === e[1];
    e[0] > e[o - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const a = eR(t, r, i)
      , l = a.length
      , u = c => {
        if (s && c < e[0])
            return t[0];
        let d = 0;
        if (l > 1)
            for (; d < e.length - 2 && !(c < e[d + 1]); d++)
                ;
        const f = Xo(e[d], e[d + 1], c);
        return a[d](f)
    }
    ;
    return n ? c => u(tn(e[0], e[o - 1], c)) : u
}
function nR(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const i = Xo(0, t, r);
        e.push(fe(n, 1, i))
    }
}
function rR(e) {
    const t = [0];
    return nR(t, e.length - 1),
    t
}
function iR(e, t) {
    return e.map(n => n * t)
}
function oR(e, t) {
    return e.map( () => t || kx).splice(0, e.length - 1)
}
function Po({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const i = p2(r) ? r.map(Yp) : Yp(r)
      , o = {
        done: !1,
        value: t[0]
    }
      , s = iR(n && n.length === t.length ? n : rR(t), e)
      , a = tR(s, t, {
        ease: Array.isArray(i) ? i : oR(t, i)
    });
    return {
        calculatedDuration: e,
        next: l => (o.value = a(l),
        o.done = l >= e,
        o)
    }
}
const sR = e => e !== null;
function Nf(e, {repeat: t, repeatType: n="loop"}, r, i=1) {
    const o = e.filter(sR)
      , a = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : o.length - 1;
    return !a || r === void 0 ? o[a] : r
}
const aR = {
    decay: Bc,
    inertia: Bc,
    tween: Po,
    keyframes: Po,
    spring: Ha
};
function zx(e) {
    typeof e.type == "string" && (e.type = aR[e.type])
}
class Df {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        }
        )
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const lR = e => e / 100;
class Lf extends Df {
    constructor(t) {
        super(),
        this.state = "idle",
        this.startTime = null,
        this.isStopped = !1,
        this.currentTime = 0,
        this.holdTime = null,
        this.playbackSpeed = 1,
        this.stop = () => {
            var r, i;
            const {motionValue: n} = this.options;
            n && n.updatedAt !== $e.now() && this.tick($e.now()),
            this.isStopped = !0,
            this.state !== "idle" && (this.teardown(),
            (i = (r = this.options).onStop) == null || i.call(r))
        }
        ,
        this.options = t,
        this.initAnimation(),
        this.play(),
        t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {options: t} = this;
        zx(t);
        const {type: n=Po, repeat: r=0, repeatDelay: i=0, repeatType: o, velocity: s=0} = t;
        let {keyframes: a} = t;
        const l = n || Po;
        l !== Po && typeof a[0] != "number" && (this.mixKeyframes = cs(lR, Vx(a[0], a[1])),
        a = [0, 100]);
        const u = l({
            ...t,
            keyframes: a
        });
        o === "mirror" && (this.mirroredGenerator = l({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -s
        })),
        u.calculatedDuration === null && (u.calculatedDuration = Mf(u));
        const {calculatedDuration: c} = u;
        this.calculatedDuration = c,
        this.resolvedDuration = c + i,
        this.totalDuration = this.resolvedDuration * (r + 1) - i,
        this.generator = u
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n=!1) {
        const {generator: r, totalDuration: i, mixKeyframes: o, mirroredGenerator: s, resolvedDuration: a, calculatedDuration: l} = this;
        if (this.startTime === null)
            return r.next(0);
        const {delay: u=0, keyframes: c, repeat: d, repeatType: f, repeatDelay: h, type: v, onUpdate: g, finalKeyframe: x} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)),
        n ? this.currentTime = t : this.updateTime(t);
        const m = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1)
          , p = this.playbackSpeed >= 0 ? m < 0 : m > i;
        this.currentTime = Math.max(m, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = i);
        let y = this.currentTime
          , S = r;
        if (d) {
            const k = Math.min(this.currentTime, i) / a;
            let D = Math.floor(k)
              , R = k % 1;
            !R && k >= 1 && (R = 1),
            R === 1 && D--,
            D = Math.min(D, d + 1),
            !!(D % 2) && (f === "reverse" ? (R = 1 - R,
            h && (R -= h / a)) : f === "mirror" && (S = s)),
            y = tn(0, 1, R) * a
        }
        const C = p ? {
            done: !1,
            value: c[0]
        } : S.next(y);
        o && !p && (C.value = o(C.value));
        let {done: T} = C;
        !p && l !== null && (T = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
        const b = this.holdTime === null && (this.state === "finished" || this.state === "running" && T);
        return b && v !== Bc && (C.value = Nf(c, this.options, x, this.speed)),
        g && g(C.value),
        b && this.finish(),
        C
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return yt(this.calculatedDuration)
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + yt(t)
    }
    get time() {
        return yt(this.currentTime)
    }
    set time(t) {
        t = tt(t),
        this.currentTime = t,
        this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed),
        this.driver ? this.driver.start(!1) : (this.startTime = 0,
        this.state = "paused",
        this.holdTime = t,
        this.tick(t))
    }
    getGeneratorVelocity() {
        const t = this.currentTime;
        if (t <= 0)
            return this.options.velocity || 0;
        if (this.generator.velocity)
            return this.generator.velocity(t);
        const n = this.generator.next(t).value;
        return _x(r => this.generator.next(r).value, t, n)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        const n = this.playbackSpeed !== t;
        n && this.driver && this.updateTime($e.now()),
        this.playbackSpeed = t,
        n && this.driver && (this.time = yt(this.currentTime))
    }
    play() {
        var i, o;
        if (this.isStopped)
            return;
        const {driver: t=H2, startTime: n} = this.options;
        this.driver || (this.driver = t(s => this.tick(s))),
        (o = (i = this.options).onPlay) == null || o.call(i);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(),
        this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ?? r),
        this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration),
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        this.state = "paused",
        this.updateTime($e.now()),
        this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(),
        this.state = "finished",
        this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(),
        this.teardown(),
        this.state = "finished",
        (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null,
        this.startTime = 0,
        this.tick(0),
        this.teardown(),
        (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0,
        this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes",
        this.options.ease = "linear",
        this.initAnimation()),
        (n = this.driver) == null || n.stop(),
        t.observe(this)
    }
}
function uR(e) {
    for (let t = 1; t < e.length; t++)
        e[t] ?? (e[t] = e[t - 1])
}
const Sr = e => e * 180 / Math.PI
  , $c = e => {
    const t = Sr(Math.atan2(e[1], e[0]));
    return Uc(t)
}
  , cR = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: $c,
    rotateZ: $c,
    skewX: e => Sr(Math.atan(e[1])),
    skewY: e => Sr(Math.atan(e[2])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}
  , Uc = e => (e = e % 360,
e < 0 && (e += 360),
e)
  , rm = $c
  , im = e => Math.sqrt(e[0] * e[0] + e[1] * e[1])
  , om = e => Math.sqrt(e[4] * e[4] + e[5] * e[5])
  , dR = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: im,
    scaleY: om,
    scale: e => (im(e) + om(e)) / 2,
    rotateX: e => Uc(Sr(Math.atan2(e[6], e[5]))),
    rotateY: e => Uc(Sr(Math.atan2(-e[2], e[0]))),
    rotateZ: rm,
    rotate: rm,
    skewX: e => Sr(Math.atan(e[4])),
    skewY: e => Sr(Math.atan(e[1])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Wc(e) {
    return e.includes("scale") ? 1 : 0
}
function Hc(e, t) {
    if (!e || e === "none")
        return Wc(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, i;
    if (n)
        r = dR,
        i = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = cR,
        i = a
    }
    if (!i)
        return Wc(t);
    const o = r[t]
      , s = i[1].split(",").map(hR);
    return typeof o == "function" ? o(s) : s[o]
}
const fR = (e, t) => {
    const {transform: n="none"} = getComputedStyle(e);
    return Hc(n, t)
}
;
function hR(e) {
    return parseFloat(e.trim())
}
const Qi = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , Yi = new Set(Qi)
  , sm = e => e === Gi || e === _
  , pR = new Set(["x", "y", "z"])
  , mR = Qi.filter(e => !pR.has(e));
function gR(e) {
    const t = [];
    return mR.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const Un = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0", boxSizing: r}) => {
        const i = e.max - e.min;
        return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n)
    }
    ,
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0", boxSizing: r}) => {
        const i = e.max - e.min;
        return r === "border-box" ? i : i - parseFloat(t) - parseFloat(n)
    }
    ,
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: (e, {transform: t}) => Hc(t, "x"),
    y: (e, {transform: t}) => Hc(t, "y")
};
Un.translateX = Un.x;
Un.translateY = Un.y;
const Mr = new Set;
let Kc = !1
  , Gc = !1
  , Qc = !1;
function Bx() {
    if (Gc) {
        const e = Array.from(Mr).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const i = gR(r);
            i.length && (n.set(r, i),
            r.render())
        }
        ),
        e.forEach(r => r.measureInitialState()),
        t.forEach(r => {
            r.render();
            const i = n.get(r);
            i && i.forEach( ([o,s]) => {
                var a;
                (a = r.getValue(o)) == null || a.set(s)
            }
            )
        }
        ),
        e.forEach(r => r.measureEndState()),
        e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    Gc = !1,
    Kc = !1,
    Mr.forEach(e => e.complete(Qc)),
    Mr.clear()
}
function $x() {
    Mr.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (Gc = !0)
    }
    )
}
function yR() {
    Qc = !0,
    $x(),
    Bx(),
    Qc = !1
}
class Of {
    constructor(t, n, r, i, o, s=!1) {
        this.state = "pending",
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.unresolvedKeyframes = [...t],
        this.onComplete = n,
        this.name = r,
        this.motionValue = i,
        this.element = o,
        this.isAsync = s
    }
    scheduleResolve() {
        this.state = "scheduled",
        this.isAsync ? (Mr.add(this),
        Kc || (Kc = !0,
        ie.read($x),
        ie.resolveKeyframes(Bx))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, name: n, element: r, motionValue: i} = this;
        if (t[0] === null) {
            const o = i == null ? void 0 : i.get()
              , s = t[t.length - 1];
            if (o !== void 0)
                t[0] = o;
            else if (r && n) {
                const a = r.readValue(n, s);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = s),
            i && o === void 0 && i.set(t[0])
        }
        uR(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t=!1) {
        this.state = "complete",
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        Mr.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Mr.delete(this),
        this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const vR = e => e.startsWith("--");
function Ux(e, t, n) {
    vR(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const xR = {};
function Wx(e, t) {
    const n = yx(e);
    return () => xR[t] ?? n()
}
const wR = Wx( () => window.ScrollTimeline !== void 0, "scrollTimeline")
  , Hx = Wx( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , po = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , am = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: po([0, .65, .55, 1]),
    circOut: po([.55, 0, 1, .45]),
    backIn: po([.31, .01, .66, -.59]),
    backOut: po([.33, 1.53, .69, .99])
};
function Kx(e, t) {
    if (e)
        return typeof e == "function" ? Hx() ? Fx(e, t) : "ease-out" : Rx(e) ? po(e) : Array.isArray(e) ? e.map(n => Kx(n, t) || am.easeOut) : am[e]
}
function SR(e, t, n, {delay: r=0, duration: i=300, repeat: o=0, repeatType: s="loop", ease: a="easeOut", times: l}={}, u=void 0) {
    const c = {
        [t]: n
    };
    l && (c.offset = l);
    const d = Kx(a, i);
    Array.isArray(d) && (c.easing = d);
    const f = {
        delay: r,
        duration: i,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: o + 1,
        direction: s === "reverse" ? "alternate" : "normal"
    };
    return u && (f.pseudoElement = u),
    e.animate(c, f)
}
function Gx(e) {
    return typeof e == "function" && "applyToOptions"in e
}
function ER({type: e, ...t}) {
    return Gx(e) && Hx() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300),
    t.ease ?? (t.ease = "easeOut"),
    t)
}
class Qx extends Df {
    constructor(t) {
        if (super(),
        this.finishedTime = null,
        this.isStopped = !1,
        this.manualStartTime = null,
        !t)
            return;
        const {element: n, name: r, keyframes: i, pseudoElement: o, allowFlatten: s=!1, finalKeyframe: a, onComplete: l} = t;
        this.isPseudoElement = !!o,
        this.allowFlatten = s,
        this.options = t,
        Fi(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
        const u = ER(t);
        this.animation = SR(n, r, i, u, o),
        u.autoplay === !1 && this.animation.pause(),
        this.animation.onfinish = () => {
            if (this.finishedTime = this.time,
            !o) {
                const c = Nf(i, this.options, a, this.speed);
                this.updateMotionValue && this.updateMotionValue(c),
                Ux(n, r, c),
                this.animation.cancel()
            }
            l == null || l(),
            this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null,
        this.animation.play(),
        this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped)
            return;
        this.isStopped = !0;
        const {state: t} = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var n, r, i;
        const t = (n = this.options) == null ? void 0 : n.element;
        !this.isPseudoElement && (t != null && t.isConnected) && ((i = (r = this.animation).commitStyles) == null || i.call(r))
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return yt(Number(t))
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + yt(t)
    }
    get time() {
        return yt(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        const n = this.finishedTime !== null;
        this.manualStartTime = null,
        this.finishedTime = null,
        this.animation.currentTime = tt(t),
        n && this.animation.pause()
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null),
        this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({timeline: t, rangeStart: n, rangeEnd: r, observe: i}) {
        var o;
        return this.allowFlatten && ((o = this.animation.effect) == null || o.updateTiming({
            easing: "linear"
        })),
        this.animation.onfinish = null,
        t && wR() ? (this.animation.timeline = t,
        n && (this.animation.rangeStart = n),
        r && (this.animation.rangeEnd = r),
        xt) : i(this)
    }
}
const Yx = {
    anticipate: Tx,
    backInOut: Cx,
    circInOut: Px
};
function CR(e) {
    return e in Yx
}
function TR(e) {
    typeof e.ease == "string" && CR(e.ease) && (e.ease = Yx[e.ease])
}
const vu = 10;
class bR extends Qx {
    constructor(t) {
        TR(t),
        zx(t),
        super(t),
        t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime),
        this.options = t
    }
    updateMotionValue(t) {
        const {motionValue: n, onUpdate: r, onComplete: i, element: o, ...s} = this.options;
        if (!n)
            return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new Lf({
            ...s,
            autoplay: !1
        })
          , l = Math.max(vu, $e.now() - this.startTime)
          , u = tn(0, vu, l - vu)
          , c = a.sample(l).value
          , {name: d} = this.options;
        o && d && Ux(o, d, c),
        n.setWithVelocity(a.sample(Math.max(0, l - u)).value, c, u),
        a.stop()
    }
}
const lm = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Vt.test(e) || e === "0") && !e.startsWith("url("));
function PR(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function kR(e, t, n, r) {
    const i = e[0];
    if (i === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const o = e[e.length - 1]
      , s = lm(i, t)
      , a = lm(o, t);
    return bl(s === a, `You are trying to animate ${t} from "${i}" to "${o}". "${s ? o : i}" is not an animatable value.`, "value-not-animatable"),
    !s || !a ? !1 : PR(e) || (n === "spring" || Gx(n)) && r
}
function Yc(e) {
    e.duration = 0,
    e.type = "keyframes"
}
const RR = new Set(["opacity", "clipPath", "filter", "transform"])
  , AR = yx( () => Object.hasOwnProperty.call(Element.prototype, "animate"));
function MR(e) {
    var c;
    const {motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: o, type: s} = e;
    if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current)instanceof HTMLElement))
        return !1;
    const {onUpdate: l, transformTemplate: u} = t.owner.getProps();
    return AR() && n && RR.has(n) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && o !== 0 && s !== "inertia"
}
const NR = 40;
class DR extends Df {
    constructor({autoplay: t=!0, delay: n=0, type: r="keyframes", repeat: i=0, repeatDelay: o=0, repeatType: s="loop", keyframes: a, name: l, motionValue: u, element: c, ...d}) {
        var v;
        super(),
        this.stop = () => {
            var g, x;
            this._animation && (this._animation.stop(),
            (g = this.stopTimeline) == null || g.call(this)),
            (x = this.keyframeResolver) == null || x.cancel()
        }
        ,
        this.createdAt = $e.now();
        const f = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: i,
            repeatDelay: o,
            repeatType: s,
            name: l,
            motionValue: u,
            element: c,
            ...d
        }
          , h = (c == null ? void 0 : c.KeyframeResolver) || Of;
        this.keyframeResolver = new h(a, (g, x, m) => this.onKeyframesResolved(g, x, f, !m),l,u,c),
        (v = this.keyframeResolver) == null || v.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, i) {
        var m, p;
        this.keyframeResolver = void 0;
        const {name: o, type: s, velocity: a, delay: l, isHandoff: u, onUpdate: c} = r;
        this.resolvedAt = $e.now();
        let d = !0;
        kR(t, o, s, a) || (d = !1,
        (ir.instantAnimations || !l) && (c == null || c(Nf(t, r, n))),
        t[0] = t[t.length - 1],
        Yc(r),
        r.repeat = 0);
        const h = {
            startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > NR ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
            finalKeyframe: n,
            ...r,
            keyframes: t
        }
          , v = d && !u && MR(h)
          , g = (p = (m = h.motionValue) == null ? void 0 : m.owner) == null ? void 0 : p.current
          , x = v ? new bR({
            ...h,
            element: g
        }) : new Lf(h);
        x.finished.then( () => {
            this.notifyFinished()
        }
        ).catch(xt),
        this.pendingTimeline && (this.stopTimeline = x.attachTimeline(this.pendingTimeline),
        this.pendingTimeline = void 0),
        this._animation = x
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then( () => {}
        )
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(),
        yR()),
        this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t,
        () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(),
        (t = this.keyframeResolver) == null || t.cancel()
    }
}
function Xx(e, t, n, r=0, i=1) {
    const o = Array.from(e).sort( (u, c) => u.sortNodePosition(c)).indexOf(t)
      , s = e.size
      , a = (s - 1) * r;
    return typeof n == "function" ? n(o, s) : i === 1 ? o * r : a - o * r
}
const LR = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function OR(e) {
    const t = LR.exec(e);
    if (!t)
        return [, ];
    const [,n,r,i] = t;
    return [`--${n ?? r}`, i]
}
const jR = 4;
function qx(e, t, n=1) {
    Fi(n <= jR, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [r,i] = OR(e);
    if (!r)
        return;
    const o = window.getComputedStyle(t).getPropertyValue(r);
    if (o) {
        const s = o.trim();
        return px(s) ? parseFloat(s) : s
    }
    return Pf(i) ? qx(i, t, n + 1) : i
}
const IR = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , VR = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , FR = {
    type: "keyframes",
    duration: .8
}
  , _R = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , zR = (e, {keyframes: t}) => t.length > 2 ? FR : Yi.has(e) ? e.startsWith("scale") ? VR(t[1]) : IR : _R
  , BR = e => e !== null;
function $R(e, {repeat: t, repeatType: n="loop"}, r) {
    const i = e.filter(BR)
      , o = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !o || r === void 0 ? i[o] : r
}
function Zx(e, t) {
    if (e != null && e.inherit && t) {
        const {inherit: n, ...r} = e;
        return {
            ...t,
            ...r
        }
    }
    return e
}
function jf(e, t) {
    const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
    return n !== e ? Zx(n, e) : n
}
function UR({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: o, repeatType: s, repeatDelay: a, from: l, elapsed: u, ...c}) {
    return !!Object.keys(c).length
}
const If = (e, t, n, r={}, i, o) => s => {
    const a = jf(r, e) || {}
      , l = a.delay || r.delay || 0;
    let {elapsed: u=0} = r;
    u = u - tt(l);
    const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: f => {
            t.set(f),
            a.onUpdate && a.onUpdate(f)
        }
        ,
        onComplete: () => {
            s(),
            a.onComplete && a.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: o ? void 0 : i
    };
    UR(a) || Object.assign(c, zR(e, c)),
    c.duration && (c.duration = tt(c.duration)),
    c.repeatDelay && (c.repeatDelay = tt(c.repeatDelay)),
    c.from !== void 0 && (c.keyframes[0] = c.from);
    let d = !1;
    if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (Yc(c),
    c.delay === 0 && (d = !0)),
    (ir.instantAnimations || ir.skipAnimations || i != null && i.shouldSkipAnimations) && (d = !0,
    Yc(c),
    c.delay = 0),
    c.allowFlatten = !a.type && !a.ease,
    d && !o && t.get() !== void 0) {
        const f = $R(c.keyframes, a);
        if (f !== void 0) {
            ie.update( () => {
                c.onUpdate(f),
                c.onComplete()
            }
            );
            return
        }
    }
    return a.isSync ? new Lf(c) : new DR(c)
}
;
function um(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function Vf(e, t, n, r) {
    if (typeof t == "function") {
        const [i,o] = um(r);
        t = t(n !== void 0 ? n : e.custom, i, o)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [i,o] = um(r);
        t = t(n !== void 0 ? n : e.custom, i, o)
    }
    return t
}
function Nr(e, t, n) {
    const r = e.getProps();
    return Vf(r, t, n !== void 0 ? n : r.custom, e)
}
const Jx = new Set(["width", "height", "top", "left", "right", "bottom", ...Qi])
  , cm = 30
  , WR = e => !isNaN(parseFloat(e));
class HR {
    constructor(t, n={}) {
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = r => {
            var o;
            const i = $e.now();
            if (this.updatedAt !== i && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && ((o = this.events.change) == null || o.notify(this.current),
            this.dependents))
                for (const s of this.dependents)
                    s.dirty()
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(t),
        this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t,
        this.updatedAt = $e.now(),
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = WR(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new Cf);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            ie.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = void 0,
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n=!0) {
        this.updateAndNotify(t),
        this.prev = t,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set),
        this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = $e.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > cm)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, cm);
        return vx(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(),
        (n = this.events.destroy) == null || n.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function zi(e, t) {
    return new HR(e,t)
}
const Xc = e => Array.isArray(e);
function KR(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, zi(n))
}
function GR(e) {
    return Xc(e) ? e[e.length - 1] || 0 : e
}
function QR(e, t) {
    const n = Nr(e, t);
    let {transitionEnd: r={}, transition: i={}, ...o} = n || {};
    o = {
        ...o,
        ...r
    };
    for (const s in o) {
        const a = GR(o[s]);
        KR(e, s, a)
    }
}
const Ae = e => !!(e && e.getVelocity);
function YR(e) {
    return !!(Ae(e) && e.add)
}
function qc(e, t) {
    const n = e.getValue("willChange");
    if (YR(n))
        return n.add(t);
    if (!n && ir.WillChange) {
        const r = new ir.WillChange("auto");
        e.addValue("willChange", r),
        r.add(t)
    }
}
function Ff(e) {
    return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const XR = "framerAppearId"
  , ew = "data-" + Ff(XR);
function tw(e) {
    return e.props[ew]
}
function qR({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function nw(e, t, {delay: n=0, transitionOverride: r, type: i}={}) {
    let {transition: o, transitionEnd: s, ...a} = t;
    const l = e.getDefaultTransition();
    o = o ? Zx(o, l) : l;
    const u = o == null ? void 0 : o.reduceMotion;
    r && (o = r);
    const c = []
      , d = i && e.animationState && e.animationState.getState()[i];
    for (const f in a) {
        const h = e.getValue(f, e.latestValues[f] ?? null)
          , v = a[f];
        if (v === void 0 || d && qR(d, f))
            continue;
        const g = {
            delay: n,
            ...jf(o || {}, f)
        }
          , x = h.get();
        if (x !== void 0 && !h.isAnimating && !Array.isArray(v) && v === x && !g.velocity)
            continue;
        let m = !1;
        if (window.MotionHandoffAnimation) {
            const S = tw(e);
            if (S) {
                const C = window.MotionHandoffAnimation(S, f, ie);
                C !== null && (g.startTime = C,
                m = !0)
            }
        }
        qc(e, f);
        const p = u ?? e.shouldReduceMotion;
        h.start(If(f, h, v, p && Jx.has(f) ? {
            type: !1
        } : g, e, m));
        const y = h.animation;
        y && c.push(y)
    }
    if (s) {
        const f = () => ie.update( () => {
            s && QR(e, s)
        }
        );
        c.length ? Promise.all(c).then(f) : f()
    }
    return c
}
function Zc(e, t, n={}) {
    var l;
    const r = Nr(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
    let {transition: i=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    const o = r ? () => Promise.all(nw(e, r, n)) : () => Promise.resolve()
      , s = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: c=0, staggerChildren: d, staggerDirection: f} = i;
        return ZR(e, t, u, c, d, f, n)
    }
    : () => Promise.resolve()
      , {when: a} = i;
    if (a) {
        const [u,c] = a === "beforeChildren" ? [o, s] : [s, o];
        return u().then( () => c())
    } else
        return Promise.all([o(), s(n.delay)])
}
function ZR(e, t, n=0, r=0, i=0, o=1, s) {
    const a = [];
    for (const l of e.variantChildren)
        l.notify("AnimationStart", t),
        a.push(Zc(l, t, {
            ...s,
            delay: n + (typeof r == "function" ? 0 : r) + Xx(e.variantChildren, l, r, i, o)
        }).then( () => l.notify("AnimationComplete", t)));
    return Promise.all(a)
}
function JR(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const i = t.map(o => Zc(e, o, n));
        r = Promise.all(i)
    } else if (typeof t == "string")
        r = Zc(e, t, n);
    else {
        const i = typeof t == "function" ? Nr(e, t, n.custom) : t;
        r = Promise.all(nw(e, i, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const eA = {
    test: e => e === "auto",
    parse: e => e
}
  , rw = e => t => t.test(e)
  , iw = [Gi, _, Jt, An, P2, b2, eA]
  , dm = e => iw.find(rw(e));
function tA(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || gx(e) : !0
}
const nA = new Set(["brightness", "contrast", "saturate", "opacity"]);
function rA(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(kf) || [];
    if (!r)
        return e;
    const i = n.replace(r, "");
    let o = nA.has(t) ? 1 : 0;
    return r !== n && (o *= 100),
    t + "(" + o + i + ")"
}
const iA = /\b([a-z-]*)\(.*?\)/gu
  , Jc = {
    ...Vt,
    getAnimatableNone: e => {
        const t = e.match(iA);
        return t ? t.map(rA).join(" ") : e
    }
}
  , ed = {
    ...Vt,
    getAnimatableNone: e => {
        const t = Vt.parse(e);
        return Vt.createTransformer(e)(t.map(r => typeof r == "number" ? 0 : typeof r == "object" ? {
            ...r,
            alpha: 1
        } : r))
    }
}
  , fm = {
    ...Gi,
    transform: Math.round
}
  , oA = {
    rotate: An,
    rotateX: An,
    rotateY: An,
    rotateZ: An,
    scale: Bs,
    scaleX: Bs,
    scaleY: Bs,
    scaleZ: Bs,
    skew: An,
    skewX: An,
    skewY: An,
    distance: _,
    translateX: _,
    translateY: _,
    translateZ: _,
    x: _,
    y: _,
    z: _,
    perspective: _,
    transformPerspective: _,
    opacity: qo,
    originX: Zp,
    originY: Zp,
    originZ: _
}
  , _f = {
    borderWidth: _,
    borderTopWidth: _,
    borderRightWidth: _,
    borderBottomWidth: _,
    borderLeftWidth: _,
    borderRadius: _,
    borderTopLeftRadius: _,
    borderTopRightRadius: _,
    borderBottomRightRadius: _,
    borderBottomLeftRadius: _,
    width: _,
    maxWidth: _,
    height: _,
    maxHeight: _,
    top: _,
    right: _,
    bottom: _,
    left: _,
    inset: _,
    insetBlock: _,
    insetBlockStart: _,
    insetBlockEnd: _,
    insetInline: _,
    insetInlineStart: _,
    insetInlineEnd: _,
    padding: _,
    paddingTop: _,
    paddingRight: _,
    paddingBottom: _,
    paddingLeft: _,
    paddingBlock: _,
    paddingBlockStart: _,
    paddingBlockEnd: _,
    paddingInline: _,
    paddingInlineStart: _,
    paddingInlineEnd: _,
    margin: _,
    marginTop: _,
    marginRight: _,
    marginBottom: _,
    marginLeft: _,
    marginBlock: _,
    marginBlockStart: _,
    marginBlockEnd: _,
    marginInline: _,
    marginInlineStart: _,
    marginInlineEnd: _,
    fontSize: _,
    backgroundPositionX: _,
    backgroundPositionY: _,
    ...oA,
    zIndex: fm,
    fillOpacity: qo,
    strokeOpacity: qo,
    numOctaves: fm
}
  , sA = {
    ..._f,
    color: xe,
    backgroundColor: xe,
    outlineColor: xe,
    fill: xe,
    stroke: xe,
    borderColor: xe,
    borderTopColor: xe,
    borderRightColor: xe,
    borderBottomColor: xe,
    borderLeftColor: xe,
    filter: Jc,
    WebkitFilter: Jc,
    mask: ed,
    WebkitMask: ed
}
  , ow = e => sA[e]
  , aA = new Set([Jc, ed]);
function sw(e, t) {
    let n = ow(e);
    return aA.has(n) || (n = Vt),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const lA = new Set(["auto", "none", "0"]);
function uA(e, t, n) {
    let r = 0, i;
    for (; r < e.length && !i; ) {
        const o = e[r];
        typeof o == "string" && !lA.has(o) && _i(o).values.length && (i = e[r]),
        r++
    }
    if (i && n)
        for (const o of t)
            e[o] = sw(n, i)
}
class cA extends Of {
    constructor(t, n, r, i, o) {
        super(t, n, r, i, o, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, element: n, name: r} = this;
        if (!n || !n.current)
            return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let d = t[c];
            if (typeof d == "string" && (d = d.trim(),
            Pf(d))) {
                const f = qx(d, n.current);
                f !== void 0 && (t[c] = f),
                c === t.length - 1 && (this.finalKeyframe = d)
            }
        }
        if (this.resolveNoneKeyframes(),
        !Jx.has(r) || t.length !== 2)
            return;
        const [i,o] = t
          , s = dm(i)
          , a = dm(o)
          , l = qp(i)
          , u = qp(o);
        if (l !== u && Un[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (s !== a)
            if (sm(s) && sm(a))
                for (let c = 0; c < t.length; c++) {
                    const d = t[c];
                    typeof d == "string" && (t[c] = parseFloat(d))
                }
            else
                Un[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: t, name: n} = this
          , r = [];
        for (let i = 0; i < t.length; i++)
            (t[i] === null || tA(t[i])) && r.push(i);
        r.length && uA(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Un[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
        n[0] = this.measuredOrigin;
        const i = n[n.length - 1];
        i !== void 0 && t.getValue(r, i).jump(i, !1)
    }
    measureEndState() {
        var a;
        const {element: t, name: n, unresolvedKeyframes: r} = this;
        if (!t || !t.current)
            return;
        const i = t.getValue(n);
        i && i.jump(this.measuredOrigin, !1);
        const o = r.length - 1
          , s = r[o];
        r[o] = Un[n](t.measureViewportBox(), window.getComputedStyle(t.current)),
        s !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = s),
        (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach( ([l,u]) => {
            t.getValue(l).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const dA = new Set(["opacity", "clipPath", "filter", "transform"]);
function aw(e, t, n) {
    if (e == null)
        return [];
    if (e instanceof EventTarget)
        return [e];
    if (typeof e == "string") {
        const i = document.querySelectorAll(e);
        return i ? Array.from(i) : []
    }
    return Array.from(e).filter(r => r != null)
}
const lw = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function fA(e) {
    return mx(e) && "offsetHeight"in e && !("ownerSVGElement"in e)
}
const {schedule: zf, cancel: CD} = Ax(queueMicrotask, !1)
  , Rt = {
    x: !1,
    y: !1
};
function uw() {
    return Rt.x || Rt.y
}
function hA(e) {
    return e === "x" || e === "y" ? Rt[e] ? null : (Rt[e] = !0,
    () => {
        Rt[e] = !1
    }
    ) : Rt.x || Rt.y ? null : (Rt.x = Rt.y = !0,
    () => {
        Rt.x = Rt.y = !1
    }
    )
}
function cw(e, t) {
    const n = aw(e)
      , r = new AbortController
      , i = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, i, () => r.abort()]
}
function pA(e) {
    return !(e.pointerType === "touch" || uw())
}
function mA(e, t, n={}) {
    const [r,i,o] = cw(e, n);
    return r.forEach(s => {
        let a = !1, l = !1, u;
        const c = () => {
            s.removeEventListener("pointerleave", v)
        }
          , d = x => {
            u && (u(x),
            u = void 0),
            c()
        }
          , f = x => {
            a = !1,
            window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", f),
            l && (l = !1,
            d(x))
        }
          , h = () => {
            a = !0,
            window.addEventListener("pointerup", f, i),
            window.addEventListener("pointercancel", f, i)
        }
          , v = x => {
            if (x.pointerType !== "touch") {
                if (a) {
                    l = !0;
                    return
                }
                d(x)
            }
        }
          , g = x => {
            if (!pA(x))
                return;
            l = !1;
            const m = t(s, x);
            typeof m == "function" && (u = m,
            s.addEventListener("pointerleave", v, i))
        }
        ;
        s.addEventListener("pointerenter", g, i),
        s.addEventListener("pointerdown", h, i)
    }
    ),
    o
}
const dw = (e, t) => t ? e === t ? !0 : dw(e, t.parentElement) : !1
  , Bf = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , gA = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function yA(e) {
    return gA.has(e.tagName) || e.isContentEditable === !0
}
const vA = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function xA(e) {
    return vA.has(e.tagName) || e.isContentEditable === !0
}
const sa = new WeakSet;
function hm(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function xu(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const wA = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = hm( () => {
        if (sa.has(n))
            return;
        xu(n, "down");
        const i = hm( () => {
            xu(n, "up")
        }
        )
          , o = () => xu(n, "cancel");
        n.addEventListener("keyup", i, t),
        n.addEventListener("blur", o, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function pm(e) {
    return Bf(e) && !uw()
}
const mm = new WeakSet;
function SA(e, t, n={}) {
    const [r,i,o] = cw(e, n)
      , s = a => {
        const l = a.currentTarget;
        if (!pm(a) || mm.has(a))
            return;
        sa.add(l),
        n.stopPropagation && mm.add(a);
        const u = t(l, a)
          , c = (h, v) => {
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", f),
            sa.has(l) && sa.delete(l),
            pm(h) && typeof u == "function" && u(h, {
                success: v
            })
        }
          , d = h => {
            c(h, l === window || l === document || n.useGlobalTarget || dw(l, h.target))
        }
          , f = h => {
            c(h, !1)
        }
        ;
        window.addEventListener("pointerup", d, i),
        window.addEventListener("pointercancel", f, i)
    }
    ;
    return r.forEach(a => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", s, i),
        fA(a) && (a.addEventListener("focus", u => wA(u, i)),
        !yA(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0))
    }
    ),
    o
}
function $f(e) {
    return mx(e) && "ownerSVGElement"in e
}
const aa = new WeakMap;
let Mn;
const fw = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : $f(r) && "getBBox"in r ? r.getBBox()[t] : r[n]
  , EA = fw("inline", "width", "offsetWidth")
  , CA = fw("block", "height", "offsetHeight");
function TA({target: e, borderBoxSize: t}) {
    var n;
    (n = aa.get(e)) == null || n.forEach(r => {
        r(e, {
            get width() {
                return EA(e, t)
            },
            get height() {
                return CA(e, t)
            }
        })
    }
    )
}
function bA(e) {
    e.forEach(TA)
}
function PA() {
    typeof ResizeObserver > "u" || (Mn = new ResizeObserver(bA))
}
function kA(e, t) {
    Mn || PA();
    const n = aw(e);
    return n.forEach(r => {
        let i = aa.get(r);
        i || (i = new Set,
        aa.set(r, i)),
        i.add(t),
        Mn == null || Mn.observe(r)
    }
    ),
    () => {
        n.forEach(r => {
            const i = aa.get(r);
            i == null || i.delete(t),
            i != null && i.size || Mn == null || Mn.unobserve(r)
        }
        )
    }
}
const la = new Set;
let li;
function RA() {
    li = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        la.forEach(t => t(e))
    }
    ,
    window.addEventListener("resize", li)
}
function AA(e) {
    return la.add(e),
    li || RA(),
    () => {
        la.delete(e),
        !la.size && typeof li == "function" && (window.removeEventListener("resize", li),
        li = void 0)
    }
}
function gm(e, t) {
    return typeof e == "function" ? AA(e) : kA(e, t)
}
function MA(e) {
    return $f(e) && e.tagName === "svg"
}
const NA = [...iw, xe, Vt]
  , DA = e => NA.find(rw(e))
  , ym = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , ui = () => ({
    x: ym(),
    y: ym()
})
  , vm = () => ({
    min: 0,
    max: 0
})
  , Se = () => ({
    x: vm(),
    y: vm()
})
  , LA = new WeakMap;
function Pl(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
function Zo(e) {
    return typeof e == "string" || Array.isArray(e)
}
const Uf = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , Wf = ["initial", ...Uf];
function kl(e) {
    return Pl(e.animate) || Wf.some(t => Zo(e[t]))
}
function hw(e) {
    return !!(kl(e) || e.variants)
}
function OA(e, t, n) {
    for (const r in t) {
        const i = t[r]
          , o = n[r];
        if (Ae(i))
            e.addValue(r, i);
        else if (Ae(o))
            e.addValue(r, zi(i, {
                owner: e
            }));
        else if (o !== i)
            if (e.hasValue(r)) {
                const s = e.getValue(r);
                s.liveStyle === !0 ? s.jump(i) : s.hasAnimated || s.set(i)
            } else {
                const s = e.getStaticValue(r);
                e.addValue(r, zi(s !== void 0 ? s : i, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const td = {
    current: null
}
  , pw = {
    current: !1
}
  , jA = typeof window < "u";
function IA() {
    if (pw.current = !0,
    !!jA)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => td.current = e.matches;
            e.addEventListener("change", t),
            t()
        } else
            td.current = !1
}
const xm = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let Ka = {};
function mw(e) {
    Ka = e
}
function VA() {
    return Ka
}
class FA {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: i, skipAnimations: o, blockInitialAnimation: s, visualState: a}, l={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.shouldSkipAnimations = !1,
        this.values = new Map,
        this.KeyframeResolver = Of,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.hasBeenMounted = !1,
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const h = $e.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h,
            ie.render(this.render, !1, !0))
        }
        ;
        const {latestValues: u, renderState: c} = a;
        this.latestValues = u,
        this.baseTarget = {
            ...u
        },
        this.initialValues = n.initial ? {
            ...u
        } : {},
        this.renderState = c,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = i,
        this.skipAnimationsConfig = o,
        this.options = l,
        this.blockInitialAnimation = !!s,
        this.isControllingVariants = kl(n),
        this.isVariantNode = hw(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: d, ...f} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const h in f) {
            const v = f[h];
            u[h] !== void 0 && Ae(v) && v.set(u[h])
        }
    }
    mount(t) {
        var n, r;
        if (this.hasBeenMounted)
            for (const i in this.initialValues)
                (n = this.values.get(i)) == null || n.jump(this.initialValues[i]),
                this.latestValues[i] = this.initialValues[i];
        this.current = t,
        LA.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (i, o) => this.bindToMotionValue(o, i)),
        this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (pw.current || IA(),
        this.shouldReduceMotion = td.current),
        this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1,
        (r = this.parent) == null || r.addChild(this),
        this.update(this.props, this.presenceContext),
        this.hasBeenMounted = !0
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(),
        or(this.notifyUpdate),
        or(this.render),
        this.valueSubscriptions.forEach(n => n()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        (t = this.parent) == null || t.removeChild(this);
        for (const n in this.events)
            this.events[n].clear();
        for (const n in this.features) {
            const r = this.features[n];
            r && (r.unmount(),
            r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t),
        this.enteringChildren ?? (this.enteringChildren = new Set),
        this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t),
        this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, n) {
        if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
        n.accelerate && dA.has(t) && this.current instanceof HTMLElement) {
            const {factory: s, keyframes: a, times: l, ease: u, duration: c} = n.accelerate
              , d = new Qx({
                element: this.current,
                name: t,
                keyframes: a,
                times: l,
                ease: u,
                duration: tt(c)
            })
              , f = s(d);
            this.valueSubscriptions.set(t, () => {
                f(),
                d.cancel()
            }
            );
            return
        }
        const r = Yi.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const i = n.on("change", s => {
            this.latestValues[t] = s,
            this.props.onUpdate && ie.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender()
        }
        );
        let o;
        typeof window < "u" && window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
            i(),
            o && o(),
            n.owner && n.stop()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Ka) {
            const n = Ka[t];
            if (!n)
                continue;
            const {isEnabled: r, Feature: i} = n;
            if (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)),
            this.features[t]) {
                const o = this.features[t];
                o.isMounted ? o.update() : (o.mount(),
                o.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Se()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < xm.length; r++) {
            const i = xm[r];
            this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](),
            delete this.propEventSubscriptions[i]);
            const o = "on" + i
              , s = t[o];
            s && (this.propEventSubscriptions[i] = this.on(i, s))
        }
        this.prevMotionValues = OA(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = zi(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (px(r) || gx(r)) ? r = parseFloat(r) : !DA(r) && Vt.test(n) && (r = sw(t, n)),
        this.setBaseTarget(t, Ae(r) ? r.get() : r)),
        Ae(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var o;
        const {initial: n} = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const s = Vf(this.props, n, (o = this.presenceContext) == null ? void 0 : o.custom);
            s && (r = s[t])
        }
        if (n && r !== void 0)
            return r;
        const i = this.getBaseTargetFromProps(this.props, t);
        return i !== void 0 && !Ae(i) ? i : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new Cf),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        zf.render(this.render)
    }
}
class gw extends FA {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = cA
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        const r = t.style;
        return r ? r[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        Ae(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
}
class ur {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
function yw({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function _A({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function zA(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function wu(e) {
    return e === void 0 || e === 1
}
function nd({scale: e, scaleX: t, scaleY: n}) {
    return !wu(e) || !wu(t) || !wu(n)
}
function gr(e) {
    return nd(e) || vw(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function vw(e) {
    return wm(e.x) || wm(e.y)
}
function wm(e) {
    return e && e !== "0%"
}
function Ga(e, t, n) {
    const r = e - n
      , i = t * r;
    return n + i
}
function Sm(e, t, n, r, i) {
    return i !== void 0 && (e = Ga(e, i, r)),
    Ga(e, n, r) + t
}
function rd(e, t=0, n=1, r, i) {
    e.min = Sm(e.min, t, n, r, i),
    e.max = Sm(e.max, t, n, r, i)
}
function xw(e, {x: t, y: n}) {
    rd(e.x, t.translate, t.scale, t.originPoint),
    rd(e.y, n.translate, n.scale, n.originPoint)
}
const Em = .999999999999
  , Cm = 1.0000000000001;
function BA(e, t, n, r=!1) {
    var a;
    const i = n.length;
    if (!i)
        return;
    t.x = t.y = 1;
    let o, s;
    for (let l = 0; l < i; l++) {
        o = n[l],
        s = o.projectionDelta;
        const {visualElement: u} = o.options;
        u && u.props.style && u.props.style.display === "contents" || (r && o.options.layoutScroll && o.scroll && o !== o.root && di(e, {
            x: -o.scroll.offset.x,
            y: -o.scroll.offset.y
        }),
        s && (t.x *= s.x.scale,
        t.y *= s.y.scale,
        xw(e, s)),
        r && gr(o.latestValues) && di(e, o.latestValues, (a = o.layout) == null ? void 0 : a.layoutBox))
    }
    t.x < Cm && t.x > Em && (t.x = 1),
    t.y < Cm && t.y > Em && (t.y = 1)
}
function ci(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function Tm(e, t, n, r, i=.5) {
    const o = fe(e.min, e.max, i);
    rd(e, t, n, o, r)
}
function bm(e, t) {
    return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e
}
function di(e, t, n) {
    const r = n ?? e;
    Tm(e.x, bm(t.x, r.x), t.scaleX, t.scale, t.originX),
    Tm(e.y, bm(t.y, r.y), t.scaleY, t.scale, t.originY)
}
function ww(e, t) {
    return yw(zA(e.getBoundingClientRect(), t))
}
function $A(e, t, n) {
    const r = ww(e, n)
      , {scroll: i} = t;
    return i && (ci(r.x, i.offset.x),
    ci(r.y, i.offset.y)),
    r
}
const UA = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , WA = Qi.length;
function HA(e, t, n) {
    let r = ""
      , i = !0;
    for (let o = 0; o < WA; o++) {
        const s = Qi[o]
          , a = e[s];
        if (a === void 0)
            continue;
        let l = !0;
        if (typeof a == "number")
            l = a === (s.startsWith("scale") ? 1 : 0);
        else {
            const u = parseFloat(a);
            l = s.startsWith("scale") ? u === 1 : u === 0
        }
        if (!l || n) {
            const u = lw(a, _f[s]);
            if (!l) {
                i = !1;
                const c = UA[s] || s;
                r += `${c}(${u}) `
            }
            n && (t[s] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, i ? "" : r) : i && (r = "none"),
    r
}
function Hf(e, t, n) {
    const {style: r, vars: i, transformOrigin: o} = e;
    let s = !1
      , a = !1;
    for (const l in t) {
        const u = t[l];
        if (Yi.has(l)) {
            s = !0;
            continue
        } else if (Nx(l)) {
            i[l] = u;
            continue
        } else {
            const c = lw(u, _f[l]);
            l.startsWith("origin") ? (a = !0,
            o[l] = c) : r[l] = c
        }
    }
    if (t.transform || (s || n ? r.transform = HA(t, e.transform, n) : r.transform && (r.transform = "none")),
    a) {
        const {originX: l="50%", originY: u="50%", originZ: c=0} = o;
        r.transformOrigin = `${l} ${u} ${c}`
    }
}
function Sw(e, {style: t, vars: n}, r, i) {
    const o = e.style;
    let s;
    for (s in t)
        o[s] = t[s];
    i == null || i.applyProjectionStyles(o, r);
    for (s in n)
        o.setProperty(s, n[s])
}
function Pm(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const lo = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (_.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = Pm(e, t.target.x)
          , r = Pm(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , KA = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , i = Vt.parse(e);
        if (i.length > 5)
            return r;
        const o = Vt.createTransformer(e)
          , s = typeof i[0] != "number" ? 1 : 0
          , a = n.x.scale * t.x
          , l = n.y.scale * t.y;
        i[0 + s] /= a,
        i[1 + s] /= l;
        const u = fe(a, l, .5);
        return typeof i[2 + s] == "number" && (i[2 + s] /= u),
        typeof i[3 + s] == "number" && (i[3 + s] /= u),
        o(i)
    }
}
  , id = {
    borderRadius: {
        ...lo,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: lo,
    borderTopRightRadius: lo,
    borderBottomLeftRadius: lo,
    borderBottomRightRadius: lo,
    boxShadow: KA
};
function Ew(e, {layout: t, layoutId: n}) {
    return Yi.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!id[e] || e === "opacity")
}
function Kf(e, t, n) {
    var s;
    const r = e.style
      , i = t == null ? void 0 : t.style
      , o = {};
    if (!r)
        return o;
    for (const a in r)
        (Ae(r[a]) || i && Ae(i[a]) || Ew(a, e) || ((s = n == null ? void 0 : n.getValue(a)) == null ? void 0 : s.liveStyle) !== void 0) && (o[a] = r[a]);
    return o
}
function GA(e) {
    return window.getComputedStyle(e)
}
class QA extends gw {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = Sw
    }
    readValueFromInstance(t, n) {
        var r;
        if (Yi.has(n))
            return (r = this.projection) != null && r.isProjecting ? Wc(n) : fR(t, n);
        {
            const i = GA(t)
              , o = (Nx(n) ? i.getPropertyValue(n) : i[n]) || 0;
            return typeof o == "string" ? o.trim() : o
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return ww(t, n)
    }
    build(t, n, r) {
        Hf(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Kf(t, n, r)
    }
}
const YA = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , XA = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function qA(e, t, n=1, r=0, i=!0) {
    e.pathLength = 1;
    const o = i ? YA : XA;
    e[o.offset] = `${-r}`,
    e[o.array] = `${t} ${n}`
}
const ZA = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function Cw(e, {attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: o=1, pathOffset: s=0, ...a}, l, u, c) {
    if (Hf(e, a, u),
    l) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: d, style: f} = e;
    d.transform && (f.transform = d.transform,
    delete d.transform),
    (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%",
    delete d.transformOrigin),
    f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box",
    delete d.transformBox);
    for (const h of ZA)
        d[h] !== void 0 && (f[h] = d[h],
        delete d[h]);
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    i !== void 0 && qA(d, i, o, s, !1)
}
const Tw = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"])
  , bw = e => typeof e == "string" && e.toLowerCase() === "svg";
function JA(e, t, n, r) {
    Sw(e, t, void 0, r);
    for (const i in t.attrs)
        e.setAttribute(Tw.has(i) ? i : Ff(i), t.attrs[i])
}
function Pw(e, t, n) {
    const r = Kf(e, t, n);
    for (const i in e)
        if (Ae(e[i]) || Ae(t[i])) {
            const o = Qi.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
            r[o] = e[i]
        }
    return r
}
class eM extends gw {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Se
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Yi.has(n)) {
            const r = ow(n);
            return r && r.default || 0
        }
        return n = Tw.has(n) ? n : Ff(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Pw(t, n, r)
    }
    build(t, n, r) {
        Cw(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, i) {
        JA(t, n, r, i)
    }
    mount(t) {
        this.isSVGTag = bw(t.tagName),
        super.mount(t)
    }
}
const tM = Wf.length;
function kw(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? kw(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < tM; n++) {
        const r = Wf[n]
          , i = e.props[r];
        (Zo(i) || i === !1) && (t[r] = i)
    }
    return t
}
function Rw(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
const nM = [...Uf].reverse()
  , rM = Uf.length;
function iM(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => JR(e, n, r)))
}
function oM(e) {
    let t = iM(e)
      , n = km()
      , r = !0
      , i = !1;
    const o = u => (c, d) => {
        var h;
        const f = Nr(e, d, u === "exit" ? (h = e.presenceContext) == null ? void 0 : h.custom : void 0);
        if (f) {
            const {transition: v, transitionEnd: g, ...x} = f;
            c = {
                ...c,
                ...x,
                ...g
            }
        }
        return c
    }
    ;
    function s(u) {
        t = u(e)
    }
    function a(u) {
        const {props: c} = e
          , d = kw(e.parent) || {}
          , f = []
          , h = new Set;
        let v = {}
          , g = 1 / 0;
        for (let m = 0; m < rM; m++) {
            const p = nM[m]
              , y = n[p]
              , S = c[p] !== void 0 ? c[p] : d[p]
              , C = Zo(S)
              , T = p === u ? y.isActive : null;
            T === !1 && (g = m);
            let b = S === d[p] && S !== c[p] && C;
            if (b && (r || i) && e.manuallyAnimateOnMount && (b = !1),
            y.protectedKeys = {
                ...v
            },
            !y.isActive && T === null || !S && !y.prevProp || Pl(S) || typeof S == "boolean")
                continue;
            if (p === "exit" && y.isActive && T !== !0) {
                y.prevResolvedValues && (v = {
                    ...v,
                    ...y.prevResolvedValues
                });
                continue
            }
            const k = sM(y.prevProp, S);
            let D = k || p === u && y.isActive && !b && C || m > g && C
              , R = !1;
            const V = Array.isArray(S) ? S : [S];
            let j = V.reduce(o(p), {});
            T === !1 && (j = {});
            const {prevResolvedValues: U={}} = y
              , O = {
                ...U,
                ...j
            }
              , W = P => {
                D = !0,
                h.has(P) && (R = !0,
                h.delete(P)),
                y.needsAnimating[P] = !0;
                const A = e.getValue(P);
                A && (A.liveStyle = !1)
            }
            ;
            for (const P in O) {
                const A = j[P]
                  , I = U[P];
                if (v.hasOwnProperty(P))
                    continue;
                let $ = !1;
                Xc(A) && Xc(I) ? $ = !Rw(A, I) : $ = A !== I,
                $ ? A != null ? W(P) : h.add(P) : A !== void 0 && h.has(P) ? W(P) : y.protectedKeys[P] = !0
            }
            y.prevProp = S,
            y.prevResolvedValues = j,
            y.isActive && (v = {
                ...v,
                ...j
            }),
            (r || i) && e.blockInitialAnimation && (D = !1);
            const z = b && k;
            D && (!z || R) && f.push(...V.map(P => {
                const A = {
                    type: p
                };
                if (typeof P == "string" && (r || i) && !z && e.manuallyAnimateOnMount && e.parent) {
                    const {parent: I} = e
                      , $ = Nr(I, P);
                    if (I.enteringChildren && $) {
                        const {delayChildren: B} = $.transition || {};
                        A.delay = Xx(I.enteringChildren, e, B)
                    }
                }
                return {
                    animation: P,
                    options: A
                }
            }
            ))
        }
        if (h.size) {
            const m = {};
            if (typeof c.initial != "boolean") {
                const p = Nr(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
                p && p.transition && (m.transition = p.transition)
            }
            h.forEach(p => {
                const y = e.getBaseTarget(p)
                  , S = e.getValue(p);
                S && (S.liveStyle = !0),
                m[p] = y ?? null
            }
            ),
            f.push({
                animation: m
            })
        }
        let x = !!f.length;
        return r && (c.initial === !1 || c.initial === c.animate) && !e.manuallyAnimateOnMount && (x = !1),
        r = !1,
        i = !1,
        x ? t(f) : Promise.resolve()
    }
    function l(u, c) {
        var f;
        if (n[u].isActive === c)
            return Promise.resolve();
        (f = e.variantChildren) == null || f.forEach(h => {
            var v;
            return (v = h.animationState) == null ? void 0 : v.setActive(u, c)
        }
        ),
        n[u].isActive = c;
        const d = a(u);
        for (const h in n)
            n[h].protectedKeys = {};
        return d
    }
    return {
        animateChanges: a,
        setActive: l,
        setAnimateFunction: s,
        getState: () => n,
        reset: () => {
            n = km(),
            i = !0
        }
    }
}
function sM(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !Rw(t, e) : !1
}
function hr(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function km() {
    return {
        animate: hr(!0),
        whileInView: hr(),
        whileHover: hr(),
        whileTap: hr(),
        whileDrag: hr(),
        whileFocus: hr(),
        exit: hr()
    }
}
function od(e, t) {
    e.min = t.min,
    e.max = t.max
}
function kt(e, t) {
    od(e.x, t.x),
    od(e.y, t.y)
}
function Rm(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
const Aw = 1e-4
  , aM = 1 - Aw
  , lM = 1 + Aw
  , Mw = .01
  , uM = 0 - Mw
  , cM = 0 + Mw;
function Ue(e) {
    return e.max - e.min
}
function dM(e, t, n) {
    return Math.abs(e - t) <= n
}
function Am(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = fe(t.min, t.max, e.origin),
    e.scale = Ue(n) / Ue(t),
    e.translate = fe(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= aM && e.scale <= lM || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= uM && e.translate <= cM || isNaN(e.translate)) && (e.translate = 0)
}
function ko(e, t, n, r) {
    Am(e.x, t.x, n.x, r ? r.originX : void 0),
    Am(e.y, t.y, n.y, r ? r.originY : void 0)
}
function Mm(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + Ue(t)
}
function fM(e, t, n) {
    Mm(e.x, t.x, n.x),
    Mm(e.y, t.y, n.y)
}
function Nm(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + Ue(t)
}
function Qa(e, t, n) {
    Nm(e.x, t.x, n.x),
    Nm(e.y, t.y, n.y)
}
function Dm(e, t, n, r, i) {
    return e -= t,
    e = Ga(e, 1 / n, r),
    i !== void 0 && (e = Ga(e, 1 / i, r)),
    e
}
function hM(e, t=0, n=1, r=.5, i, o=e, s=e) {
    if (Jt.test(t) && (t = parseFloat(t),
    t = fe(s.min, s.max, t / 100) - s.min),
    typeof t != "number")
        return;
    let a = fe(o.min, o.max, r);
    e === o && (a -= t),
    e.min = Dm(e.min, t, n, a, i),
    e.max = Dm(e.max, t, n, a, i)
}
function Lm(e, t, [n,r,i], o, s) {
    hM(e, t[n], t[r], t[i], t.scale, o, s)
}
const pM = ["x", "scaleX", "originX"]
  , mM = ["y", "scaleY", "originY"];
function Om(e, t, n, r) {
    Lm(e.x, t, pM, n ? n.x : void 0, r ? r.x : void 0),
    Lm(e.y, t, mM, n ? n.y : void 0, r ? r.y : void 0)
}
function jm(e) {
    return e.translate === 0 && e.scale === 1
}
function Nw(e) {
    return jm(e.x) && jm(e.y)
}
function Im(e, t) {
    return e.min === t.min && e.max === t.max
}
function gM(e, t) {
    return Im(e.x, t.x) && Im(e.y, t.y)
}
function Vm(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function Dw(e, t) {
    return Vm(e.x, t.x) && Vm(e.y, t.y)
}
function Fm(e) {
    return Ue(e.x) / Ue(e.y)
}
function _m(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
function Wt(e) {
    return [e("x"), e("y")]
}
function yM(e, t, n) {
    let r = "";
    const i = e.x.translate / t.x
      , o = e.y.translate / t.y
      , s = (n == null ? void 0 : n.z) || 0;
    if ((i || o || s) && (r = `translate3d(${i}px, ${o}px, ${s}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: c, rotateX: d, rotateY: f, skewX: h, skewY: v} = n;
        u && (r = `perspective(${u}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        d && (r += `rotateX(${d}deg) `),
        f && (r += `rotateY(${f}deg) `),
        h && (r += `skewX(${h}deg) `),
        v && (r += `skewY(${v}deg) `)
    }
    const a = e.x.scale * t.x
      , l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`),
    r || "none"
}
const Lw = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , vM = Lw.length
  , zm = e => typeof e == "string" ? parseFloat(e) : e
  , Bm = e => typeof e == "number" || _.test(e);
function xM(e, t, n, r, i, o) {
    i ? (e.opacity = fe(0, n.opacity ?? 1, wM(r)),
    e.opacityExit = fe(t.opacity ?? 1, 0, SM(r))) : o && (e.opacity = fe(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let s = 0; s < vM; s++) {
        const a = `border${Lw[s]}Radius`;
        let l = $m(t, a)
          , u = $m(n, a);
        if (l === void 0 && u === void 0)
            continue;
        l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || Bm(l) === Bm(u) ? (e[a] = Math.max(fe(zm(l), zm(u), r), 0),
        (Jt.test(u) || Jt.test(l)) && (e[a] += "%")) : e[a] = u
    }
    (t.rotate || n.rotate) && (e.rotate = fe(t.rotate || 0, n.rotate || 0, r))
}
function $m(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const wM = Ow(0, .5, bx)
  , SM = Ow(.5, .95, xt);
function Ow(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(Xo(e, t, r))
}
function EM(e, t, n) {
    const r = Ae(e) ? e : zi(e);
    return r.start(If("", r, t, n)),
    r.animation
}
function Jo(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
const CM = (e, t) => e.depth - t.depth;
class TM {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        Ef(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        $a(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(CM),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function bM(e, t) {
    const n = $e.now()
      , r = ({timestamp: i}) => {
        const o = i - n;
        o >= t && (or(r),
        e(o - t))
    }
    ;
    return ie.setup(r, !0),
    () => or(r)
}
function ua(e) {
    return Ae(e) ? e.get() : e
}
class PM {
    constructor() {
        this.members = []
    }
    add(t) {
        Ef(this.members, t);
        for (let n = this.members.length - 1; n >= 0; n--) {
            const r = this.members[n];
            if (r === t || r === this.lead || r === this.prevLead)
                continue;
            const i = r.instance;
            (!i || i.isConnected === !1) && !r.snapshot && ($a(this.members, r),
            r.unmount())
        }
        t.scheduleRender()
    }
    remove(t) {
        if ($a(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        var n;
        for (let r = this.members.indexOf(t) - 1; r >= 0; r--) {
            const i = this.members[r];
            if (i.isPresent !== !1 && ((n = i.instance) == null ? void 0 : n.isConnected) !== !1)
                return this.promote(i),
                !0
        }
        return !1
    }
    promote(t, n) {
        var i;
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.updateSnapshot(),
            t.scheduleRender();
            const {layoutDependency: o} = r.options
              , {layoutDependency: s} = t.options;
            (o === void 0 || o !== s) && (t.resumeFrom = r,
            n && (r.preserveOpacity = !0),
            r.snapshot && (t.snapshot = r.snapshot,
            t.snapshot.latestValues = r.animationValues || r.latestValues),
            (i = t.root) != null && i.isUpdating && (t.isLayoutDirty = !0)),
            t.options.crossfade === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            var n, r, i, o, s;
            (r = (n = t.options).onExitComplete) == null || r.call(n),
            (s = (i = t.resumingFrom) == null ? void 0 : (o = i.options).onExitComplete) == null || s.call(o)
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => t.instance && t.scheduleRender(!1))
    }
    removeLeadSnapshot() {
        var t;
        (t = this.lead) != null && t.snapshot && (this.lead.snapshot = void 0)
    }
}
const ca = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
}
  , Su = ["", "X", "Y", "Z"]
  , kM = 1e3;
let RM = 0;
function Eu(e, t, n, r) {
    const {latestValues: i} = t;
    i[e] && (n[e] = i[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function jw(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = tw(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: i, layoutId: o} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", ie, !(i || o))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && jw(r)
}
function Iw({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i}) {
    return class {
        constructor(s={}, a=t == null ? void 0 : t()) {
            this.id = RM++,
            this.animationId = 0,
            this.animationCommitId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.layoutVersion = 0,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                this.nodes.forEach(NM),
                this.nodes.forEach(jM),
                this.nodes.forEach(IM),
                this.nodes.forEach(DM)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.linkedParentVersion = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = s,
            this.root = a ? a.root || a : this,
            this.path = a ? [...a.path, a] : [],
            this.parent = a,
            this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++)
                this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new TM)
        }
        addEventListener(s, a) {
            return this.eventHandlers.has(s) || this.eventHandlers.set(s, new Cf),
            this.eventHandlers.get(s).add(a)
        }
        notifyListeners(s, ...a) {
            const l = this.eventHandlers.get(s);
            l && l.notify(...a)
        }
        hasListeners(s) {
            return this.eventHandlers.has(s)
        }
        mount(s) {
            if (this.instance)
                return;
            this.isSVG = $f(s) && !MA(s),
            this.instance = s;
            const {layoutId: a, layout: l, visualElement: u} = this.options;
            if (u && !u.current && u.mount(s),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
            e) {
                let c, d = 0;
                const f = () => this.root.updateBlockedByResize = !1;
                ie.read( () => {
                    d = window.innerWidth
                }
                ),
                e(s, () => {
                    const h = window.innerWidth;
                    h !== d && (d = h,
                    this.root.updateBlockedByResize = !0,
                    c && c(),
                    c = bM(f, 250),
                    ca.hasAnimatedSinceResize && (ca.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(Hm)))
                }
                )
            }
            a && this.root.registerSharedNode(a, this),
            this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({delta: c, hasLayoutChanged: d, hasRelativeLayoutChanged: f, layout: h}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const v = this.options.transition || u.getDefaultTransition() || BM
                  , {onLayoutAnimationStart: g, onLayoutAnimationComplete: x} = u.getProps()
                  , m = !this.targetLayout || !Dw(this.targetLayout, h)
                  , p = !d && f;
                if (this.options.layoutRoot || this.resumeFrom || p || d && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0);
                    const y = {
                        ...jf(v, "layout"),
                        onPlay: g,
                        onComplete: x
                    };
                    (u.shouldReduceMotion || this.options.layoutRoot) && (y.delay = 0,
                    y.type = !1),
                    this.startAnimation(y),
                    this.setAnimationOrigin(c, p)
                } else
                    d || Hm(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = h
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const s = this.getStack();
            s && s.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            this.eventHandlers.clear(),
            or(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(VM),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: s} = this.options;
            return s && s.getProps().transformTemplate
        }
        willUpdate(s=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && jw(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                d.shouldResetTransform = !0,
                (typeof d.latestValues.x == "string" || typeof d.latestValues.y == "string") && (d.isLayoutDirty = !0),
                d.updateScroll("snapshot"),
                d.options.layoutRoot && d.willUpdate(!1)
            }
            const {layoutId: a, layout: l} = this.options;
            if (a === void 0 && !l)
                return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            s && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(Um);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(Wm);
                return
            }
            this.animationCommitId = this.animationId,
            this.isUpdating ? (this.isUpdating = !1,
            this.nodes.forEach(OM),
            this.nodes.forEach(AM),
            this.nodes.forEach(MM)) : this.nodes.forEach(Wm),
            this.clearAllSnapshots();
            const a = $e.now();
            Re.delta = tn(0, 1e3 / 60, a - Re.timestamp),
            Re.timestamp = a,
            Re.isProcessing = !0,
            hu.update.process(Re),
            hu.preRender.process(Re),
            hu.render.process(Re),
            Re.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            zf.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(LM),
            this.sharedNodes.forEach(FM)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            ie.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            ie.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(),
            this.snapshot && !Ue(this.snapshot.measuredBox.x) && !Ue(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++)
                    this.path[l].updateScroll();
            const s = this.layout;
            this.layout = this.measure(!1),
            this.layoutVersion++,
            this.layoutCorrected = Se(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: a} = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, s ? s.layoutBox : void 0)
        }
        updateScroll(s="measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === s && (a = !1),
            a && this.instance) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: s,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!i)
                return;
            const s = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , a = this.projectionDelta && !Nw(this.projectionDelta)
              , l = this.getTransformTemplate()
              , u = l ? l(this.latestValues, "") : void 0
              , c = u !== this.prevTransformTemplateValue;
            s && this.instance && (a || gr(this.latestValues) || c) && (i(this.instance, u),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(s=!0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return s && (l = this.removeTransform(l)),
            $M(l),
            {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var u;
            const {visualElement: s} = this.options;
            if (!s)
                return Se();
            const a = s.measureViewportBox();
            if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some(UM))) {
                const {scroll: c} = this.root;
                c && (ci(a.x, c.offset.x),
                ci(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(s) {
            var l;
            const a = Se();
            if (kt(a, s),
            (l = this.scroll) != null && l.wasRoot)
                return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u]
                  , {scroll: d, options: f} = c;
                c !== this.root && d && f.layoutScroll && (d.wasRoot && kt(a, s),
                ci(a.x, d.offset.x),
                ci(a.y, d.offset.y))
            }
            return a
        }
        applyTransform(s, a=!1) {
            var u, c;
            const l = Se();
            kt(l, s);
            for (let d = 0; d < this.path.length; d++) {
                const f = this.path[d];
                !a && f.options.layoutScroll && f.scroll && f !== f.root && di(l, {
                    x: -f.scroll.offset.x,
                    y: -f.scroll.offset.y
                }),
                gr(f.latestValues) && di(l, f.latestValues, (u = f.layout) == null ? void 0 : u.layoutBox)
            }
            return gr(this.latestValues) && di(l, this.latestValues, (c = this.layout) == null ? void 0 : c.layoutBox),
            l
        }
        removeTransform(s) {
            var l;
            const a = Se();
            kt(a, s);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                if (!gr(c.latestValues))
                    continue;
                let d;
                c.instance && (nd(c.latestValues) && c.updateSnapshot(),
                d = Se(),
                kt(d, c.measurePageBox())),
                Om(a, c.latestValues, (l = c.snapshot) == null ? void 0 : l.layoutBox, d)
            }
            return gr(this.latestValues) && Om(a, this.latestValues),
            a
        }
        setTargetDelta(s) {
            this.targetDelta = s,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(s) {
            this.options = {
                ...this.options,
                ...s,
                crossfade: s.crossfade !== void 0 ? s.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Re.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(s=!1) {
            var h;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== a;
            if (!(s || l && this.isSharedProjectionDirty || this.isProjectionDirty || (h = this.parent) != null && h.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: c, layoutId: d} = this.options;
            if (!this.layout || !(c || d))
                return;
            this.resolvedRelativeTargetAt = Re.timestamp;
            const f = this.getClosestProjectingParent();
            f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(),
            !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Se(),
            this.targetWithTransforms = Se()),
            this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
            fM(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : kt(this.target, this.layout.layoutBox),
            xw(this.target, this.targetDelta)) : kt(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1,
            f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || nd(this.parent.latestValues) || vw(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(s, a, l) {
            this.relativeParent = s,
            this.linkedParentVersion = s.layoutVersion,
            this.forceRelativeParentToResolveTarget(),
            this.relativeTarget = Se(),
            this.relativeTargetOrigin = Se(),
            Qa(this.relativeTargetOrigin, a, l),
            kt(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var v;
            const s = this.getLead()
              , a = !!this.resumingFrom || this !== s;
            let l = !0;
            if ((this.isProjectionDirty || (v = this.parent) != null && v.isProjectionDirty) && (l = !1),
            a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1),
            this.resolvedRelativeTargetAt === Re.timestamp && (l = !1),
            l)
                return;
            const {layout: u, layoutId: c} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(u || c))
                return;
            kt(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x
              , f = this.treeScale.y;
            BA(this.layoutCorrected, this.treeScale, this.path, a),
            s.layout && !s.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (s.target = s.layout.layoutBox,
            s.targetWithTransforms = Se());
            const {target: h} = s;
            if (!h) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Rm(this.prevProjectionDelta.x, this.projectionDelta.x),
            Rm(this.prevProjectionDelta.y, this.projectionDelta.y)),
            ko(this.projectionDelta, this.layoutCorrected, h, this.latestValues),
            (this.treeScale.x !== d || this.treeScale.y !== f || !_m(this.projectionDelta.x, this.prevProjectionDelta.x) || !_m(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", h))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(s=!0) {
            var a;
            if ((a = this.options.visualElement) == null || a.scheduleRender(),
            s) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = ui(),
            this.projectionDelta = ui(),
            this.projectionDeltaWithTransform = ui()
        }
        setAnimationOrigin(s, a=!1) {
            const l = this.snapshot
              , u = l ? l.latestValues : {}
              , c = {
                ...this.latestValues
            }
              , d = ui();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const f = Se()
              , h = l ? l.source : void 0
              , v = this.layout ? this.layout.source : void 0
              , g = h !== v
              , x = this.getStack()
              , m = !x || x.members.length <= 1
              , p = !!(g && !m && this.options.crossfade === !0 && !this.path.some(zM));
            this.animationProgress = 0;
            let y;
            this.mixTargetDelta = S => {
                const C = S / 1e3;
                Km(d.x, s.x, C),
                Km(d.y, s.y, C),
                this.setTargetDelta(d),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Qa(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                _M(this.relativeTarget, this.relativeTargetOrigin, f, C),
                y && gM(this.relativeTarget, y) && (this.isProjectionDirty = !1),
                y || (y = Se()),
                kt(y, this.relativeTarget)),
                g && (this.animationValues = c,
                xM(c, u, this.latestValues, C, p, m)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = C
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(s) {
            var a, l, u;
            this.notifyListeners("animationStart"),
            (a = this.currentAnimation) == null || a.stop(),
            (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(),
            this.pendingAnimation && (or(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = ie.update( () => {
                ca.hasAnimatedSinceResize = !0,
                this.motionValue || (this.motionValue = zi(0)),
                this.motionValue.jump(0, !1),
                this.currentAnimation = EM(this.motionValue, [0, 1e3], {
                    ...s,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: c => {
                        this.mixTargetDelta(c),
                        s.onUpdate && s.onUpdate(c)
                    }
                    ,
                    onStop: () => {}
                    ,
                    onComplete: () => {
                        s.onComplete && s.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const s = this.getStack();
            s && s.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(kM),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const s = this.getLead();
            let {targetWithTransforms: a, target: l, layout: u, latestValues: c} = s;
            if (!(!a || !l || !u)) {
                if (this !== s && this.layout && u && Vw(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || Se();
                    const d = Ue(this.layout.layoutBox.x);
                    l.x.min = s.target.x.min,
                    l.x.max = l.x.min + d;
                    const f = Ue(this.layout.layoutBox.y);
                    l.y.min = s.target.y.min,
                    l.y.max = l.y.min + f
                }
                kt(a, l),
                di(a, c),
                ko(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(s, a) {
            this.sharedNodes.has(s) || this.sharedNodes.set(s, new PM),
            this.sharedNodes.get(s).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const s = this.getStack();
            return s ? s.lead === this : !0
        }
        getLead() {
            var a;
            const {layoutId: s} = this.options;
            return s ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this
        }
        getPrevLead() {
            var a;
            const {layoutId: s} = this.options;
            return s ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0
        }
        getStack() {
            const {layoutId: s} = this.options;
            if (s)
                return this.root.sharedNodes.get(s)
        }
        promote({needsReset: s, transition: a, preserveFollowOpacity: l}={}) {
            const u = this.getStack();
            u && u.promote(this, l),
            s && (this.projectionDelta = void 0,
            this.needsReset = !0),
            a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const s = this.getStack();
            return s ? s.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: s} = this.options;
            if (!s)
                return;
            let a = !1;
            const {latestValues: l} = s;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0),
            !a)
                return;
            const u = {};
            l.z && Eu("z", s, u, this.animationValues);
            for (let c = 0; c < Su.length; c++)
                Eu(`rotate${Su[c]}`, s, u, this.animationValues),
                Eu(`skew${Su[c]}`, s, u, this.animationValues);
            s.render();
            for (const c in u)
                s.setStaticValue(c, u[c]),
                this.animationValues && (this.animationValues[c] = u[c]);
            s.scheduleRender()
        }
        applyProjectionStyles(s, a) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible) {
                s.visibility = "hidden";
                return
            }
            const l = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1,
                s.visibility = "",
                s.opacity = "",
                s.pointerEvents = ua(a == null ? void 0 : a.pointerEvents) || "",
                s.transform = l ? l(this.latestValues, "") : "none";
                return
            }
            const u = this.getLead();
            if (!this.projectionDelta || !this.layout || !u.target) {
                this.options.layoutId && (s.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                s.pointerEvents = ua(a == null ? void 0 : a.pointerEvents) || ""),
                this.hasProjected && !gr(this.latestValues) && (s.transform = l ? l({}, "") : "none",
                this.hasProjected = !1);
                return
            }
            s.visibility = "";
            const c = u.animationValues || u.latestValues;
            this.applyTransformsToTarget();
            let d = yM(this.projectionDeltaWithTransform, this.treeScale, c);
            l && (d = l(c, d)),
            s.transform = d;
            const {x: f, y: h} = this.projectionDelta;
            s.transformOrigin = `${f.origin * 100}% ${h.origin * 100}% 0`,
            u.animationValues ? s.opacity = u === this ? c.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : s.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
            for (const v in id) {
                if (c[v] === void 0)
                    continue;
                const {correct: g, applyTo: x, isCSSVariable: m} = id[v]
                  , p = d === "none" ? c[v] : g(c[v], u);
                if (x) {
                    const y = x.length;
                    for (let S = 0; S < y; S++)
                        s[x[S]] = p
                } else
                    m ? this.options.visualElement.renderState.vars[v] = p : s[v] = p
            }
            this.options.layoutId && (s.pointerEvents = u === this ? ua(a == null ? void 0 : a.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(s => {
                var a;
                return (a = s.currentAnimation) == null ? void 0 : a.stop()
            }
            ),
            this.root.nodes.forEach(Um),
            this.root.sharedNodes.clear()
        }
    }
}
function AM(e) {
    e.updateLayout()
}
function MM(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: i} = e.layout
          , {animationType: o} = e.options
          , s = t.source !== e.layout.source;
        if (o === "size")
            Wt(d => {
                const f = s ? t.measuredBox[d] : t.layoutBox[d]
                  , h = Ue(f);
                f.min = r[d].min,
                f.max = f.min + h
            }
            );
        else if (o === "x" || o === "y") {
            const d = o === "x" ? "y" : "x";
            od(s ? t.measuredBox[d] : t.layoutBox[d], r[d])
        } else
            Vw(o, t.layoutBox, r) && Wt(d => {
                const f = s ? t.measuredBox[d] : t.layoutBox[d]
                  , h = Ue(r[d]);
                f.max = f.min + h,
                e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
                e.relativeTarget[d].max = e.relativeTarget[d].min + h)
            }
            );
        const a = ui();
        ko(a, r, t.layoutBox);
        const l = ui();
        s ? ko(l, e.applyTransform(i, !0), t.measuredBox) : ko(l, r, t.layoutBox);
        const u = !Nw(a);
        let c = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {snapshot: f, layout: h} = d;
                if (f && h) {
                    const v = Se();
                    Qa(v, t.layoutBox, f.layoutBox);
                    const g = Se();
                    Qa(g, r, h.layoutBox),
                    Dw(v, g) || (c = !0),
                    d.options.layoutRoot && (e.relativeTarget = g,
                    e.relativeTargetOrigin = v,
                    e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: c
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function NM(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function DM(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function LM(e) {
    e.clearSnapshot()
}
function Um(e) {
    e.clearMeasurements()
}
function Wm(e) {
    e.isLayoutDirty = !1
}
function OM(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function Hm(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function jM(e) {
    e.resolveTargetDelta()
}
function IM(e) {
    e.calcProjection()
}
function VM(e) {
    e.resetSkewAndRotation()
}
function FM(e) {
    e.removeLeadSnapshot()
}
function Km(e, t, n) {
    e.translate = fe(t.translate, 0, n),
    e.scale = fe(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function Gm(e, t, n, r) {
    e.min = fe(t.min, n.min, r),
    e.max = fe(t.max, n.max, r)
}
function _M(e, t, n, r) {
    Gm(e.x, t.x, n.x, r),
    Gm(e.y, t.y, n.y, r)
}
function zM(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const BM = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , Qm = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , Ym = Qm("applewebkit/") && !Qm("chrome/") ? Math.round : xt;
function Xm(e) {
    e.min = Ym(e.min),
    e.max = Ym(e.max)
}
function $M(e) {
    Xm(e.x),
    Xm(e.y)
}
function Vw(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !dM(Fm(t), Fm(n), .2)
}
function UM(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot)
}
const WM = Iw({
    attachResizeListener: (e, t) => Jo(e, "resize", t),
    measureScroll: () => {
        var e, t;
        return {
            x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
            y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
        }
    }
    ,
    checkIsScrollRoot: () => !0
})
  , Cu = {
    current: void 0
}
  , Fw = Iw({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!Cu.current) {
            const e = new WM({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            Cu.current = e
        }
        return Cu.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , _w = w.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
function HM(e=!0) {
    const t = w.useContext(Sf);
    if (t === null)
        return [!0, null];
    const {isPresent: n, onExitComplete: r, register: i} = t
      , o = w.useId();
    w.useEffect( () => {
        if (e)
            return i(o)
    }
    , [e]);
    const s = w.useCallback( () => e && r && r(o), [o, r, e]);
    return !n && r ? [!1, s] : [!0]
}
const zw = w.createContext({
    strict: !1
})
  , qm = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
};
let Zm = !1;
function KM() {
    if (Zm)
        return;
    const e = {};
    for (const t in qm)
        e[t] = {
            isEnabled: n => qm[t].some(r => !!n[r])
        };
    mw(e),
    Zm = !0
}
function Bw() {
    return KM(),
    VA()
}
function GM(e) {
    const t = Bw();
    for (const n in e)
        t[n] = {
            ...t[n],
            ...e[n]
        };
    mw(t)
}
const QM = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function Ya(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || QM.has(e)
}
let $w = e => !Ya(e);
function YM(e) {
    typeof e == "function" && ($w = t => t.startsWith("on") ? !Ya(t) : e(t))
}
try {
    YM(require("@emotion/is-prop-valid").default)
} catch {}
function XM(e, t, n) {
    const r = {};
    for (const i in e)
        i === "values" && typeof e.values == "object" || Ae(e[i]) || ($w(i) || n === !0 && Ya(i) || !t && !Ya(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
    return r
}
const Rl = w.createContext({});
function qM(e, t) {
    if (kl(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || Zo(n) ? n : void 0,
            animate: Zo(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function ZM(e) {
    const {initial: t, animate: n} = qM(e, w.useContext(Rl));
    return w.useMemo( () => ({
        initial: t,
        animate: n
    }), [Jm(t), Jm(n)])
}
function Jm(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const Gf = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function Uw(e, t, n) {
    for (const r in t)
        !Ae(t[r]) && !Ew(r, n) && (e[r] = t[r])
}
function JM({transformTemplate: e}, t) {
    return w.useMemo( () => {
        const n = Gf();
        return Hf(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function eN(e, t) {
    const n = e.style || {}
      , r = {};
    return Uw(r, n, e),
    Object.assign(r, JM(e, t)),
    r
}
function tN(e, t) {
    const n = {}
      , r = eN(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
const Ww = () => ({
    ...Gf(),
    attrs: {}
});
function nN(e, t, n, r) {
    const i = w.useMemo( () => {
        const o = Ww();
        return Cw(o, t, bw(r), e.transformTemplate, e.style),
        {
            ...o.attrs,
            style: {
                ...o.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const o = {};
        Uw(o, e.style, e),
        i.style = {
            ...o,
            ...i.style
        }
    }
    return i
}
const rN = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Qf(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(rN.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function iN(e, t, n, {latestValues: r}, i, o=!1, s) {
    const l = (s ?? Qf(e) ? nN : tN)(t, r, i, e)
      , u = XM(t, typeof e == "string", o)
      , c = e !== w.Fragment ? {
        ...u,
        ...l,
        ref: n
    } : {}
      , {children: d} = t
      , f = w.useMemo( () => Ae(d) ? d.get() : d, [d]);
    return w.createElement(e, {
        ...c,
        children: f
    })
}
function oN({scrapeMotionValuesFromProps: e, createRenderState: t}, n, r, i) {
    return {
        latestValues: sN(n, r, i, e),
        renderState: t()
    }
}
function sN(e, t, n, r) {
    const i = {}
      , o = r(e, {});
    for (const f in o)
        i[f] = ua(o[f]);
    let {initial: s, animate: a} = e;
    const l = kl(e)
      , u = hw(e);
    t && u && !l && e.inherit !== !1 && (s === void 0 && (s = t.initial),
    a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || s === !1;
    const d = c ? a : s;
    if (d && typeof d != "boolean" && !Pl(d)) {
        const f = Array.isArray(d) ? d : [d];
        for (let h = 0; h < f.length; h++) {
            const v = Vf(e, f[h]);
            if (v) {
                const {transitionEnd: g, transition: x, ...m} = v;
                for (const p in m) {
                    let y = m[p];
                    if (Array.isArray(y)) {
                        const S = c ? y.length - 1 : 0;
                        y = y[S]
                    }
                    y !== null && (i[p] = y)
                }
                for (const p in g)
                    i[p] = g[p]
            }
        }
    }
    return i
}
const Hw = e => (t, n) => {
    const r = w.useContext(Rl)
      , i = w.useContext(Sf)
      , o = () => oN(e, t, r, i);
    return n ? o() : o2(o)
}
  , aN = Hw({
    scrapeMotionValuesFromProps: Kf,
    createRenderState: Gf
})
  , lN = Hw({
    scrapeMotionValuesFromProps: Pw,
    createRenderState: Ww
})
  , uN = Symbol.for("motionComponentSymbol");
function cN(e, t, n) {
    const r = w.useRef(n);
    w.useInsertionEffect( () => {
        r.current = n
    }
    );
    const i = w.useRef(null);
    return w.useCallback(o => {
        var a;
        o && ((a = e.onMount) == null || a.call(e, o));
        const s = r.current;
        if (typeof s == "function")
            if (o) {
                const l = s(o);
                typeof l == "function" && (i.current = l)
            } else
                i.current ? (i.current(),
                i.current = null) : s(o);
        else
            s && (s.current = o);
        t && (o ? t.mount(o) : t.unmount())
    }
    , [t])
}
const Kw = w.createContext({});
function Qr(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function dN(e, t, n, r, i, o) {
    var y, S;
    const {visualElement: s} = w.useContext(Rl)
      , a = w.useContext(zw)
      , l = w.useContext(Sf)
      , u = w.useContext(_w)
      , c = u.reducedMotion
      , d = u.skipAnimations
      , f = w.useRef(null)
      , h = w.useRef(!1);
    r = r || a.renderer,
    !f.current && r && (f.current = r(e, {
        visualState: t,
        parent: s,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: c,
        skipAnimations: d,
        isSVG: o
    }),
    h.current && f.current && (f.current.manuallyAnimateOnMount = !0));
    const v = f.current
      , g = w.useContext(Kw);
    v && !v.projection && i && (v.type === "html" || v.type === "svg") && fN(f.current, n, i, g);
    const x = w.useRef(!1);
    w.useInsertionEffect( () => {
        v && x.current && v.update(n, l)
    }
    );
    const m = n[ew]
      , p = w.useRef(!!m && typeof window < "u" && !((y = window.MotionHandoffIsComplete) != null && y.call(window, m)) && ((S = window.MotionHasOptimisedAnimation) == null ? void 0 : S.call(window, m)));
    return a2( () => {
        h.current = !0,
        v && (x.current = !0,
        window.MotionIsMounted = !0,
        v.updateFeatures(),
        v.scheduleRenderMicrotask(),
        p.current && v.animationState && v.animationState.animateChanges())
    }
    ),
    w.useEffect( () => {
        v && (!p.current && v.animationState && v.animationState.animateChanges(),
        p.current && (queueMicrotask( () => {
            var C;
            (C = window.MotionHandoffMarkAsComplete) == null || C.call(window, m)
        }
        ),
        p.current = !1),
        v.enteringChildren = void 0)
    }
    ),
    v
}
function fN(e, t, n, r) {
    const {layoutId: i, layout: o, drag: s, dragConstraints: a, layoutScroll: l, layoutRoot: u, layoutCrossfade: c} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : Gw(e.parent)),
    e.projection.setOptions({
        layoutId: i,
        layout: o,
        alwaysMeasureLayout: !!s || a && Qr(a),
        visualElement: e,
        animationType: typeof o == "string" ? o : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u
    })
}
function Gw(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : Gw(e.parent)
}
function Tu(e, {forwardMotionProps: t=!1, type: n}={}, r, i) {
    r && GM(r);
    const o = n ? n === "svg" : Qf(e)
      , s = o ? lN : aN;
    function a(u, c) {
        let d;
        const f = {
            ...w.useContext(_w),
            ...u,
            layoutId: hN(u)
        }
          , {isStatic: h} = f
          , v = ZM(u)
          , g = s(u, h);
        if (!h && typeof window < "u") {
            pN();
            const x = mN(f);
            d = x.MeasureLayout,
            v.visualElement = dN(e, g, f, i, x.ProjectionNode, o)
        }
        return E.jsxs(Rl.Provider, {
            value: v,
            children: [d && v.visualElement ? E.jsx(d, {
                visualElement: v.visualElement,
                ...f
            }) : null, iN(e, u, cN(g, v.visualElement, c), g, h, t, o)]
        })
    }
    a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
    const l = w.forwardRef(a);
    return l[uN] = e,
    l
}
function hN({layoutId: e}) {
    const t = w.useContext(hx).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function pN(e, t) {
    w.useContext(zw).strict
}
function mN(e) {
    const t = Bw()
      , {drag: n, layout: r} = t;
    if (!n && !r)
        return {};
    const i = {
        ...n,
        ...r
    };
    return {
        MeasureLayout: n != null && n.isEnabled(e) || r != null && r.isEnabled(e) ? i.MeasureLayout : void 0,
        ProjectionNode: i.ProjectionNode
    }
}
function gN(e, t) {
    if (typeof Proxy > "u")
        return Tu;
    const n = new Map
      , r = (o, s) => Tu(o, s, e, t)
      , i = (o, s) => r(o, s);
    return new Proxy(i,{
        get: (o, s) => s === "create" ? r : (n.has(s) || n.set(s, Tu(s, void 0, e, t)),
        n.get(s))
    })
}
const yN = (e, t) => t.isSVG ?? Qf(e) ? new eM(t) : new QA(t,{
    allowProjection: e !== w.Fragment
});
class vN extends ur {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = oM(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        Pl(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(),
        (t = this.unmountControls) == null || t.call(this)
    }
}
let xN = 0;
class wN extends ur {
    constructor() {
        super(...arguments),
        this.id = xN++,
        this.isExitComplete = !1
    }
    update() {
        var o;
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r)
            return;
        if (t && r === !1) {
            if (this.isExitComplete) {
                const {initial: s, custom: a} = this.node.getProps();
                if (typeof s == "string") {
                    const l = Nr(this.node, s, a);
                    if (l) {
                        const {transition: u, transitionEnd: c, ...d} = l;
                        for (const f in d)
                            (o = this.node.getValue(f)) == null || o.jump(d[f])
                    }
                }
                this.node.animationState.reset(),
                this.node.animationState.animateChanges()
            } else
                this.node.animationState.setActive("exit", !1);
            this.isExitComplete = !1;
            return
        }
        const i = this.node.animationState.setActive("exit", !t);
        n && !t && i.then( () => {
            this.isExitComplete = !0,
            n(this.id)
        }
        )
    }
    mount() {
        const {register: t, onExitComplete: n} = this.node.presenceContext || {};
        n && n(this.id),
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const SN = {
    animation: {
        Feature: vN
    },
    exit: {
        Feature: wN
    }
};
function hs(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const EN = e => t => Bf(t) && e(t, hs(t));
function Ro(e, t, n, r) {
    return Jo(e, t, EN(n), r)
}
const Qw = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , eg = (e, t) => Math.abs(e - t);
function CN(e, t) {
    const n = eg(e.x, t.x)
      , r = eg(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
const tg = new Set(["auto", "scroll"]);
class Yw {
    constructor(t, n, {transformPagePoint: r, contextWindow: i=window, dragSnapToOrigin: o=!1, distanceThreshold: s=3, element: a}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.lastRawMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.scrollPositions = new Map,
        this.removeScrollListeners = null,
        this.onElementScroll = h => {
            this.handleScroll(h.target)
        }
        ,
        this.onWindowScroll = () => {
            this.handleScroll(window)
        }
        ,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            this.lastRawMoveEventInfo && (this.lastMoveEventInfo = $s(this.lastRawMoveEventInfo, this.transformPagePoint));
            const h = bu(this.lastMoveEventInfo, this.history)
              , v = this.startEvent !== null
              , g = CN(h.offset, {
                x: 0,
                y: 0
            }) >= this.distanceThreshold;
            if (!v && !g)
                return;
            const {point: x} = h
              , {timestamp: m} = Re;
            this.history.push({
                ...x,
                timestamp: m
            });
            const {onStart: p, onMove: y} = this.handlers;
            v || (p && p(this.lastMoveEvent, h),
            this.startEvent = this.lastMoveEvent),
            y && y(this.lastMoveEvent, h)
        }
        ,
        this.handlePointerMove = (h, v) => {
            this.lastMoveEvent = h,
            this.lastRawMoveEventInfo = v,
            this.lastMoveEventInfo = $s(v, this.transformPagePoint),
            ie.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (h, v) => {
            this.end();
            const {onEnd: g, onSessionEnd: x, resumeAnimation: m} = this.handlers;
            if ((this.dragSnapToOrigin || !this.startEvent) && m && m(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const p = bu(h.type === "pointercancel" ? this.lastMoveEventInfo : $s(v, this.transformPagePoint), this.history);
            this.startEvent && g && g(h, p),
            x && x(h, p)
        }
        ,
        !Bf(t))
            return;
        this.dragSnapToOrigin = o,
        this.handlers = n,
        this.transformPagePoint = r,
        this.distanceThreshold = s,
        this.contextWindow = i || window;
        const l = hs(t)
          , u = $s(l, this.transformPagePoint)
          , {point: c} = u
          , {timestamp: d} = Re;
        this.history = [{
            ...c,
            timestamp: d
        }];
        const {onSessionStart: f} = n;
        f && f(t, bu(u, this.history)),
        this.removeListeners = cs(Ro(this.contextWindow, "pointermove", this.handlePointerMove), Ro(this.contextWindow, "pointerup", this.handlePointerUp), Ro(this.contextWindow, "pointercancel", this.handlePointerUp)),
        a && this.startScrollTracking(a)
    }
    startScrollTracking(t) {
        let n = t.parentElement;
        for (; n; ) {
            const r = getComputedStyle(n);
            (tg.has(r.overflowX) || tg.has(r.overflowY)) && this.scrollPositions.set(n, {
                x: n.scrollLeft,
                y: n.scrollTop
            }),
            n = n.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }),
        window.addEventListener("scroll", this.onElementScroll, {
            capture: !0
        }),
        window.addEventListener("scroll", this.onWindowScroll),
        this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }),
            window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const n = this.scrollPositions.get(t);
        if (!n)
            return;
        const r = t === window
          , i = r ? {
            x: window.scrollX,
            y: window.scrollY
        } : {
            x: t.scrollLeft,
            y: t.scrollTop
        }
          , o = {
            x: i.x - n.x,
            y: i.y - n.y
        };
        o.x === 0 && o.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += o.x,
        this.lastMoveEventInfo.point.y += o.y) : this.history.length > 0 && (this.history[0].x -= o.x,
        this.history[0].y -= o.y),
        this.scrollPositions.set(t, i),
        ie.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        or(this.updatePoint)
    }
}
function $s(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function ng(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function bu({point: e}, t) {
    return {
        point: e,
        delta: ng(e, Xw(t)),
        offset: ng(e, TN(t)),
        velocity: bN(t, .1)
    }
}
function TN(e) {
    return e[0]
}
function Xw(e) {
    return e[e.length - 1]
}
function bN(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const i = Xw(e);
    for (; n >= 0 && (r = e[n],
    !(i.timestamp - r.timestamp > tt(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    r === e[0] && e.length > 2 && i.timestamp - r.timestamp > tt(t) * 2 && (r = e[1]);
    const o = yt(i.timestamp - r.timestamp);
    if (o === 0)
        return {
            x: 0,
            y: 0
        };
    const s = {
        x: (i.x - r.x) / o,
        y: (i.y - r.y) / o
    };
    return s.x === 1 / 0 && (s.x = 0),
    s.y === 1 / 0 && (s.y = 0),
    s
}
function PN(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? fe(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? fe(n, e, r.max) : Math.min(e, n)),
    e
}
function rg(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function kN(e, {top: t, left: n, bottom: r, right: i}) {
    return {
        x: rg(e.x, n, i),
        y: rg(e.y, t, r)
    }
}
function ig(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function RN(e, t) {
    return {
        x: ig(e.x, t.x),
        y: ig(e.y, t.y)
    }
}
function AN(e, t) {
    let n = .5;
    const r = Ue(e)
      , i = Ue(t);
    return i > r ? n = Xo(t.min, t.max - r, e.min) : r > i && (n = Xo(e.min, e.max - i, t.min)),
    tn(0, 1, n)
}
function MN(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const sd = .35;
function NN(e=sd) {
    return e === !1 ? e = 0 : e === !0 && (e = sd),
    {
        x: og(e, "left", "right"),
        y: og(e, "top", "bottom")
    }
}
function og(e, t, n) {
    return {
        min: sg(e, t),
        max: sg(e, n)
    }
}
function sg(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const DN = new WeakMap;
class LN {
    constructor(t) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Se(),
        this.latestPointerEvent = null,
        this.latestPanInfo = null,
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1, distanceThreshold: r}={}) {
        const {presenceContext: i} = this.visualElement;
        if (i && i.isPresent === !1)
            return;
        const o = d => {
            n && this.snapToCursor(hs(d).point),
            this.stopAnimation()
        }
          , s = (d, f) => {
            const {drag: h, dragPropagation: v, onDragStart: g} = this.getProps();
            if (h && !v && (this.openDragLock && this.openDragLock(),
            this.openDragLock = hA(h),
            !this.openDragLock))
                return;
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            Wt(m => {
                let p = this.getAxisMotionValue(m).get() || 0;
                if (Jt.test(p)) {
                    const {projection: y} = this.visualElement;
                    if (y && y.layout) {
                        const S = y.layout.layoutBox[m];
                        S && (p = Ue(S) * (parseFloat(p) / 100))
                    }
                }
                this.originPoint[m] = p
            }
            ),
            g && ie.update( () => g(d, f), !1, !0),
            qc(this.visualElement, "transform");
            const {animationState: x} = this.visualElement;
            x && x.setActive("whileDrag", !0)
        }
          , a = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f;
            const {dragPropagation: h, dragDirectionLock: v, onDirectionLock: g, onDrag: x} = this.getProps();
            if (!h && !this.openDragLock)
                return;
            const {offset: m} = f;
            if (v && this.currentDirection === null) {
                this.currentDirection = jN(m),
                this.currentDirection !== null && g && g(this.currentDirection);
                return
            }
            this.updateAxis("x", f.point, m),
            this.updateAxis("y", f.point, m),
            this.visualElement.render(),
            x && ie.update( () => x(d, f), !1, !0)
        }
          , l = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.stop(d, f),
            this.latestPointerEvent = null,
            this.latestPanInfo = null
        }
          , u = () => {
            const {dragSnapToOrigin: d} = this.getProps();
            (d || this.constraints) && this.startAnimation({
                x: 0,
                y: 0
            })
        }
          , {dragSnapToOrigin: c} = this.getProps();
        this.panSession = new Yw(t,{
            onSessionStart: o,
            onStart: s,
            onMove: a,
            onSessionEnd: l,
            resumeAnimation: u
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: Qw(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, n) {
        const r = t || this.latestPointerEvent
          , i = n || this.latestPanInfo
          , o = this.isDragging;
        if (this.cancel(),
        !o || !i || !r)
            return;
        const {velocity: s} = i;
        this.startAnimation(s);
        const {onDragEnd: a} = this.getProps();
        a && ie.postRender( () => a(r, i))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.endPanSession();
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        n && n.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(),
        this.panSession = void 0
    }
    updateAxis(t, n, r) {
        const {drag: i} = this.getProps();
        if (!r || !Us(t, i, this.currentDirection))
            return;
        const o = this.getAxisMotionValue(t);
        let s = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (s = PN(s, this.constraints[t], this.elastic[t])),
        o.set(s)
    }
    resolveConstraints() {
        var o;
        const {dragConstraints: t, dragElastic: n} = this.getProps()
          , r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (o = this.visualElement.projection) == null ? void 0 : o.layout
          , i = this.constraints;
        t && Qr(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = kN(r.layoutBox, t) : this.constraints = !1,
        this.elastic = NN(n),
        i !== this.constraints && !Qr(t) && r && this.constraints && !this.hasMutatedConstraints && Wt(s => {
            this.constraints !== !1 && this.getAxisMotionValue(s) && (this.constraints[s] = MN(r.layoutBox[s], this.constraints[s]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !Qr(t))
            return !1;
        const r = t.current;
        Fi(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
        const {projection: i} = this.visualElement;
        if (!i || !i.layout)
            return !1;
        const o = $A(r, i.root, this.visualElement.getTransformPagePoint());
        let s = RN(i.layout.layoutBox, o);
        if (n) {
            const a = n(_A(s));
            this.hasMutatedConstraints = !!a,
            a && (s = yw(a))
        }
        return s
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: i, dragTransition: o, dragSnapToOrigin: s, onDragTransitionEnd: a} = this.getProps()
          , l = this.constraints || {}
          , u = Wt(c => {
            if (!Us(c, n, this.currentDirection))
                return;
            let d = l && l[c] || {};
            (s === !0 || s === c) && (d = {
                min: 0,
                max: 0
            });
            const f = i ? 200 : 1e6
              , h = i ? 40 : 1e7
              , v = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: f,
                bounceDamping: h,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...o,
                ...d
            };
            return this.startAxisValueAnimation(c, v)
        }
        );
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return qc(this.visualElement, t),
        r.start(If(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        Wt(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`
          , r = this.visualElement.getProps()
          , i = r[n];
        return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        Wt(n => {
            const {drag: r} = this.getProps();
            if (!Us(n, r, this.currentDirection))
                return;
            const {projection: i} = this.visualElement
              , o = this.getAxisMotionValue(n);
            if (i && i.layout) {
                const {min: s, max: a} = i.layout.layoutBox[n]
                  , l = o.get() || 0;
                o.set(t[n] - fe(s, a, .5) + l)
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!Qr(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const i = {
            x: 0,
            y: 0
        };
        Wt(s => {
            const a = this.getAxisMotionValue(s);
            if (a && this.constraints !== !1) {
                const l = a.get();
                i[s] = AN({
                    min: l,
                    max: l
                }, this.constraints[s])
            }
        }
        );
        const {transformTemplate: o} = this.visualElement.getProps();
        this.visualElement.current.style.transform = o ? o({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.constraints = !1,
        this.resolveConstraints(),
        Wt(s => {
            if (!Us(s, t, null))
                return;
            const a = this.getAxisMotionValue(s)
              , {min: l, max: u} = this.constraints[s];
            a.set(fe(l, u, i[s]))
        }
        ),
        this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        DN.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = Ro(t, "pointerdown", u => {
            const {drag: c, dragListener: d=!0} = this.getProps()
              , f = u.target
              , h = f !== t && xA(f);
            c && d && !h && this.start(u)
        }
        );
        let r;
        const i = () => {
            const {dragConstraints: u} = this.getProps();
            Qr(u) && u.current && (this.constraints = this.resolveRefConstraints(),
            r || (r = ON(t, u.current, () => this.scalePositionWithinConstraints())))
        }
          , {projection: o} = this.visualElement
          , s = o.addEventListener("measure", i);
        o && !o.layout && (o.root && o.root.updateScroll(),
        o.updateLayout()),
        ie.read(i);
        const a = Jo(window, "resize", () => this.scalePositionWithinConstraints())
          , l = o.addEventListener("didUpdate", ({delta: u, hasLayoutChanged: c}) => {
            this.isDragging && c && (Wt(d => {
                const f = this.getAxisMotionValue(d);
                f && (this.originPoint[d] += u[d].translate,
                f.set(f.get() + u[d].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            a(),
            n(),
            s(),
            l && l(),
            r && r()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: i=!1, dragConstraints: o=!1, dragElastic: s=sd, dragMomentum: a=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: i,
            dragConstraints: o,
            dragElastic: s,
            dragMomentum: a
        }
    }
}
function ag(e) {
    let t = !0;
    return () => {
        if (t) {
            t = !1;
            return
        }
        e()
    }
}
function ON(e, t, n) {
    const r = gm(e, ag(n))
      , i = gm(t, ag(n));
    return () => {
        r(),
        i()
    }
}
function Us(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function jN(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class IN extends ur {
    constructor(t) {
        super(t),
        this.removeGroupControls = xt,
        this.removeListeners = xt,
        this.controls = new LN(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || xt
    }
    update() {
        const {dragControls: t} = this.node.getProps()
          , {dragControls: n} = this.node.prevProps || {};
        t !== n && (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession()
    }
}
const Pu = e => (t, n) => {
    e && ie.update( () => e(t, n), !1, !0)
}
;
class VN extends ur {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = xt
    }
    onPointerDown(t) {
        this.session = new Yw(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: Qw(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i} = this.node.getProps();
        return {
            onSessionStart: Pu(t),
            onStart: Pu(n),
            onMove: Pu(r),
            onEnd: (o, s) => {
                delete this.session,
                i && ie.postRender( () => i(o, s))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Ro(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
let ku = !1;
class FN extends w.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i} = this.props
          , {projection: o} = t;
        o && (n.group && n.group.add(o),
        r && r.register && i && r.register(o),
        ku && o.root.didUpdate(),
        o.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        o.setOptions({
            ...o.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })),
        ca.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: i, isPresent: o} = this.props
          , {projection: s} = r;
        return s && (s.isPresent = o,
        t.layoutDependency !== n && s.setOptions({
            ...s.options,
            layoutDependency: n
        }),
        ku = !0,
        i || t.layoutDependency !== n || n === void 0 || t.isPresent !== o ? s.willUpdate() : this.safeToRemove(),
        t.isPresent !== o && (o ? s.promote() : s.relegate() || ie.postRender( () => {
            const a = s.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        zf.postRender( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: i} = t;
        ku = !0,
        i && (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        r && r.deregister && r.deregister(i))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function qw(e) {
    const [t,n] = HM()
      , r = w.useContext(hx);
    return E.jsx(FN, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: w.useContext(Kw),
        isPresent: t,
        safeToRemove: n
    })
}
const _N = {
    pan: {
        Feature: VN
    },
    drag: {
        Feature: IN,
        ProjectionNode: Fw,
        MeasureLayout: qw
    }
};
function lg(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const i = "onHover" + n
      , o = r[i];
    o && ie.postRender( () => o(t, hs(t)))
}
class zN extends ur {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = mA(t, (n, r) => (lg(this.node, r, "Start"),
        i => lg(this.node, i, "End"))))
    }
    unmount() {}
}
class BN extends ur {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = cs(Jo(this.node.current, "focus", () => this.onFocus()), Jo(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function ug(e, t, n) {
    const {props: r} = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled)
        return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const i = "onTap" + (n === "End" ? "" : n)
      , o = r[i];
    o && ie.postRender( () => o(t, hs(t)))
}
class $N extends ur {
    mount() {
        const {current: t} = this.node;
        if (!t)
            return;
        const {globalTapTarget: n, propagate: r} = this.node.props;
        this.unmount = SA(t, (i, o) => (ug(this.node, o, "Start"),
        (s, {success: a}) => ug(this.node, s, a ? "End" : "Cancel")), {
            useGlobalTarget: n,
            stopPropagation: (r == null ? void 0 : r.tap) === !1
        })
    }
    unmount() {}
}
const ad = new WeakMap
  , Ru = new WeakMap
  , UN = e => {
    const t = ad.get(e.target);
    t && t(e)
}
  , WN = e => {
    e.forEach(UN)
}
;
function HN({root: e, ...t}) {
    const n = e || document;
    Ru.has(n) || Ru.set(n, {});
    const r = Ru.get(n)
      , i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(WN,{
        root: e,
        ...t
    })),
    r[i]
}
function KN(e, t, n) {
    const r = HN(t);
    return ad.set(e, n),
    r.observe(e),
    () => {
        ad.delete(e),
        r.unobserve(e)
    }
}
const GN = {
    some: 0,
    all: 1
};
class QN extends ur {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: i="some", once: o} = t
          , s = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof i == "number" ? i : GN[i]
        }
          , a = l => {
            const {isIntersecting: u} = l;
            if (this.isInView === u || (this.isInView = u,
            o && !u && this.hasEnteredView))
                return;
            u && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {onViewportEnter: c, onViewportLeave: d} = this.node.getProps()
              , f = u ? c : d;
            f && f(l)
        }
        ;
        return KN(this.node.current, s, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(YN(t, n)) && this.startObserver()
    }
    unmount() {}
}
function YN({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const XN = {
    inView: {
        Feature: QN
    },
    tap: {
        Feature: $N
    },
    focus: {
        Feature: BN
    },
    hover: {
        Feature: zN
    }
}
  , qN = {
    layout: {
        ProjectionNode: Fw,
        MeasureLayout: qw
    }
}
  , ZN = {
    ...SN,
    ...XN,
    ..._N,
    ...qN
}
  , He = gN(ZN, yN)
  , cg = [{
    label: "Technology",
    href: "#technology"
}, {
    label: "Features",
    href: "#features"
}, {
    label: "Applications",
    href: "#applications"
}, {
    label: "Specifications",
    href: "#specifications"
}]
  , JN = () => {
    const [e,t] = w.useState(!1);
    return E.jsxs("nav", {
        className: "fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-silver",
        children: [E.jsxs("div", {
            className: "container mx-auto flex items-center justify-between h-16 px-6",
            children: [E.jsxs("a", {
                href: "#",
                className: "font-display font-bold text-xl tracking-technical text-foreground",
                children: ["DEEP", E.jsx("span", {
                    className: "text-primary",
                    children: "TECH"
                }), "DESIGN"]
            }), E.jsxs("div", {
                className: "hidden md:flex items-center gap-8",
                children: [cg.map(n => E.jsx("a", {
                    href: n.href,
                    className: "font-body text-sm tracking-technical text-steel transition-snap hover:text-foreground uppercase",
                    children: n.label
                }, n.href)), E.jsx("a", {
                    href: "#contact",
                    className: "bg-primary text-primary-foreground px-5 py-2 text-sm font-display font-medium tracking-technical uppercase transition-snap hover:opacity-90",
                    children: "Request Quote"
                })]
            }), E.jsx("button", {
                className: "md:hidden text-foreground",
                onClick: () => t(!e),
                "aria-label": "Toggle menu",
                children: e ? E.jsx(P0, {
                    size: 24
                }) : E.jsx(Lb, {
                    size: 24
                })
            })]
        }), e && E.jsxs(He.div, {
            initial: {
                opacity: 0,
                y: -8
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                duration: .18
            },
            className: "md:hidden bg-background border-b border-silver px-6 pb-6",
            children: [cg.map(n => E.jsx("a", {
                href: n.href,
                onClick: () => t(!1),
                className: "block py-3 font-body text-sm tracking-technical text-steel uppercase border-b border-silver",
                children: n.label
            }, n.href)), E.jsx("a", {
                href: "#contact",
                onClick: () => t(!1),
                className: "block mt-4 bg-primary text-primary-foreground px-5 py-3 text-sm font-display font-medium tracking-technical uppercase text-center",
                children: "Request Quote"
            })]
        })]
    })
}
  , eD = "/assets/hero-instrument-Dvk5W5WG.jpg"
  , tD = () => E.jsxs("section", {
    className: "relative pt-16 bg-background",
    children: [E.jsx("div", {
        className: "container mx-auto px-6",
        children: E.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[85vh] items-center",
            children: [E.jsxs(He.div, {
                initial: {
                    opacity: 0,
                    x: -20
                },
                animate: {
                    opacity: 1,
                    x: 0
                },
                transition: {
                    duration: .5,
                    ease: "easeOut"
                },
                className: "py-16 lg:py-24 lg:pr-16",
                children: [E.jsx("p", {
                    className: "font-body text-xs tracking-wide-technical text-steel uppercase mb-6",
                    children: "Precision Optical Systems — Series X7"
                }), E.jsxs("h1", {
                    className: "font-display font-bold text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] mb-6",
                    children: ["Calibrated for", E.jsx("br", {}), E.jsx("span", {
                        className: "text-primary",
                        children: "Sub-Nanometer"
                    }), E.jsx("br", {}), "Resolution"]
                }), E.jsx("p", {
                    className: "font-body text-base text-steel max-w-lg mb-10 leading-relaxed",
                    children: "The DTD-X7 delivers high-throughput spectral analysis with unprecedented accuracy. Engineered for research environments demanding repeatable, traceable measurements at the atomic scale."
                }), E.jsxs("div", {
                    className: "flex flex-col sm:flex-row gap-4",
                    children: [E.jsx("a", {
                        href: "#contact",
                        className: "inline-block bg-primary text-primary-foreground px-8 py-3.5 font-display font-medium text-sm tracking-technical uppercase transition-snap hover:opacity-90 text-center",
                        children: "Request Quote"
                    }), E.jsx("a", {
                        href: "#specifications",
                        className: "inline-block border border-foreground text-foreground px-8 py-3.5 font-display font-medium text-sm tracking-technical uppercase transition-snap hover:bg-foreground hover:text-background text-center",
                        children: "View Specifications"
                    })]
                })]
            }), E.jsxs(He.div, {
                initial: {
                    opacity: 0
                },
                animate: {
                    opacity: 1
                },
                transition: {
                    duration: .6,
                    delay: .2
                },
                className: "relative flex items-center justify-center lg:border-l border-silver",
                children: [E.jsx("img", {
                    src: eD,
                    alt: "DTD-X7 Precision Optical Measurement System",
                    className: "w-full max-w-xl object-contain",
                    loading: "eager"
                }), E.jsx("div", {
                    className: "absolute bottom-12 left-8 hidden lg:block",
                    children: E.jsxs("div", {
                        className: "flex items-end gap-3",
                        children: [E.jsx("div", {
                            className: "w-px h-16 bg-primary"
                        }), E.jsxs("div", {
                            children: [E.jsx("p", {
                                className: "font-body text-xs tracking-technical text-primary uppercase",
                                children: "Optical Path"
                            }), E.jsx("p", {
                                className: "font-body text-xs text-steel",
                                children: "7-element apochromatic lens assembly"
                            })]
                        })]
                    })
                })]
            })]
        })
    }), E.jsx("div", {
        className: "border-t border-silver"
    })]
})
  , nD = () => E.jsx("section", {
    id: "technology",
    className: "bg-cool-gray py-24",
    children: E.jsxs("div", {
        className: "container mx-auto px-6",
        children: [E.jsxs(He.div, {
            initial: {
                opacity: 0,
                y: 16
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .4
            },
            children: [E.jsx("p", {
                className: "font-body text-xs tracking-wide-technical text-steel uppercase mb-3",
                children: "Core Technology"
            }), E.jsx("h2", {
                className: "font-display font-bold text-3xl md:text-4xl text-foreground mb-4",
                children: "Adaptive Spectral Engine"
            }), E.jsx("p", {
                className: "font-body text-base text-steel max-w-2xl mb-16 leading-relaxed",
                children: "Our proprietary adaptive optics platform combines real-time wavefront correction with multi-channel spectral decomposition, enabling sub-nanometer resolution across the full visible and near-IR spectrum."
            })]
        }), E.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-px bg-silver",
            children: [{
                num: "01",
                title: "Wavefront Correction",
                desc: "Deformable mirror array with 4,096 actuators provides real-time aberration compensation at 2 kHz refresh rate."
            }, {
                num: "02",
                title: "Spectral Decomposition",
                desc: "Simultaneous 128-channel spectral analysis with configurable bandpass from 380nm to 1,100nm wavelength range."
            }, {
                num: "03",
                title: "Data Pipeline",
                desc: "Integrated FPGA processing delivers calibrated spectral data at 40 Gbps throughput with <50μs latency."
            }].map( (e, t) => E.jsxs(He.div, {
                initial: {
                    opacity: 0,
                    y: 16
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .4,
                    delay: t * .1
                },
                className: "bg-background p-10",
                children: [E.jsx("span", {
                    className: "font-display font-bold text-3xl text-primary/20 block mb-4",
                    children: e.num
                }), E.jsx("h3", {
                    className: "font-display font-semibold text-lg text-foreground mb-3",
                    children: e.title
                }), E.jsx("p", {
                    className: "font-body text-sm text-steel leading-relaxed",
                    children: e.desc
                })]
            }, e.num))
        })]
    })
})
  , rD = [{
    icon: Pb,
    title: "Sub-Nanometer Accuracy",
    desc: "±0.3nm measurement repeatability certified to ISO 17025 standards across full operational range."
}, {
    icon: Mb,
    title: "High-Throughput Analysis",
    desc: "Process 12,000 measurements per hour with automated sample handling and real-time calibration."
}, {
    icon: bb,
    title: "Integrated FPGA Processing",
    desc: "On-board signal processing eliminates external compute requirements with deterministic latency."
}, {
    icon: Ib,
    title: "Thermal Stabilization",
    desc: "Active Peltier cooling maintains ±0.01°C optical bench stability for drift-free operation."
}, {
    icon: jb,
    title: "GxP Compliance Ready",
    desc: "21 CFR Part 11 compliant data handling with full audit trail and electronic signatures."
}, {
    icon: Ob,
    title: "Multi-Modal Imaging",
    desc: "Configurable brightfield, darkfield, and fluorescence modes with automated filter switching."
}]
  , iD = () => E.jsx("section", {
    id: "features",
    className: "bg-background py-24",
    children: E.jsxs("div", {
        className: "container mx-auto px-6",
        children: [E.jsxs(He.div, {
            initial: {
                opacity: 0,
                y: 16
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .4
            },
            className: "mb-16",
            children: [E.jsx("p", {
                className: "font-body text-xs tracking-wide-technical text-steel uppercase mb-3",
                children: "Engineering Capabilities"
            }), E.jsx("h2", {
                className: "font-display font-bold text-3xl md:text-4xl text-foreground",
                children: "Key Features"
            })]
        }), E.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-silver border border-silver",
            children: rD.map( (e, t) => E.jsx(He.div, {
                initial: {
                    opacity: 0,
                    y: 12
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .35,
                    delay: t * .06
                },
                className: "bg-background p-8 group",
                children: E.jsxs("div", {
                    className: "flex items-start gap-4",
                    children: [E.jsx("div", {
                        className: "w-px h-10 bg-primary shrink-0 mt-1 transition-snap group-hover:h-14"
                    }), E.jsxs("div", {
                        children: [E.jsx(e.icon, {
                            className: "w-5 h-5 text-primary mb-3",
                            strokeWidth: 1.5
                        }), E.jsx("h3", {
                            className: "font-display font-semibold text-base text-foreground mb-2",
                            children: e.title
                        }), E.jsx("p", {
                            className: "font-body text-sm text-steel leading-relaxed",
                            children: e.desc
                        })]
                    })]
                })
            }, e.title))
        })]
    })
})
  , oD = [{
    icon: Ab,
    title: "Research Laboratories",
    desc: "Optimized for academic and government research facilities requiring traceable, high-precision spectral measurements."
}, {
    icon: kb,
    title: "Industrial Quality Control",
    desc: "Inline process monitoring with automated defect detection and statistical process control integration."
}, {
    icon: Nb,
    title: "Scientific Institutions",
    desc: "Supporting multi-disciplinary research programs in materials science, photonics, and semiconductor characterization."
}, {
    icon: Tb,
    title: "Advanced R&D",
    desc: "Enabling next-generation research in quantum materials, thin-film metrology, and nanophotonic device development."
}]
  , sD = () => E.jsx("section", {
    id: "applications",
    className: "bg-cool-gray py-24",
    children: E.jsxs("div", {
        className: "container mx-auto px-6",
        children: [E.jsxs(He.div, {
            initial: {
                opacity: 0,
                y: 16
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .4
            },
            className: "mb-16",
            children: [E.jsx("p", {
                className: "font-body text-xs tracking-wide-technical text-steel uppercase mb-3",
                children: "Application Domains"
            }), E.jsx("h2", {
                className: "font-display font-bold text-3xl md:text-4xl text-foreground",
                children: "Engineered for Critical Environments"
            })]
        }), E.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-2 gap-6",
            children: oD.map( (e, t) => E.jsxs(He.div, {
                initial: {
                    opacity: 0,
                    y: 12
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .35,
                    delay: t * .08
                },
                className: "bg-background border border-silver p-8 flex gap-6 items-start transition-snap hover:border-primary/30",
                children: [E.jsx(e.icon, {
                    className: "w-8 h-8 text-primary shrink-0",
                    strokeWidth: 1.2
                }), E.jsxs("div", {
                    children: [E.jsx("h3", {
                        className: "font-display font-semibold text-lg text-foreground mb-2",
                        children: e.title
                    }), E.jsx("p", {
                        className: "font-body text-sm text-steel leading-relaxed",
                        children: e.desc
                    })]
                })]
            }, e.title))
        })]
    })
})
  , aD = [{
    param: "Spectral Range",
    value: "380 – 1,100 nm"
}, {
    param: "Spectral Resolution",
    value: "≤ 0.3 nm FWHM"
}, {
    param: "Measurement Repeatability",
    value: "± 0.1 nm (2σ)"
}, {
    param: "Channels",
    value: "128 simultaneous"
}, {
    param: "Acquisition Rate",
    value: "12,000 measurements/hr"
}, {
    param: "Data Throughput",
    value: "40 Gbps (FPGA)"
}, {
    param: "Latency",
    value: "< 50 μs"
}, {
    param: "Thermal Stability",
    value: "± 0.01 °C"
}, {
    param: "Operating Temperature",
    value: "15 – 35 °C"
}, {
    param: "Power Consumption",
    value: "850 W (typical)"
}, {
    param: "Dimensions (W × D × H)",
    value: "620 × 480 × 380 mm"
}, {
    param: "Weight",
    value: "42 kg"
}, {
    param: "Interface",
    value: "USB 3.2, Ethernet, RS-232"
}, {
    param: "Compliance",
    value: "CE, ISO 17025, 21 CFR Part 11"
}]
  , lD = () => E.jsx("section", {
    id: "specifications",
    className: "bg-background py-24",
    children: E.jsxs("div", {
        className: "container mx-auto px-6",
        children: [E.jsxs(He.div, {
            initial: {
                opacity: 0,
                y: 16
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .4
            },
            className: "mb-16",
            children: [E.jsx("p", {
                className: "font-body text-xs tracking-wide-technical text-steel uppercase mb-3",
                children: "Technical Data"
            }), E.jsx("h2", {
                className: "font-display font-bold text-3xl md:text-4xl text-foreground",
                children: "Specifications"
            })]
        }), E.jsx(He.div, {
            initial: {
                opacity: 0
            },
            whileInView: {
                opacity: 1
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .4
            },
            className: "border border-silver",
            children: E.jsxs("table", {
                className: "w-full",
                children: [E.jsx("thead", {
                    children: E.jsxs("tr", {
                        className: "border-b border-silver bg-cool-gray",
                        children: [E.jsx("th", {
                            className: "font-display font-semibold text-xs tracking-wide-technical uppercase text-steel text-left px-6 py-4",
                            children: "Parameter"
                        }), E.jsx("th", {
                            className: "font-display font-semibold text-xs tracking-wide-technical uppercase text-steel text-left px-6 py-4",
                            children: "Value"
                        })]
                    })
                }), E.jsx("tbody", {
                    children: aD.map( (e, t) => E.jsxs("tr", {
                        className: `border-b border-silver last:border-b-0 ${t % 2 === 0 ? "bg-background" : "bg-cool-gray/50"}`,
                        children: [E.jsx("td", {
                            className: "font-body text-sm text-foreground px-6 py-3.5",
                            children: e.param
                        }), E.jsx("td", {
                            className: "font-body text-sm text-steel px-6 py-3.5 font-medium",
                            children: e.value
                        })]
                    }, e.param))
                })]
            })
        })]
    })
})
  , uD = "/assets/product-detail-Crw3bM7c.jpg"
  , cD = () => E.jsx("section", {
    className: "bg-cool-gray py-24",
    children: E.jsx("div", {
        className: "container mx-auto px-6",
        children: E.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-0 border border-silver",
            children: [E.jsx("div", {
                className: "bg-background flex items-center justify-center p-12 lg:p-16",
                children: E.jsx(He.img, {
                    src: uD,
                    alt: "DTD-X7 precision optical lens assembly detail",
                    className: "w-full max-w-md object-contain",
                    initial: {
                        opacity: 0
                    },
                    whileInView: {
                        opacity: 1
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .5
                    },
                    loading: "lazy"
                })
            }), E.jsx("div", {
                className: "bg-background border-t lg:border-t-0 lg:border-l border-silver p-10 lg:p-16 flex flex-col justify-center",
                children: E.jsxs(He.div, {
                    initial: {
                        opacity: 0,
                        y: 16
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        duration: .4
                    },
                    children: [E.jsx("p", {
                        className: "font-body text-xs tracking-wide-technical text-steel uppercase mb-3",
                        children: "Engineering Detail"
                    }), E.jsx("h2", {
                        className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-8",
                        children: "Precision at Every Scale"
                    }), E.jsx("div", {
                        className: "space-y-6",
                        children: [{
                            label: "Optical Assembly",
                            detail: "7-element apochromatic design with ultra-low dispersion glass, AR-coated to 99.8% transmission."
                        }, {
                            label: "Sensor Array",
                            detail: "Back-illuminated sCMOS detector, 2048 × 2048 px, 95% quantum efficiency at 550nm."
                        }, {
                            label: "Mechanical Stage",
                            detail: "Piezo-driven XY stage with 1nm positioning resolution and 100mm travel range."
                        }].map(e => E.jsxs("div", {
                            className: "flex items-start gap-4",
                            children: [E.jsx("div", {
                                className: "w-px h-full min-h-[3rem] bg-primary shrink-0"
                            }), E.jsxs("div", {
                                children: [E.jsx("h4", {
                                    className: "font-display font-semibold text-sm text-primary tracking-technical uppercase mb-1",
                                    children: e.label
                                }), E.jsx("p", {
                                    className: "font-body text-sm text-steel leading-relaxed",
                                    children: e.detail
                                })]
                            })]
                        }, e.label))
                    })]
                })
            })]
        })
    })
})
  , dD = () => E.jsx("section", {
    id: "contact",
    className: "bg-foreground py-24",
    children: E.jsxs("div", {
        className: "container mx-auto px-6",
        children: [E.jsxs(He.div, {
            initial: {
                opacity: 0,
                y: 16
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            transition: {
                duration: .4
            },
            className: "text-center max-w-2xl mx-auto mb-14",
            children: [E.jsx("p", {
                className: "font-body text-xs tracking-wide-technical text-steel uppercase mb-3",
                children: "Get Started"
            }), E.jsx("h2", {
                className: "font-display font-bold text-3xl md:text-4xl text-background mb-4",
                children: "Ready to Optimize Your Workflow?"
            }), E.jsx("p", {
                className: "font-body text-base text-silver leading-relaxed",
                children: "Contact our applications engineering team for a technical consultation, product demonstration, or a detailed quotation."
            })]
        }), E.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-px bg-steel/30 max-w-4xl mx-auto",
            children: [{
                icon: Cb,
                title: "Request Quote",
                desc: "Get a customized quotation for your specific requirements.",
                cta: "Request Now",
                primary: !0
            }, {
                icon: Rb,
                title: "Download Datasheet",
                desc: "Access complete technical specifications and application notes.",
                cta: "Download PDF",
                primary: !1
            }, {
                icon: Db,
                title: "Contact Sales",
                desc: "Speak directly with our applications engineering team.",
                cta: "Contact Us",
                primary: !1
            }].map( (e, t) => E.jsxs(He.div, {
                initial: {
                    opacity: 0,
                    y: 12
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    duration: .35,
                    delay: t * .08
                },
                className: "bg-secondary p-8 text-center flex flex-col items-center",
                children: [E.jsx(e.icon, {
                    className: "w-6 h-6 text-primary mb-4",
                    strokeWidth: 1.5
                }), E.jsx("h3", {
                    className: "font-display font-semibold text-base text-secondary-foreground mb-2",
                    children: e.title
                }), E.jsx("p", {
                    className: "font-body text-sm text-silver mb-6 leading-relaxed",
                    children: e.desc
                }), E.jsx("a", {
                    href: "#",
                    className: `inline-block px-6 py-3 text-sm font-display font-medium tracking-technical uppercase transition-snap ${e.primary ? "bg-primary text-primary-foreground hover:opacity-90" : "border border-silver text-silver hover:border-primary hover:text-primary"}`,
                    children: e.cta
                })]
            }, e.title))
        })]
    })
})
  , fD = () => E.jsx("footer", {
    className: "bg-foreground border-t border-steel/20 py-12",
    children: E.jsx("div", {
        className: "container mx-auto px-6",
        children: E.jsxs("div", {
            className: "flex flex-col md:flex-row items-center justify-between gap-6",
            children: [E.jsxs("div", {
                className: "font-display font-bold text-lg tracking-technical text-background",
                children: ["DEEP", E.jsx("span", {
                    className: "text-primary",
                    children: "TECH"
                }), "DESIGN"]
            }), E.jsx("div", {
                className: "flex items-center gap-8",
                children: ["Technology", "Features", "Specifications", "Contact"].map(e => E.jsx("a", {
                    href: `#${e.toLowerCase()}`,
                    className: "font-body text-xs tracking-technical text-silver uppercase transition-snap hover:text-background",
                    children: e
                }, e))
            }), E.jsx("p", {
                className: "font-body text-xs text-silver",
                children: "© 2026 DeepTechDesign. All rights reserved."
            })]
        })
    })
})
  , hD = () => E.jsxs("main", {
    className: "bg-background",
    children: [E.jsx(JN, {}), E.jsx(tD, {}), E.jsx(nD, {}), E.jsx(iD, {}), E.jsx(sD, {}), E.jsx(lD, {}), E.jsx(cD, {}), E.jsx(dD, {}), E.jsx(fD, {})]
})
  , pD = () => {
    const e = Xv();
    return w.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    E.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: E.jsxs("div", {
            className: "text-center",
            children: [E.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404"
            }), E.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found"
            }), E.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home"
            })]
        })
    })
}
  , mD = new tC
  , gD = () => E.jsx(rC, {
    client: mD,
    children: E.jsxs(r2, {
        children: [E.jsx(vP, {}), E.jsx(wT, {}), E.jsx($C, {
            children: E.jsxs(_C, {
                children: [E.jsx(bc, {
                    path: "/",
                    element: E.jsx(hD, {})
                }), E.jsx(bc, {
                    path: "*",
                    element: E.jsx(pD, {})
                })]
            })
        })]
    })
});
Ov(document.getElementById("root")).render(E.jsx(gD, {}));
