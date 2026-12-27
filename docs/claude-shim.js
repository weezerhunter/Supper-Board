/*
 * Demo shim for Supper Board.
 *
 * The real board runs as a Claude artifact, where `window.claude.use("db")`
 * returns a shared, live database. This file fakes just enough of that API
 * so the page works on its own (GitHub Pages, or opened from disk) with
 * sample data. Changes are kept in this browser's localStorage only.
 */
(function () {
  "use strict";

  var STORE_KEY = "supper-board-demo-v2";

  // ---------- dates ----------
  function pad(n) { return String(n).padStart(2, "0"); }
  function keyOf(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function day(offset) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + offset); return d; }

  // ---------- seed ----------
  function buildSeed() {
    var S = JSON.parse(JSON.stringify(window.SUPPER_SEED)), docs = {}, now = new Date().toISOString();
    S.meals.forEach(function (m) {
      if (m.kind === "leftovers") {
        m.cookedOn = keyOf(day(-m.cookedAgo)); m.useBy = keyOf(day(m.useByIn));
        delete m.cookedAgo; delete m.useByIn;
      } else {
        m.pick = m.pickIn === undefined ? "" : keyOf(day(m.pickIn)); m.useBy = ""; m.addedAt = now;
        delete m.pickIn;
      }
      docs["meals/" + m.id] = m;
    });
    S.draft.forEach(function (m) { docs["draft/" + m.id] = m; });
    S.history.forEach(function (m) {
      m.date = keyOf(day(-m.ago)); m.cookedAt = day(-m.ago).toISOString(); delete m.ago;
      docs["history/" + m.id] = m;
    });
    ["notes", "grocery", "staples", "freezer", "ideas"].forEach(function (c) {
      S[c].forEach(function (x) { x.at = now; docs[c + "/" + x.id] = x; });
    });
    S.todos.forEach(function (t) {
      docs["todos/" + t.id] = { text: t.text, due: t.dueIn === undefined ? "" : keyOf(day(t.dueIn)), by: "u_demo", at: now, done: false };
    });
    // The next delivery Sunday, at least two days out.
    var n = (7 - new Date().getDay()) % 7; if (n < 2) n += 7;
    var pickup = day(n).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }).replace(",", "") + ", afternoon delivery";
    docs["plan/current"] = Object.assign({ pickup: pickup }, S.plan);
    docs["plan/draft"] = Object.assign({ pickup: pickup }, S.draftPlan);
    var w = S.weather;
    w.updatedAt = now;
    w.days = w.days.map(function (d, i) { return { date: keyOf(day(i + 1)), text: d[0], hi: d[1], lo: d[2], rain: d[3] }; });
    docs["home/weather"] = w;
    docs["home/calendar"] = { updatedAt: now, events: S.calendar.map(function (e) {
      var k = keyOf(day(e.dayIn));
      return { id: e.id, title: e.title, location: e.location || "", start: e.time ? k + "T" + e.time + ":00" : k, end: "", allDay: !e.time };
    }) };
    Object.keys(docs).forEach(function (k) { delete docs[k].id; });
    return { seededFor: keyOf(day(0)), docs: docs };
  }

  // Edits last for the day, then the sample kitchen starts fresh.
  function load() {
    try {
      var parsed = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (parsed && parsed.seededFor === keyOf(day(0))) return parsed;
    } catch (e) {}
    return buildSeed();
  }
  var state = load();
  function persist() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }

  // ---------- snapshots & listeners ----------
  var listeners = []; // {kind:"doc"|"col", path, next}
  function freeze(o) { return JSON.parse(JSON.stringify(o)); }
  function docSnap(path) {
    var data = state.docs[path];
    var id = path.split("/").pop();
    return {
      id: id, exists: !!data,
      data: function () { return data ? freeze(data) : undefined; },
      metadata: { fromCache: false, hasPendingWrites: false }
    };
  }
  function colSnap(path) {
    var prefix = path + "/";
    var docs = Object.keys(state.docs)
      .filter(function (k) { return k.indexOf(prefix) === 0 && k.slice(prefix.length).indexOf("/") === -1; })
      .sort()
      .map(docSnap);
    return {
      docs: docs, size: docs.length, empty: !docs.length,
      docChanges: function () { return docs.map(function (d, i) { return { type: "added", doc: d, oldIndex: -1, newIndex: i }; }); },
      metadata: { fromCache: false, hasPendingWrites: false }
    };
  }
  function notify(changedPath) {
    var parent = changedPath.split("/").slice(0, -1).join("/");
    listeners.forEach(function (l) {
      if (l.kind === "doc" && l.path === changedPath) setTimeout(function () { l.next(docSnap(l.path)); }, 0);
      if (l.kind === "col" && l.path === parent) setTimeout(function () { l.next(colSnap(l.path)); }, 0);
    });
  }
  function merge(target, src) {
    Object.keys(src).forEach(function (k) {
      var v = src[k];
      if (v && typeof v === "object" && !Array.isArray(v) && v.__delete__ === true) { delete target[k]; return; }
      if (v && typeof v === "object" && !Array.isArray(v) && target[k] && typeof target[k] === "object" && !Array.isArray(target[k])) {
        merge(target[k], v);
      } else {
        target[k] = freeze(v);
      }
    });
  }
  function reject(code, message) { return Promise.reject({ code: code, message: message }); }

  // ---------- refs ----------
  function docRef(path) {
    return {
      id: path.split("/").pop(),
      path: path,
      get: function () { return Promise.resolve(docSnap(path)); },
      set: function (data) { state.docs[path] = freeze(data); persist(); notify(path); return Promise.resolve(); },
      update: function (data) {
        if (!state.docs[path]) return reject("invalid_argument", "Document does not exist: " + path);
        merge(state.docs[path], data); persist(); notify(path); return Promise.resolve();
      },
      delete: function () { delete state.docs[path]; persist(); notify(path); return Promise.resolve(); },
      onSnapshot: function (next) {
        var l = { kind: "doc", path: path, next: next }; listeners.push(l);
        setTimeout(function () { next(docSnap(path)); }, 0);
        return function () { listeners = listeners.filter(function (x) { return x !== l; }); };
      },
      collection: function (sub) { return colRef(path + "/" + sub); }
    };
  }
  function colRef(path) {
    return {
      path: path,
      doc: function (id) { return docRef(path + "/" + (id || Math.random().toString(36).slice(2, 12))); },
      add: function (data) { var r = this.doc(); return r.set(data).then(function () { return r; }); },
      get: function () { return Promise.resolve(colSnap(path)); },
      onSnapshot: function (next) {
        var l = { kind: "col", path: path, next: next }; listeners.push(l);
        setTimeout(function () { next(colSnap(path)); }, 0);
        return function () { listeners = listeners.filter(function (x) { return x !== l; }); };
      }
    };
  }

  var db = {
    doc: function (p) { return docRef(p); },
    collection: function (p) { return colRef(p); }
  };
  var user = {
    isOwner: function () { return Promise.resolve(true); },
    canEdit: function () { return Promise.resolve(true); },
    can: function () { return Promise.resolve(true); },
    id: function () { return Promise.resolve("u_demo"); },
    profiles: function () { return Promise.resolve({}); }
  };

  window.claude = {
    use: function (name) {
      if (name === "db") return Promise.resolve(db);
      if (name === "user") return Promise.resolve(user);
      return Promise.resolve(null);
    }
  };

  // ---------- demo banner ----------
  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.createElement("div");
    bar.setAttribute("role", "note");
    bar.style.cssText = "background:var(--honey-soft,#FCEEC2);color:var(--ink,#2C1D15);font-size:14px;padding:8px 16px;text-align:center;line-height:1.4";
    bar.innerHTML = "Demo with sample data. Edits are saved only in this browser. ";
    var reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "Reset demo";
    reset.style.cssText = "border:0;background:transparent;font:inherit;font-weight:700;text-decoration:underline;cursor:pointer;color:inherit;padding:0";
    reset.addEventListener("click", function () {
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      location.reload();
    });
    bar.appendChild(reset);
    document.body.insertBefore(bar, document.body.firstChild);
  });
})();
