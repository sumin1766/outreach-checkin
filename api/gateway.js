import { TextDecoder as Oe } from "node:util";
function oe({ verifyTossLogin: n, store: e }) {
  if (typeof n != "function" || typeof e?.openVerifiedSession != "function")
    throw new Error(
      "\uD1A0\uC2A4 \uC778\uC99D \uAC80\uC99D\uAE30\uC640 \uC6B4\uC601 \uC800\uC7A5\uC18C\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
    );
  return {
    async login(t) {
      if (
        typeof t?.authorizationCode != "string" ||
        !t.authorizationCode ||
        t.authorizationCode.length > 4096 ||
        typeof t.referrer != "string" ||
        !t.referrer ||
        t.referrer.length > 80
      )
        throw Object.assign(
          new Error(
            "\uD1A0\uC2A4 \uC778\uC99D \uCF54\uB4DC\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
          ),
          { status: 400 },
        );
      let i = await n({
        authorizationCode: t.authorizationCode,
        referrer: t.referrer,
      });
      if (
        typeof i?.userKey != "string" ||
        !i.userKey ||
        typeof i.name != "string" ||
        !i.name.trim()
      )
        throw Object.assign(
          new Error(
            "\uD1A0\uC2A4 \uACC4\uC815\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
          ),
          { status: 401 },
        );
      const before=performance.now(); const result=await e.openVerifiedSession({ userKey: i.userKey, name: i.name, start: t.sessionMode==="bearer" && t.includeState===true }); return {...result,timing:[...(i.timing||[]),performance.now()-before]};
    },
    logout: (t) => e.logout(t),
  };
}
var F = [
  { label: "\uD654", day: 2 },
  { label: "\uBAA9", day: 4 },
  { label: "\uAE08", day: 5 },
];
function x(n = Date.now()) {
  return new Date(n + 9 * 36e5).toISOString().slice(0, 10);
}
function H(n = x()) {
  let e = new Date(n + "T00:00:00Z");
  return (
    e.setUTCDate(e.getUTCDate() - e.getUTCDay()),
    e.toISOString().slice(0, 10)
  );
}
function j(n) {
  let e = new Date(n + "T00:00:00Z");
  return (
    typeof n == "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(n) &&
    Number.isFinite(e.getTime()) &&
    e.toISOString().slice(0, 10) === n
  );
}
function Ie(n, e) {
  return (n.breakWeeks || []).find((t) => t.week === H(e));
}
function ce(n, e) {
  if (
    !(!j(e) || !F.some((t) => t.day === new Date(e + "T00:00:00Z").getUTCDay()))
  )
    return Ie(n, e) || (n.breakDays || []).find((t) => t.date === e);
}
function y(n, e = 400) {
  throw Object.assign(new Error(n), { status: e });
}
var de = {
  SUPABASE_URL_MISSING:
    "Vercel Production\uC5D0 SUPABASE_URL\uC744 \uB4F1\uB85D\uD55C \uB4A4 \uC7AC\uBC30\uD3EC\uD574\uC8FC\uC138\uC694.",
  SUPABASE_URL_INVALID:
    "SUPABASE_URL\uC5D0\uB294 \uD504\uB85C\uC81D\uD2B8\uC758 https://\u2026supabase.co \uC8FC\uC18C\uB9CC \uC785\uB825\uD574\uC8FC\uC138\uC694.",
  SUPABASE_KEY_MISSING:
    "Vercel Production\uC5D0 SUPABASE_SERVICE_ROLE_KEY\uB97C \uB4F1\uB85D\uD55C \uB4A4 \uC7AC\uBC30\uD3EC\uD574\uC8FC\uC138\uC694.",
  SUPABASE_KEY_WRONG_TYPE:
    "\uC11C\uBC84\uC6A9 service_role \uB610\uB294 Secret API key\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. anon\xB7publishable \uD0A4\uB294 \uC0AC\uC6A9\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
  SUPABASE_KEY_FORMAT:
    "\uD0A4\uC758 Value\uC5D0 \uC124\uC815 \uC774\uB984 \uB300\uC2E0 Supabase\uC5D0\uC11C \uBCF5\uC0AC\uD55C \uC11C\uBC84\uC6A9 API \uD0A4 \uC804\uCCB4\uB97C \uB123\uC5B4\uC8FC\uC138\uC694.",
  SUPABASE_KEY_REJECTED:
    "Supabase\uAC00 \uC11C\uBC84 \uD0A4 \uC778\uC99D\uC744 \uAC70\uBD80\uD588\uC2B5\uB2C8\uB2E4. \uD574\uB2F9 \uD504\uB85C\uC81D\uD2B8\uC758 \uC11C\uBC84\uC6A9 \uD0A4\uC778\uC9C0 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
  DB_RPC_MISSING:
    "\uD504\uB85C\uC81D\uD2B8\uC5D0 \uCD9C\uC11D\uBD80 DB \uD568\uC218\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uAC19\uC740 \uD504\uB85C\uC81D\uD2B8\uC5D0 \uCD08\uAE30 \uC124\uC815 SQL\uC744 \uC2E4\uD589\uD588\uB294\uC9C0 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
  DB_PERMISSION_DENIED:
    "DB \uD568\uC218 \uC2E4\uD589 \uAD8C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC11C\uBC84\uC6A9 \uD0A4 \uC885\uB958\uC640 \uCD08\uAE30 SQL\uC758 \uAD8C\uD55C \uC124\uC815\uC744 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
  DB_SCHEMA_UNAVAILABLE:
    "Supabase Data API\uC5D0\uC11C public \uC2A4\uD0A4\uB9C8\uB97C \uC0AC\uC6A9\uD560 \uC218 \uC788\uB294\uC9C0 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
  DB_STARTING:
    "Supabase API\uAC00 \uC544\uC9C1 \uC900\uBE44\uB418\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4. \uD504\uB85C\uC81D\uD2B8 \uC0C1\uD0DC\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
  DB_TIMEOUT:
    "Supabase \uC5F0\uACB0 \uC2DC\uAC04\uC774 \uCD08\uACFC\uB410\uC2B5\uB2C8\uB2E4. \uC7A0\uC2DC \uD6C4 \uB2E4\uC2DC \uD655\uC778\uD574\uC8FC\uC138\uC694.",
  DB_NETWORK_ERROR:
    "\uC11C\uBC84\uC5D0\uC11C Supabase \uC8FC\uC18C\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uD504\uB85C\uC81D\uD2B8 \uC8FC\uC18C\uC640 \uC2E4\uD589 \uC0C1\uD0DC\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
  DB_UNAVAILABLE:
    "DB \uC5F0\uACB0 \uD655\uC778\uC5D0 \uC2E4\uD328\uD588\uC2B5\uB2C8\uB2E4. Vercel \uC11C\uBC84 \uC124\uC815\uACFC Supabase \uD504\uB85C\uC81D\uD2B8 \uC0C1\uD0DC\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
};
function le(n) {
  let e = n?.code;
  return (
    Object.hasOwn(de, e) ||
      (e === "42501"
        ? (e = "DB_PERMISSION_DENIED")
        : ["PGRST202", "42883"].includes(e)
          ? (e = "DB_RPC_MISSING")
          : e === "PGRST106"
            ? (e = "DB_SCHEMA_UNAVAILABLE")
            : ["PGRST000", "PGRST001", "PGRST002", "PGRST003"].includes(e)
              ? (e = "DB_STARTING")
              : ["PGRST301", "PGRST302", "PGRST303"].includes(e) ||
                  [401, 403].includes(n?.status)
                ? (e = "SUPABASE_KEY_REJECTED")
                : ["TimeoutError", "AbortError"].includes(n?.name)
                  ? (e = "DB_TIMEOUT")
                  : n?.name === "TypeError"
                    ? (e = "DB_NETWORK_ERROR")
                    : (e = "DB_UNAVAILABLE")),
    { ok: !1, database: "unavailable", diagnostics: 2, code: e, error: de[e] }
  );
}
var De = {
    "PUT login-copy": "login-copy",
    "PATCH members/title": "members:title",
    "PUT attendance": "attendance",
    "POST members": "members:create",
    "PATCH members": "members:update",
    "PATCH users": "users",
    "PUT settings": "settings",
    "PUT order": "order",
    "PUT breaks": "breaks:save",
    "DELETE breaks": "breaks:delete",
    "PUT break-days": "break-days:save",
    "DELETE break-days": "break-days:delete",
  },
  z = "__Host-checkin",
  W = "miniapp-login-v1",
  A = (n, e) => {
    throw Object.assign(new Error(n), { status: e });
  },
  w = (n, e, t) => {
    ((n.statusCode = e),
      n.setHeader("Content-Type", "application/json; charset=utf-8"),
      n.end(JSON.stringify(t)));
  };
function Ne(n) {
  let e = n.headers.authorization;
  if (e) {
    let t = e.match(/^Bearer ([a-f0-9]{64})$/);
    return (
      t ||
        A(
          "\uB85C\uADF8\uC778 \uC815\uBCF4\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.",
          401,
        ),
      t[1]
    );
  }
  return (
    (n.headers.cookie || "")
      .split(";")
      .map((t) => t.trim())
      .find((t) => t.startsWith(z + "="))
      ?.slice(z.length + 1) || ""
  );
}
function Y(n, e) {
  n.setHeader(
    "Set-Cookie",
    `${z}=${e}; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=${e ? 86400 : 0}`,
  );
}
async function fe(n) {
  /^application\/json(?:\s*;|$)/i.test(n.headers["content-type"] || "") ||
    A(
      "JSON \uD615\uC2DD\uC73C\uB85C \uC694\uCCAD\uD574\uC8FC\uC138\uC694.",
      415,
    );
  let e = n.body;
  if (e === void 0) {
    let t = [],
      i = 0;
    for await (let m of n) {
      let o = Buffer.from(m);
      ((i += o.length),
        i > 3 * 1024 * 1024 &&
          A("\uC694\uCCAD\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.", 413),
        t.push(o));
    }
    e = Buffer.concat(t);
  }
  try {
    return (
      (Buffer.isBuffer(e) || typeof e == "string") &&
        (Buffer.byteLength(e) > 3 * 1024 * 1024 &&
          A("\uC694\uCCAD\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.", 413),
        (e = JSON.parse(
          Buffer.isBuffer(e) ? new Oe("utf-8", { fatal: !0 }).decode(e) : e,
        ))),
      (!e || typeof e != "object" || Array.isArray(e)) &&
        A("\uC798\uBABB\uB41C \uC694\uCCAD\uC785\uB2C8\uB2E4.", 400),
      Buffer.byteLength(JSON.stringify(e)) > 3 * 1024 * 1024 &&
        A("\uC694\uCCAD\uC774 \uB108\uBB34 \uD07D\uB2C8\uB2E4.", 413),
      e
    );
  } catch (t) {
    if (t.status) throw t;
    A("\uC798\uBABB\uB41C JSON \uC694\uCCAD\uC785\uB2C8\uB2E4.", 400);
  }
}
function me({
  getStore: n,
  verifyTossLogin: e,
  loginStatus: t = () => (e ? "configured" : "not_configured"),
  publicOrigin: i,
  miniappOrigins: m = [],
}) {
  let o = new Set([i, ...m]);
  for (let u of o)
    if (new URL(u).origin !== u || !u.startsWith("https://"))
      throw new Error(
        "\uC6B4\uC601 HTTPS origin\uC744 \uC124\uC815\uD574\uC8FC\uC138\uC694.",
      );
  return async function (d, s) {
    (s.setHeader("Cache-Control", "private, no-store"),
      s.setHeader("X-Content-Type-Options", "nosniff"),
      s.setHeader("Vary", "Origin"));
    try {
      let c = d.headers.origin;
      if (
        (c &&
          !o.has(c) &&
          A(
            "\uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC740 \uC694\uCCAD\uC785\uB2C8\uB2E4.",
            403,
          ),
        c &&
          (s.setHeader("Access-Control-Allow-Origin", c),
          s.setHeader("Access-Control-Expose-Headers","Server-Timing"),s.setHeader("Access-Control-Allow-Credentials", "true")),
        d.method === "OPTIONS")
      )
        return (
          c ||
            A(
              "\uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC740 \uC694\uCCAD\uC785\uB2C8\uB2E4.",
              403,
            ),
          s.setHeader(
            "Access-Control-Allow-Methods",
            "GET,POST,PUT,PATCH,DELETE,OPTIONS",
          ),
          s.setHeader(
            "Access-Control-Allow-Headers",
            "Content-Type,Authorization",
          ),
          s.setHeader("Access-Control-Max-Age","600"),(s.statusCode = 204),
          s.end()
        );
      !["GET", "HEAD"].includes(d.method) &&
        !c &&
        A(
          "\uD5C8\uC6A9\uB418\uC9C0 \uC54A\uC740 \uC694\uCCAD\uC785\uB2C8\uB2E4.",
          403,
        );
      let f = new URL(d.url, i),
        l =
          f.pathname === "/api/gateway"
            ? f.searchParams.get("route")
            : f.pathname.slice(5);
      if (
        (f.pathname.startsWith("/api/") ||
          A(
            "\uC694\uCCAD\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
            404,
          ),
        l === "health" && d.method === "GET")
      )
        try {
          return (
            await n().checkConnection(),
            w(s, 200, {
              ok: !0,
              database: "reachable",
              diagnostics: 2,
              serverVersion: W,
              login: t(),
            })
          );
        } catch (T) {
          return w(s, 503, { ...le(T), serverVersion: W });
        }
      if (l === "login-copy" && d.method === "GET") {
        const raw=await n().loginCopy();
        const fields=["label","greeting","guide","footer","tagline","headline","intro","verse","reference"];
        return w(s,200,Object.fromEntries(fields.filter(key=>typeof raw?.[key]==="string").map(key=>[key,raw[key]])));
      }
      let a = Ne(d);
      if (l === "me" && d.method === "GET") {
        let T = null;
        if (a)
          try {
            T = await n().me(a);
          } catch (k) {
            if (k.status !== 401) throw k;
            Y(s, "");
          }
        return w(s, 200, {
          user: T,
          demo: !1,
          today: x(),
          week: H(),
          login: t(),
          serverVersion: W,
        });
      }
      if (l === "login" && d.method === "POST") {
        let T = await fe(d);
        if (!e || t() === "not_configured")
          return w(s, 503, {
            error:
              "\uD1A0\uC2A4 \uB85C\uADF8\uC778 \uC11C\uBC84 \uC778\uC99D\uC11C\uB97C \uC124\uC815\uD558\uACE0 \uB2E4\uC2DC \uC2DC\uB3C4\uD574\uC8FC\uC138\uC694.",
            code: "TOSS_CERT_MISSING",
          });
        let I = await oe({ store: n(), verifyTossLogin: e }).login(T);
        if(I.timing?.length===3) s.setHeader("Server-Timing",I.timing.map((ms,index)=>["exchange","profile","session"][index]+";dur="+Math.round(ms)).join(", "));
        return T.sessionMode === "bearer"
          ? w(s, 200, { ok: !0, sessionToken: I.token,initial:I.initial })
          : (Y(s, I.token), w(s, 200, { ok: !0 }));
      }
      if (l === "logout" && d.method === "POST")
        return (a && (await n().logout(a)), Y(s, ""), w(s, 200, { ok: !0 }));
      a || A("\uB85C\uADF8\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.", 401);
      let b = n();
      if (l === "state" && d.method === "GET")
        return w(s, 200, await b.state(a));
      if (l === "revision" && d.method === "GET") {
        return (w(s, 200, { revision: await b.revision(a) })
        );
      }
      let E = De[`${d.method} ${l}`];
      !E &&
        !(
          ["import/preview", "import/apply"].includes(l) && d.method === "POST"
        ) &&
        A(
          "\uC694\uCCAD\uC744 \uCC3E\uC744 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
          404,
        );
      let _ = await fe(d);
      return l === "import/preview"
        ? w(s, 200, await b.previewCsv(a, _))
        : l === "import/apply"
          ? w(s, 200, await b.applyCsv(a, _))
          : (await b.command(a, E, _), w(s, 200, { ok: !0 }));
    } catch (c) {
      let f = [400, 401, 403, 404, 409, 413, 415, 429, 503].includes(c.status)
        ? c.status
        : 503;
      return [
        "TOSS_CERT_INVALID",
        "TOSS_NETWORK_ERROR",
        "TOSS_LOGIN_REJECTED",
        "TOSS_USER_INVALID",
        "TOSS_DECRYPT_FAILED",
        "TOSS_RESPONSE_INVALID",
        "TOSS_UPSTREAM_ERROR",
        "TOSS_CODE_INVALID",
        "TOSS_TIMEOUT",
      ].includes(c.code)
        ? w(s, f, { code: c.code, error: c.message })
        : w(s, f, {
            error:
              f === 503
                ? "\uC11C\uBC84 \uC5F0\uACB0 \uC124\uC815\uC744 \uD655\uC778\uD574\uC8FC\uC138\uC694."
                : c.message,
          });
    }
  };
}
import { createHash as Ue, randomBytes as Q } from "node:crypto";
var Pe = 2 * 1024 * 1024,
  he = 2e4,
  J = (n, e) => JSON.stringify([n, e.normalize("NFC").trim()]);
function Re(n) {
  ((typeof n != "string" || new TextEncoder().encode(n).length > Pe) &&
    y(
      "UTF-8 CSV \uD30C\uC77C\uC744 2MB \uC774\uD558\uB85C \uC120\uD0DD\uD574\uC8FC\uC138\uC694.",
    ),
    (n = n.replace(/^\uFEFF/, "")));
  let e = [],
    t = [],
    i = "",
    m = !1,
    o = !1,
    u = 1,
    d = 1,
    s = () => {
      (t.push(i),
        (i = ""),
        (o = !1),
        t.length > 400 &&
          y(
            "\uC5F4\uC774 \uB108\uBB34 \uB9CE\uC544\uC694. \uC591\uC2DD\uC744 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
          ));
    },
    c = () => {
      (s(),
        t.some((f) => f.trim()) && e.push({ cells: t, line: d }),
        (t = []),
        (d = u + 1),
        e.length > he + 1 &&
          y(
            "\uD55C \uBC88\uC5D0 \uCD5C\uB300 20,000\uD589\uAE4C\uC9C0 \uC5C5\uB85C\uB4DC\uD560 \uC218 \uC788\uC5B4\uC694.",
          ));
    };
  for (let f = 0; f < n.length; f++) {
    let l = n[f];
    if (m) {
      l === '"'
        ? n[f + 1] === '"'
          ? ((i += '"'), f++)
          : ((m = !1), (o = !0))
        : ((i += l),
          l ===
            `
` && u++);
      continue;
    }
    l === '"'
      ? ((i || o) &&
          y(
            `${u}\uD589: \uB530\uC634\uD45C \uD615\uC2DD\uC774 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC544\uC694.`,
          ),
        (m = !0))
      : l === ","
        ? s()
        : l === "\r" ||
            l ===
              `
`
          ? (c(),
            l === "\r" &&
              n[f + 1] ===
                `
` &&
              f++,
            u++,
            (d = u))
          : (o &&
              y(
                `${u}\uD589: \uB2EB\uB294 \uB530\uC634\uD45C \uB2E4\uC74C\uC5D0\uB294 \uC27C\uD45C\uAC00 \uD544\uC694\uD574\uC694.`,
              ),
            (i += l));
  }
  return (
    m &&
      y(
        "\uB2EB\uD788\uC9C0 \uC54A\uC740 \uB530\uC634\uD45C\uAC00 \uC788\uC5B4\uC694. CSV \uD615\uC2DD\uC744 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
      ),
    (i || t.length || o) && c(),
    e
  );
}
function ue(n) {
  let e = String(n)
    .replace(/\s/g, "")
    .match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\.?$/);
  if (!e) return null;
  let t = `${e[1]}-${e[2].padStart(2, "0")}-${e[3].padStart(2, "0")}`;
  return j(t) ? t : null;
}
function Ce(n) {
  let e = String(n).trim().toUpperCase();
  return ["1", "O", "\uCD9C\uC11D", "TRUE"].includes(e)
    ? 1
    : ["0", "X", "\uBBF8\uCD9C\uC11D", "\uACB0\uC11D", "FALSE"].includes(e)
      ? 0
      : null;
}
function Z(n) {
  let e = n + 1,
    t = "";
  for (; e; )
    (e--,
      (t = String.fromCharCode(65 + (e % 26)) + t),
      (e = Math.floor(e / 26)));
  return t;
}
function X(n, e, { type: t, csv: i }) {
  (e.role !== "admin" &&
    y(
      "\uAD00\uB9AC\uC790\uB9CC \uD30C\uC77C\uC744 \uC5C5\uB85C\uB4DC\uD560 \uC218 \uC788\uC5B4\uC694.",
      403,
    ),
    ["members", "attendance"].includes(t) ||
      y(
        "\uC5C5\uB85C\uB4DC \uC885\uB958\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
      ));
  let m = Re(i);
  m.length < 2 &&
    y(
      "\uC591\uC2DD\uC758 \uC81C\uBAA9 \uC544\uB798\uC5D0 \uB370\uC774\uD130\uB97C \uC785\uB825\uD574\uC8FC\uC138\uC694.",
    );
  let o = m[0].cells.map((r) => r.trim().normalize("NFC")),
    u = new Set();
  for (let r = 0; r < o.length; r++)
    o[r] ||
      (m.slice(1).some((h) => (h.cells[r] ?? "").trim()) &&
        y(
          `\uC81C\uBAA9\uC774 \uC5C6\uB294 ${Z(r)}\uC5F4\uC5D0 \uAC12\uC774 \uC788\uC5B4\uC694. \uC5F4 \uC81C\uBAA9\uC744 \uC785\uB825\uD558\uAC70\uB098 \uD574\uB2F9 \uAC12\uC744 \uD655\uC778\uD574\uC8FC\uC138\uC694.`,
        ),
      u.add(r));
  let d = o.map((r, h) => h).filter((r) => !u.has(r)),
    s = m.map((r) => ({ ...r, cells: r.cells.filter((h, g) => !u.has(g)) })),
    c = s[0].cells.map((r) => r.trim().normalize("NFC")),
    f = [...new Set(c.filter((r, h) => c.indexOf(r) !== h))];
  f.length &&
    y(
      "\uC911\uBCF5\uB41C \uC5F4 \uC774\uB984: " +
        f
          .map(
            (r) =>
              `'${r}' (${c.flatMap((h, g) => (h === r ? [Z(d[g]) + "\uC5F4"] : [])).join(", ")})`,
          )
          .join(" \xB7 ") +
        ". \uAC01 \uC5F4 \uC81C\uBAA9\uC744 \uB2E4\uB974\uAC8C \uC9C0\uC815\uD574\uC8FC\uC138\uC694.",
    );
  for (let r of ["\uC870", "\uC774\uB984"])
    c.includes(r) ||
      y(
        `\uD544\uC218 \uC5F4 '${r}'\uC774 \uC5C6\uC5B4\uC694. \uC591\uC2DD\uC744 \uB2E4\uC2DC \uB0B4\uB824\uBC1B\uC544\uC8FC\uC138\uC694.`,
      );
  let l = t === "attendance" && c.includes("\uB0A0\uC9DC"),
    a = [],
    b = new Set([
      "\uC870",
      "\uC774\uB984",
      "\uC870\uC6D0ID",
      ...(l ? ["\uB0A0\uC9DC", "\uCD9C\uC11D"] : []),
    ]);
  for (let r = 0; r < c.length; r++) {
    let h = c[r];
    if (b.has(h)) continue;
    let g = t === "attendance" && !l ? ue(h) : null;
    (g ||
      y(
        `\uC54C \uC218 \uC5C6\uB294 \uC5F4 '${h}'\uC774 \uC788\uC5B4\uC694. \uC62C\uBC14\uB978 \uC591\uC2DD\uC744 \uC120\uD0DD\uD574\uC8FC\uC138\uC694.`,
      ),
      a.push({ index: r, date: g }));
  }
  (l &&
    !c.includes("\uCD9C\uC11D") &&
    y("\uD544\uC218 \uC5F4 '\uCD9C\uC11D'\uC774 \uC5C6\uC5B4\uC694."),
    t === "attendance" &&
      !l &&
      !a.length &&
      y("\uCD9C\uC11D \uB0A0\uC9DC \uC5F4\uC774 \uC5C6\uC5B4\uC694."));
  let E = [
    ...new Set(
      a
        .filter((r, h) => a.findIndex((g) => g.date === r.date) !== h)
        .map((r) => r.date),
    ),
  ];
  E.length &&
    y(
      "\uAC19\uC740 \uB0A0\uC9DC\uAC00 \uC911\uBCF5\uB418\uC5B4 \uC788\uC5B4\uC694: " +
        E.map(
          (r) =>
            `${r} (${a
              .filter((h) => h.date === r)
              .map((h) => Z(d[h.index]) + "\uC5F4")
              .join(", ")})`,
        ).join(" \xB7 ") +
        ". \uB0A0\uC9DC\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
    );
  let _ = Object.fromEntries(c.map((r, h) => [r, h])),
    T = new Map(n.members.map((r) => [r.id, r])),
    k = new Map();
  for (let r of n.members) {
    let h = J(r.group, r.name);
    (k.has(h) || k.set(h, []), k.get(h).push(r));
  }
  let I = new Map(n.attendance.map((r) => [`${r.memberId}:${r.date}`, r])),
    B = [],
    L = [],
    O = [],
    R = [],
    ee = new Map(),
    te = new Set(),
    ne = 0,
    re = 0,
    P = (r, h) => {
      B.length < 100 && B.push({ line: r, message: h });
    },
    Ee = (r, h) => {
      L.length < 100 && L.push({ line: r, message: h });
    },
    G = 0,
    se = 0,
    ie = 0,
    ae = 0;
  function ye(r) {
    let h = r.cells[_.조].trim(),
      g = Number(h.replace(/조$/, "")),
      p = r.cells[_.이름].trim().normalize("NFC");
    if (!/^(10|[1-9])조?$/.test(h) || !Number.isInteger(g))
      return (
        P(
          r.line,
          "\uC870\uB294 1~10 \uB610\uB294 1\uC870~10\uC870\uB85C \uC785\uB825\uD574\uC8FC\uC138\uC694.",
        ),
        null
      );
    if (!p || p.length > 30)
      return (
        P(
          r.line,
          "\uC774\uB984\uC740 1~30\uC790\uB85C \uC785\uB825\uD574\uC8FC\uC138\uC694.",
        ),
        null
      );
    let S = J(g, p),
      C = _.조원ID === void 0 ? "" : r.cells[_.조원ID].trim(),
      D;
    if (C) {
      if (!/^[1-9]\d*$/.test(C))
        return (
          P(
            r.line,
            "\uC870\uC6D0ID\uB294 \uC591\uC758 \uC815\uC218 \uB610\uB294 \uBE48\uCE78\uC774\uC5B4\uC57C \uD574\uC694.",
          ),
          null
        );
      if (
        ((D = T.get(Number(C))),
        !D || D.group !== g || J(D.group, D.name) !== S)
      )
        return (
          P(
            r.line,
            "\uC870\uC6D0ID\uC640 \uC774\uB984\xB7\uC870\uAC00 \uC77C\uCE58\uD558\uC9C0 \uC54A\uC544\uC694. \uC2E0\uADDC \uC870\uC6D0\uC758 ID\uB294 \uBE44\uC6CC\uC8FC\uC138\uC694.",
          ),
          null
        );
    } else {
      let $ = k.get(S) || [];
      if ($.length > 1)
        return (
          P(
            r.line,
            `${g}\uC870 ${p}: \uB3D9\uBA85\uC774\uC778\uC774 \uC788\uC5B4\uC694. \uD604\uC7AC \uBA85\uB2E8\uC5D0\uC11C \uC870\uC6D0ID\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.`,
          ),
          null
        );
      D = $[0];
    }
    return D && !D.active
      ? (P(
          r.line,
          `${g}\uC870 ${p}: \uBCF4\uAD00\uB41C \uC870\uC6D0\uC774\uC5D0\uC694. \uC870\uC6D0 \uBA54\uB274\uC5D0\uC11C \uBCF5\uC6D0\uD55C \uB4A4 \uC5C5\uB85C\uB4DC\uD574\uC8FC\uC138\uC694.`,
        ),
        null)
      : { key: S, name: p, group: g, memberId: D?.id ?? null };
  }
  for (let r of s.slice(1)) {
    if (r.cells.length !== c.length) {
      P(
        r.line,
        `\uC5F4 \uAC1C\uC218\uAC00 ${c.length}\uAC1C\uC5EC\uC57C \uD574\uC694.`,
      );
      continue;
    }
    let h =
        t === "members"
          ? [{}]
          : l
            ? [{ date: ue(r.cells[_.날짜]), value: r.cells[_.출석] }]
            : a.map((S) => ({ date: S.date, value: r.cells[S.index] })),
      g = h.filter((S) => t === "members" || String(S.value).trim());
    if (((ne += h.length - g.length), !g.length)) continue;
    let p = ye(r);
    if (p)
      for (let S of g) {
        if (R.length >= he) {
          P(
            r.line,
            "\uD55C \uBC88\uC5D0 \uCD5C\uB300 20,000\uAC74\uAE4C\uC9C0 \uC801\uC6A9\uD560 \uC218 \uC788\uC5B4\uC694. \uAE30\uAC04\uC774\uB098 \uC870\uB97C \uB098\uB220\uC8FC\uC138\uC694.",
          );
          break;
        }
        let C;
        if (t === "attendance") {
          if (
            !S.date ||
            !F.some(
              (Ae) => Ae.day === new Date(S.date + "T00:00:00Z").getUTCDay(),
            ) ||
            S.date > x()
          ) {
            P(
              r.line,
              "\uC624\uB298\uAE4C\uC9C0\uC758 \uD654\xB7\uBAA9\xB7\uAE08 \uB0A0\uC9DC\uB9CC \uB4F1\uB85D\uD560 \uC218 \uC788\uC5B4\uC694.",
            );
            continue;
          }
          if (((C = Ce(S.value)), C === null)) {
            P(
              r.line,
              "\uCD9C\uC11D\uC740 1/0, TRUE/FALSE, O/X \uB610\uB294 \uCD9C\uC11D/\uBBF8\uCD9C\uC11D\uC73C\uB85C \uC785\uB825\uD574\uC8FC\uC138\uC694.",
            );
            continue;
          }
        }
        let D =
          t === "members"
            ? `member:${p.memberId ?? p.key}`
            : `${p.memberId ?? p.key}:${S.date}`;
        if (te.has(D)) {
          P(
            r.line,
            `\uAC19\uC740 \uC870\uC6D0${S.date ? "\xB7\uB0A0\uC9DC" : ""}\uAC00 \uC911\uBCF5\uB3FC\uC694.`,
          );
          continue;
        }
        te.add(D);
        let $ = t === "attendance" ? ce(n, S.date) : null;
        if ($) {
          (G++,
            Ee(
              r.line,
              `${S.date} \xB7 ${$.reason}: \uD734\uBB34\uC77C\uC774\uBBC0\uB85C \uC81C\uC678\uD574\uC694.`,
            ));
          continue;
        }
        p.memberId ||
          ee.set(p.key, { key: p.key, name: p.name, group: p.group });
        let M = p.memberId && S.date ? I.get(`${p.memberId}:${S.date}`) : null,
          we = {
            ...p,
            line: r.line,
            ...(t === "attendance"
              ? { date: S.date, checked: C, previous: M ? M.checked : null }
              : {}),
          };
        (R.push(we),
          t === "members"
            ? p.memberId && re++
            : M
              ? M.checked === C
                ? ae++
                : (ie++,
                  O.length < 100 &&
                    O.push({
                      line: r.line,
                      name: p.name,
                      group: p.group,
                      date: S.date,
                      before: M.checked,
                      after: C,
                    }))
              : se++);
      }
  }
  let K = [...ee.values()],
    Te = {
      rows: R.length,
      newMembers: K.length,
      existingMembers: re,
      attendanceAdded: se,
      attendanceChanged: ie,
      attendanceUnchanged: ae,
      skippedHolidays: G,
      ignoredBlank: ne,
      ignoredColumns: u.size,
    },
    ke = JSON.stringify({
      type: t,
      plan: R,
      newMembers: K,
      skipped: L,
      skippedHolidays: G,
    });
  return {
    valid: !B.length && R.length > 0,
    type: t,
    errors: B,
    skipped: L,
    conflicts: O,
    newMembers: K,
    summary: Te,
    plan: R,
    signature: ke,
  };
}
function pe(n) {
  let { plan: e, signature: t, ...i } = n;
  return i;
}
var U = (n) => Ue("sha256").update(n).digest("hex"),
  v = (n, e) => {
    throw Object.assign(new Error(n), { code: e });
  },
  q = class {
    #r;
    #n;
    #s;
    #i;
    constructor({
      url: e,
      serviceRoleKey: t,
      adminUserKey: i,
      fetchImpl: m = globalThis.fetch,
    }) {
      (typeof e != "string" || !e.trim()) &&
        v(
          "SUPABASE_URL\uC744 \uC124\uC815\uD574\uC8FC\uC138\uC694.",
          "SUPABASE_URL_MISSING",
        );
      let o;
      try {
        o = new URL(e.trim());
      } catch {
        v(
          "Supabase \uD504\uB85C\uC81D\uD2B8 \uC8FC\uC18C\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
          "SUPABASE_URL_INVALID",
        );
      }
      if (
        ((o.protocol !== "https:" ||
          o.username ||
          o.password ||
          o.search ||
          o.hash ||
          !["", "/"].includes(o.pathname)) &&
          v(
            "Supabase \uD504\uB85C\uC81D\uD2B8\uC758 HTTPS origin\uC744 \uC0AC\uC6A9\uD574\uC8FC\uC138\uC694.",
            "SUPABASE_URL_INVALID",
          ),
        (typeof t != "string" || !t.trim()) &&
          v(
            "\uC11C\uBC84 \uC804\uC6A9 SUPABASE_SERVICE_ROLE_KEY\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
            "SUPABASE_KEY_MISSING",
          ),
        (t = t.trim()),
        t.startsWith("sb_publishable_") &&
          v(
            "\uC11C\uBC84\uC6A9 API \uD0A4\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
            "SUPABASE_KEY_WRONG_TYPE",
          ),
        (["SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_URL", "service_role"].includes(
          t,
        ) ||
          /\s/.test(t)) &&
          v(
            "\uC11C\uBC84\uC6A9 API \uD0A4 \uAC12\uC744 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
            "SUPABASE_KEY_FORMAT",
          ),
        t.split(".").length === 3)
      ) {
        let u;
        try {
          u = JSON.parse(
            Buffer.from(t.split(".")[1], "base64url").toString(),
          ).role;
        } catch {}
        ["anon", "authenticated"].includes(u) &&
          v(
            "service_role \uD0A4\uB97C \uC0AC\uC6A9\uD574\uC8FC\uC138\uC694.",
            "SUPABASE_KEY_WRONG_TYPE",
          );
      }
      ((this.#r = o.origin), (this.#n = t), (this.#s = i), (this.#i = m));
    }
    async #e(e, t) {
      let i = { apikey: this.#n, "Content-Type": "application/json" };
      this.#n.startsWith("sb_secret_") ||
        (i.Authorization = `Bearer ${this.#n}`);
      let m = await this.#i(`${this.#r}/rest/v1/rpc/${e}`, {
        method: "POST",
        headers: i,
        body: JSON.stringify(t),
        signal: AbortSignal.timeout(15e3),
      });
      if (!m.ok) {
        let u;
        try {
          u = await m.json();
        } catch {}
        let d = u?.code,
          s =
            d === "28000"
              ? 401
              : d === "42501"
                ? 403
                : d === "40001"
                  ? 409
                  : d?.startsWith("22") || d?.startsWith("23") || d === "P0001"
                    ? 400
                    : m.status >= 500
                      ? 503
                      : m.status,
          c = ["28000", "42501", "40001", "P0001"].includes(d)
            ? u.message
            : "DB \uC694\uCCAD\uC744 \uC644\uB8CC\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.";
        throw Object.assign(new Error(c), { status: s, code: d });
      }
      if (m.status === 204) return null;
      let o = await m.text();
      return o ? JSON.parse(o) : null;
    }
    #t(e) {
      if (typeof e != "string" || !e)
        throw Object.assign(
          new Error("\uB85C\uADF8\uC778\uC774 \uD544\uC694\uD569\uB2C8\uB2E4."),
          { status: 401 },
        );
      return U(e);
    }
    loginCopy() { return this.#e("checkin_login_copy",{}); }
    async checkConnection() {
      try {
        await this.me(Q(32).toString("hex"));
      } catch (e) {
        if (e.code === "28000") return;
        throw e;
      }
    }
    async openVerifiedSession(e) {
      if (
        typeof e?.userKey != "string" ||
        !e.userKey ||
        typeof e.name != "string" ||
        !e.name.trim()
      )
        throw new Error(
          "\uC11C\uBC84\uC5D0\uC11C \uAC80\uC99D\uB41C \uD1A0\uC2A4 \uC0AC\uC6A9\uC790 \uC815\uBCF4\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4.",
        );
      let t = this.#s || "!administrator-not-configured!";
      if (e.userKey === "!administrator-not-configured!")
        throw new Error(
          "\uC798\uBABB\uB41C \uC0AC\uC6A9\uC790 \uC2DD\uBCC4\uC790\uC785\uB2C8\uB2E4.",
        );
      let i = Q(32).toString("hex"),
        m = await this.#e(e.start?"checkin_start":"checkin_open_session", {
          p_user_key: e.userKey,
          p_name: e.name,
          p_token_hash: U(i),
          p_admin_user_key: t,
        });
      return e.start?{token:i,initial:m}:{ token: i, user: m };
    }
    me(e) {
      return this.#e("checkin_me", { p_session_hash: this.#t(e) });
    }
    state(e) {
      return this.#e("checkin_state", { p_session_hash: this.#t(e) });
    }
    revision(e) {
      return this.#e("checkin_revision", { p_session_hash: this.#t(e) });
    }
    logout(e) {
      return this.#e("checkin_close_session", { p_session_hash: this.#t(e) });
    }
    command(e, t, i) {
      return this.#e("checkin_command", {
        p_session_hash: this.#t(e),
        p_action: t,
        p_input: i,
      });
    }
    async previewCsv(e, { type: t, csv: i }) {
      let m = await this.state(e),
        o = X(m, m.user, { type: t, csv: i }),
        u = null;
      return (
        o.valid &&
          ((u = Q(32).toString("hex")),
          await this.#e("checkin_prepare_import", {
            p_session_hash: this.#t(e),
            p_token_hash: U(u),
            p_file_hash: U(JSON.stringify([t, i])),
            p_plan_hash: U(o.signature),
            p_revision: m.revision,
          })),
        { ...pe(o), token: u }
      );
    }
    async applyCsv(
      e,
      {
        type: t,
        csv: i,
        token: m,
        newMemberPolicy: o,
        overwriteExisting: u = !1,
      },
    ) {
      let d = await this.state(e),
        s = X(d, d.user, { type: t, csv: i });
      if (!s.valid)
        throw Object.assign(
          new Error(
            "\uD30C\uC77C\uC744 \uB2E4\uC2DC \uD655\uC778\uD574\uC8FC\uC138\uC694.",
          ),
          { status: 400 },
        );
      if (typeof m != "string" || !m)
        throw Object.assign(
          new Error(
            "\uBBF8\uB9AC\uBCF4\uAE30\uB97C \uBA3C\uC800 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
          ),
          { status: 409 },
        );
      if (
        t === "attendance" &&
        s.newMembers.length &&
        !["add", "skip"].includes(o)
      )
        throw Object.assign(
          new Error(
            "\uC2E0\uADDC \uC870\uC6D0 \uCD94\uAC00 \uC5EC\uBD80\uB97C \uC120\uD0DD\uD574\uC8FC\uC138\uC694.",
          ),
          { status: 400 },
        );
      if (typeof u != "boolean")
        throw Object.assign(
          new Error(
            "\uAE30\uC874 \uAE30\uB85D \uBCC0\uACBD \uC5EC\uBD80\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
          ),
          { status: 400 },
        );
      let c = t === "members" || o === "add" ? s.newMembers : [],
        f =
          t === "attendance"
            ? s.plan
                .filter((a) => a.memberId || o === "add")
                .map((a) => ({
                  ...(a.memberId
                    ? { memberId: a.memberId }
                    : { memberKey: a.key }),
                  date: a.date,
                  checked: !!a.checked,
                }))
            : [];
      return {
        ...(await this.#e("checkin_commit_import", {
          p_session_hash: this.#t(e),
          p_token_hash: U(m),
          p_file_hash: U(JSON.stringify([t, i])),
          p_plan_hash: U(s.signature),
          p_members: c,
          p_attendance: f,
          p_overwrite: u,
        })),
        existingMembers: s.summary.existingMembers,
        skippedHolidays: s.summary.skippedHolidays,
        skippedNewRows:
          t === "attendance" && o !== "add"
            ? s.plan.filter((a) => !a.memberId).length
            : 0,
      };
    }
  };
function Se() {
  return new q({
    url: process.env.SUPABASE_URL,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
    adminUserKey: process.env.ADMIN_TOSS_USER_KEY,
  });
}
function ge(n = "outreach-checkin") {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(n))
    throw new Error(
      "\uBBF8\uB2C8\uC571 \uC2DD\uBCC4\uC790\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
    );
  return [
    `https://${n}.apps.tossmini.com`,
    `https://${n}.private-apps.tossmini.com`,
  ];
}
import Be from "node:https";
import {
  X509Certificate as Le,
  createPrivateKey as ve,
  createDecipheriv as $e,
} from "node:crypto";
var Me =
    "https://apps-in-toss-api.toss.im/api-partner/v1/apps-in-toss/user/oauth2",
  N = (n, e, t = 503) => Object.assign(new Error(e), { code: n, status: t }),
  V = (n) =>
    typeof n == "string"
      ? n.trim().replaceAll(
          "\\n",
          `
`,
        )
      : "";
function _e(n = process.env) {
  return V(n.TOSS_CLIENT_CERT) && V(n.TOSS_CLIENT_KEY)
    ? "configured"
    : "not_configured";
}
function xe({
  certificate: n,
  privateKey: e,
  decryptionKey: t,
  aad: i,
  requestImpl: m = Be.request,
}) {
  let o = V(n),
    u = V(e);
  if (!o || !u)
    throw N(
      "TOSS_CERT_MISSING",
      "\uD1A0\uC2A4 \uC11C\uBC84 \uC778\uC99D\uC11C\uC640 \uBE44\uBC00 \uD0A4 \uC124\uC815\uC774 \uD544\uC694\uD569\uB2C8\uB2E4.",
    );
  try {
    if (!new Le(o).checkPrivateKey(ve(u))) throw new Error();
  } catch {
    throw N(
      "TOSS_CERT_INVALID",
      "\uD1A0\uC2A4 \uC778\uC99D\uC11C\uC640 \uBE44\uBC00 \uD0A4\uAC00 \uC62C\uBC14\uB978 \uC30D\uC778\uC9C0 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
    );
  }
  let d = (c) => {
    if (!c || !t || i === void 0 || i === "") return null;
    try {
      let f = Buffer.from(c, "base64"),
        l = Buffer.from(t, "base64");
      if (l.length !== 32 || f.length < 29) throw new Error();
      let a = $e("aes-256-gcm", l, f.subarray(0, 12));
      (a.setAAD(Buffer.from(i)), a.setAuthTag(f.subarray(-16)));
      let b = Buffer.concat([a.update(f.subarray(12, -16)), a.final()])
        .toString("utf8")
        .trim();
      if (!b || b.length > 80) throw new Error();
      return b;
    } catch {
      throw N(
        "TOSS_DECRYPT_FAILED",
        "\uD1A0\uC2A4 \uC0AC\uC6A9\uC790 \uC774\uB984 \uBCF5\uD638\uD654 \uC124\uC815\uC744 \uD655\uC778\uD574\uC8FC\uC138\uC694.",
      );
    }
  };
  function s(c, f, l, a) {
    return new Promise((b, E) => {
      let _ = l ? JSON.stringify(l) : null,
        T = { "Content-Type": "application/json; charset=utf-8" };
      (_ && (T["Content-Length"] = Buffer.byteLength(_)),
        a && (T.Authorization = "Bearer " + a));
      let k = m(
        new URL(Me + c),
        { method: f, cert: o, key: u, rejectUnauthorized: !0, headers: T },
        (I) => {
          let B = [],
            L = 0;
          (I.on("data", (O) => {
            ((L += O.length),
              L > 1024 * 1024
                ? k.destroy(
                    N(
                      "TOSS_RESPONSE_INVALID",
                      "\uD1A0\uC2A4 \uC778\uC99D \uC751\uB2F5\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
                    ),
                  )
                : B.push(O));
          }),
            I.on("error", () =>
              E(
                N(
                  "TOSS_NETWORK_ERROR",
                  "\uD1A0\uC2A4 \uC778\uC99D \uC11C\uBC84 \uC751\uB2F5\uC744 \uBC1B\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
                ),
              ),
            ),
            I.on("end", () => {
              let O;
              try {
                O = JSON.parse(Buffer.concat(B).toString("utf8"));
              } catch {
                return E(
                  N(
                    "TOSS_RESPONSE_INVALID",
                    "\uD1A0\uC2A4 \uC778\uC99D \uC751\uB2F5\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
                  ),
                );
              }
              if (
                I.statusCode !== 200 ||
                O.resultType !== "SUCCESS" ||
                !O.success
              ) {
                let R =
                  [400, 401, 403].includes(I.statusCode) ||
                  O.resultType === "FAIL";
                return E(
                  N(
                    R ? "TOSS_LOGIN_REJECTED" : "TOSS_UPSTREAM_ERROR",
                    R
                      ? "\uD1A0\uC2A4 \uC778\uC99D\uC774 \uB9CC\uB8CC\uB418\uC5C8\uAC70\uB098 \uAC70\uBD80\uB410\uC5B4\uC694. \uB2E4\uC2DC \uB85C\uADF8\uC778\uD574\uC8FC\uC138\uC694."
                      : "\uD1A0\uC2A4 \uC778\uC99D \uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
                    R ? 401 : 503,
                  ),
                );
              }
              b(O.success);
            }));
        },
      );
      (k.setTimeout(1e4, () =>
        k.destroy(
          N(
            "TOSS_TIMEOUT",
            "\uD1A0\uC2A4 \uC778\uC99D \uC694\uCCAD \uC2DC\uAC04\uC774 \uCD08\uACFC\uB410\uC2B5\uB2C8\uB2E4.",
          ),
        ),
      ),
        k.on("error", (I) =>
          E(
            I?.code === "TOSS_TIMEOUT"
              ? I
              : N(
                  "TOSS_NETWORK_ERROR",
                  "\uD1A0\uC2A4 \uC778\uC99D \uC11C\uBC84\uC5D0 \uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4.",
                ),
          ),
        ),
        _ && k.write(_),
        k.end());
    });
  }
  return async function ({ authorizationCode: f, referrer: l }) {
    if (
      typeof f != "string" ||
      !f ||
      f.length > 4096 ||
      !["DEFAULT", "SANDBOX"].includes(l)
    )
      throw N(
        "TOSS_CODE_INVALID",
        "\uD1A0\uC2A4 \uC778\uC99D \uCF54\uB4DC\uB97C \uD655\uC778\uD574\uC8FC\uC138\uC694.",
        400,
      );
    const t0=performance.now(); let a = await s("/generate-token", "POST", {
      authorizationCode: f,
      referrer: l,
    });
    if (
      typeof a.accessToken != "string" ||
      !a.accessToken ||
      a.accessToken.length > 8192
    )
      throw N(
        "TOSS_RESPONSE_INVALID",
        "\uD1A0\uC2A4 \uC778\uC99D \uD1A0\uD070\uC744 \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
      );
    const t1=performance.now(); let b = await s("/login-me", "GET", null, a.accessToken),
      E = b.userKey,
      _ =
        typeof E == "string"
          ? E
          : typeof E == "number" && Number.isSafeInteger(E) && E >= 0
            ? String(E)
            : "";
    if (!/^[A-Za-z0-9_-]{1,200}$/.test(_))
      throw N(
        "TOSS_USER_INVALID",
        "\uD1A0\uC2A4 \uC0AC\uC6A9\uC790 \uC2DD\uBCC4\uC790\uB97C \uD655\uC778\uD560 \uC218 \uC5C6\uC2B5\uB2C8\uB2E4.",
        401,
      );
    return {
      timing:[t1-t0,performance.now()-t1],userKey: _,
      name: d(b.name) || "\uC804\uB3C4\uD300 \uC0AC\uC6A9\uC790",
    };
  };
}
function be(n) {
  return xe({
    certificate: process.env.TOSS_CLIENT_CERT,
    privateKey: process.env.TOSS_CLIENT_KEY,
    decryptionKey: process.env.TOSS_DECRYPTION_KEY_BASE64,
    aad: process.env.TOSS_AAD,
  })(n);
}
var ot = me({
  getStore: Se,
  verifyTossLogin: be,
  loginStatus: _e,
  publicOrigin:
    process.env.PUBLIC_ORIGIN || "https://outreach-checkin.vercel.app",
  miniappOrigins: [
    ...ge(process.env.MINIAPP_APP_NAME || "outreach-checkin"),
    ...(process.env.MINIAPP_ORIGINS || "")
      .split(",")
      .map((n) => n.trim())
      .filter(Boolean),
  ],
});
export { ot as default };
