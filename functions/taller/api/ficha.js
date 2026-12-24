// GUARDA UNA FICHA NUEVA. Autor: Claude.
// Recibe los datos del editor, comprueba quién los envía y abre una pull request
// en GitHub con la ficha añadida al final de creaciones.js. Nunca escribe en main.
//
// Variables en Cloudflare Pages (Production). NUNCA en el repositorio:
//   GITHUB_TOKEN   secreto, con permiso solo sobre este repositorio
//   ACCESS_TEAM    https://TU-EQUIPO.cloudflareaccess.com
//   ACCESS_AUD     etiqueta AUD de la aplicación de Cloudflare Access

const REPO = "3riic-7/coquiigamers-verification";
const FILE = "creaciones.js";
const MAIN = "main";
const COLORES = ["carcasa", "carcasaDerecha", "centro", "touchpad", "gatillos", "botones", "simbolos", "cruceta", "logo", "sticks", "aros", "luz"];
const TRANSPARENTES = COLORES.filter(k => k !== "simbolos" && k !== "luz");
const PLANTILLAS = ["dualsense", "xbox", "switch"];
const FECHA = /^([1-9]|[12]\d|3[01]) de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de 20\d\d$/;

class Aviso extends Error {
  constructor(status, message, url) { super(message); this.status = status; this.url = url; }
}
const json = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
});

export async function onRequestPost({ request, env }) {
  try {
    if (!env.GITHUB_TOKEN || !env.ACCESS_TEAM || !env.ACCESS_AUD) throw new Aviso(503, "Faltan variables por configurar en Cloudflare.");
    await comprobarAcceso(request, env);
    if (request.headers.get("origin") !== new URL(request.url).origin) throw new Aviso(403, "Petición no permitida.");
    const raw = await request.text();
    if (raw.length > 20000) throw new Aviso(400, "La ficha es demasiado larga.");
    let datos;
    try { datos = JSON.parse(raw); } catch { throw new Aviso(400, "La ficha no se ha recibido bien."); }
    return json(201, { ok: true, url: await abrirPull(limpiar(datos), env.GITHUB_TOKEN) });
  } catch (e) {
    if (e instanceof Aviso) return json(e.status, { ok: false, error: e.message, url: e.url });
    console.error(e);
    return json(500, { ok: false, error: "Algo ha fallado. No se ha publicado nada." });
  }
}

/* ---------- Acceso: solo quien ha entrado por Cloudflare Access ---------- */
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));

async function comprobarAcceso(request, env) {
  const no = new Aviso(403, "No tienes acceso. Recarga la página y vuelve a entrar.");
  const team = env.ACCESS_TEAM.trim().replace(/\/+$/, "");
  const parts = (request.headers.get("cf-access-jwt-assertion") || "").split(".");
  if (parts.length !== 3) throw no;
  let head, claims, firma;
  try {
    const leer = p => JSON.parse(new TextDecoder().decode(bytes(p)));
    head = leer(parts[0]); claims = leer(parts[1]); firma = bytes(parts[2]);
  } catch { throw no; }
  if (!head || !claims || head.alg !== "RS256") throw no;

  const res = await fetch(team + "/cdn-cgi/access/certs");
  if (!res.ok) throw new Aviso(502, "Cloudflare Access no responde. Prueba en unos minutos.");
  const jwk = ((await res.json()).keys || []).find(k => k.kid === head.kid);
  if (!jwk) throw no;
  const alg = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
  const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e }, alg, false, ["verify"]);
  const buena = await crypto.subtle.verify(alg, key, firma, new TextEncoder().encode(parts[0] + "." + parts[1]));
  const ahora = Date.now() / 1000;
  if (!buena || claims.iss !== team || ![].concat(claims.aud).includes(env.ACCESS_AUD.trim())
    || !(claims.exp > ahora) || (claims.nbf && claims.nbf > ahora + 60)) throw no;
}

/* ---------- Datos: solo pasa lo que la web sabe dibujar ---------- */
function limpiar(d) {
  const texto = (v, max, campo) => {
    const s = typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim() : "";
    if (!s) throw new Aviso(400, "Falta rellenar: " + campo + ".");
    if (s.length > max) throw new Aviso(400, "Demasiado largo: " + campo + ".");
    return s;
  };
  d = d || {};
  const serial = texto(d.serial, 20, "número de serie").toUpperCase();
  if (!/^CG-20\d\d-\d{3}$/.test(serial)) throw new Aviso(400, "El número de serie debe ser como CG-2026-001.");
  const created = texto(d.created, 40, "fecha de terminado"), signed = texto(d.signed, 40, "fecha del certificado");
  if (!FECHA.test(created) || !FECHA.test(signed)) throw new Aviso(400, "Revisa las fechas.");
  if (!Array.isArray(d.pieces) || !d.pieces.length || d.pieces.length > 25) throw new Aviso(400, "Escribe entre 1 y 25 componentes.");
  const c = d.colores || {};
  if (!PLANTILLAS.includes(c.plantilla)) throw new Aviso(400, "Elige una plantilla.");
  const colores = { plantilla: c.plantilla };
  if (c.transparente === true) colores.transparente = true;
  if (c.gelatina === true) colores.gelatina = true;
  for (const k of COLORES) if (c[k] !== undefined) {
    if (!/^#[0-9a-f]{6}$/i.test(c[k])) throw new Aviso(400, "Hay un color que no es válido.");
    colores[k] = c[k].toLowerCase();
  }
  if (c.transparencias !== undefined) {
    const t = c.transparencias;
    if (!Array.isArray(t) || t.some(k => !TRANSPARENTES.includes(k) || !colores[k])) throw new Aviso(400, "Hay una transparencia que no es válida.");
    if (t.length) colores.transparencias = TRANSPARENTES.filter(k => t.includes(k));
  }
  return { serial, colores, name: texto(d.name, 60, "nombre"), signed, created, platform: texto(d.platform, 60, "plataforma"),
    pieces: d.pieces.map(p => texto(p, 240, "componentes")) };
}

function ficha(c) {
  const q = JSON.stringify;
  return `  {
    serial: ${q(c.serial)},
    colores: { ${Object.entries(c.colores).map(([k, v]) => k + ": " + q(v)).join(", ")} },
    name: ${q(c.name)},
    signed: ${q(c.signed)}, created: ${q(c.created)},
    platform: ${q(c.platform)},
    pieces: [
${c.pieces.map(p => "      " + q(p)).join(",\n")}
    ]
  }`;
}

function insertar(texto, c) {
  const norma = s => s.toUpperCase().replace(/[\s\-_]/g, "");
  const usados = [...texto.matchAll(/["']?serial["']?\s*:\s*["']([^"']+)["']/g)].map(m => norma(m[1]));
  if (usados.includes(norma(c.serial))) throw new Aviso(409, "El número " + c.serial + " ya existe en la web.");
  const fin = /([}\[]),?\s*\]\s*;?\s*$/.exec(texto);
  if (!usados.length || !fin || fin[1] !== "}") throw new Aviso(500, "creaciones.js tiene un formato inesperado. No se ha cambiado nada.");
  return texto.slice(0, fin.index + 1) + ",\n" + ficha(c) + "\n];\n";
}

/* ---------- GitHub: rama y pull request ---------- */
async function abrirPull(c, token) {
  const gh = async (method, path, body) => {
    const res = await fetch("https://api.github.com/repos/" + REPO + path, {
      method, body: body && JSON.stringify(body),
      headers: { authorization: "Bearer " + token.trim(), accept: "application/vnd.github+json", "x-github-api-version": "2022-11-28", "user-agent": "coquiigamers-editor" }
    });
    if (res.ok) return res.status === 204 ? null : res.json();
    console.error("GitHub", method, path, res.status, await res.text());
    if (res.status === 401) throw new Aviso(502, "La clave de GitHub ha caducado o no es válida. Hay que renovarla en Cloudflare.");
    if (res.status === 403 || res.status === 404) throw new Aviso(502, "La clave de GitHub no tiene los permisos necesarios.");
    throw new Aviso(502, "GitHub no ha aceptado la ficha. No se ha publicado nada.");
  };

  // De una en una: dos fichas a la vez chocarían en la misma línea del archivo.
  const abiertas = await gh("GET", "/pulls?state=open&per_page=100");
  const otra = abiertas.find(p => p.head.ref.startsWith("ficha/") && p.head.repo && p.head.repo.full_name.toLowerCase() === REPO.toLowerCase());
  if (otra) throw new Aviso(409, "Ya hay una ficha esperando tu aprobación. Apruébala o ciérrala antes de enviar otra.", otra.html_url);

  const base = (await gh("GET", "/git/ref/heads/" + MAIN)).object.sha;
  const actual = await gh("GET", "/contents/" + FILE + "?ref=" + base);
  const nuevo = insertar(new TextDecoder().decode(bytes(actual.content.replace(/\s/g, ""))), c);
  let bin = "";
  for (const b of new TextEncoder().encode(nuevo)) bin += String.fromCharCode(b);

  const rama = "ficha/" + c.serial.toLowerCase() + "-" + Date.now().toString(36);
  await gh("POST", "/git/refs", { ref: "refs/heads/" + rama, sha: base });
  try {
    await gh("PUT", "/contents/" + FILE, { message: "Añadir ficha " + c.serial + " (editor privado)", content: btoa(bin), sha: actual.sha, branch: rama });
    const pr = await gh("POST", "/pulls", {
      title: "Ficha nueva: " + c.serial, head: rama, base: MAIN,
      body: "Enviada desde el editor privado.\n\nAntes de aprobar, comprueba que el número coincide con el certificado impreso y que no hay datos de clientes.\n\nAl aprobarla (Merge) la ficha entra en `main` y se publica."
    });
    return pr.html_url;
  } catch (e) {
    await gh("DELETE", "/git/refs/heads/" + rama).catch(() => {});
    throw e;
  }
}
