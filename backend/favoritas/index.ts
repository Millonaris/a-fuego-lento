// Supabase Edge Function "favoritas". El token aleatorio identifica un solo
// dispositivo. No registrar el cuerpo ni devolver errores del motor de datos.
const MAX_BYTES = 24 * 1024;
const MAX_CHANGES = 1024;
const ops = new Set(["create", "join", "invite", "sync", "reset", "cancel", "leave"]);
const errorStatus = { invalid: 400, expired: 410, denied: 403, limit: 429, server: 503 } as const;

async function digest(kind: string, value: string) {
  const bytes = new TextEncoder().encode("afl-v1:" + kind + ":" + value);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return Array.from(hash, (n) => n.toString(16).padStart(2, "0")).join("");
}

async function parseBody(req: Request) {
  if (!req.body || Number(req.headers.get("content-length")) > MAX_BYTES) return null;
  const reader = req.body.getReader();
  const bytes = new Uint8Array(MAX_BYTES);
  let length = 0;
  while (true) {
    const {done, value} = await reader.read();
    if (done) break;
    if (length + value.length > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    bytes.set(value, length);
    length += value.length;
  }
  return JSON.parse(new TextDecoder("utf-8", {fatal:true}).decode(bytes.subarray(0, length)));
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  const headers = new Headers({
    "Vary": "Origin",
    "Cache-Control": "no-store",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey, authorization, x-client-info",
    "Access-Control-Max-Age": "600",
  });
  const reply = (value: object, code = 200) => Response.json(value, {status:code, headers});
  const fail = (error: keyof typeof errorStatus) => reply({error}, errorStatus[error]);

  if (origin != null) {
    if (origin !== "https://millonaris.github.io" &&
        !/^http:\/\/(?:localhost|127\.0\.0\.1)(?::[0-9]{1,5})?$/.test(origin)) {
      return reply({error:"invalid"}, 403);
    }
    headers.set("Access-Control-Allow-Origin", origin);
  }
  if (req.method === "OPTIONS") return new Response(null, {status:204, headers});
  if (req.method !== "POST" || !/^application\/json(?:;|$)/i.test(req.headers.get("content-type") ?? "")) {
    return fail("invalid");
  }
  const input = await parseBody(req).catch(() => null);
  if (!input || typeof input !== "object" || Array.isArray(input)) return fail("invalid");
  const {op, token, code, profile, changes = []} = input;
  if (!ops.has(op) || typeof token !== "string" || !/^[0-9a-f]{64}$/.test(token)) return fail("invalid");

  const hasCode = op === "invite" || op === "join";
  if (hasCode && (typeof code !== "string" || !/^[0-9a-f]{32}$/.test(code))) return fail("invalid");
  if (op === "invite" && profile !== 0 && profile !== 1) return fail("invalid");
  const allow = new Set(["op", "token", "changes"]);
  if (hasCode) allow.add("code");
  if (op === "invite") allow.add("profile");
  if (Object.keys(input).some(k => !allow.has(k))) return fail("invalid");
  if (!Array.isArray(changes)) return fail("invalid");
  if (changes.length > MAX_CHANGES) return fail("limit");
  if (changes.length && !["sync","create","join"].includes(op)) return fail("invalid");
  const ids = new Set<number>();
  for (const pair of changes) {
    if (!Array.isArray(pair) || pair.length !== 2 || !Number.isInteger(pair[0]) ||
        pair[0] < 1 || pair[0] > 10000 || typeof pair[1] !== "boolean" || ids.has(pair[0])) {
      return fail("invalid");
    }
    ids.add(pair[0]);
  }

  try {
    const endpoint = Deno.env.get("SUPABASE_URL");
    const secret = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}").default ||
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!endpoint || !secret) return fail("server");
    const auth = new Headers({"Content-Type": "application/json", "apikey": secret});
    if (!secret.startsWith("sb_secret_")) auth.set("Authorization", "Bearer " + secret);
    const res = await fetch(endpoint + "/rest/v1/rpc/afl_favoritas", {
      method: "POST",
      headers: auth,
      redirect: "error",
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        p_op: op,
        p_token: await digest("device", token),
        p_code: hasCode ? await digest("invite", code) : null,
        p_profile: op === "invite" ? profile : null,
        p_changes: changes,
      }),
    });
    if (!res.ok) {
      await res.body?.cancel();
      return fail("server");
    }
    const result = await res.json();
    if (result?.error) {
      return Object.hasOwn(errorStatus, result.error) ? fail(result.error) : fail("server");
    }
    if (op === "leave") return result?.ok === true ? reply({ok:true}) : fail("server");
    const {profile: mineProfile, mine, other, devices} = result;
    if ((mineProfile !== 0 && mineProfile !== 1) || !Array.isArray(mine) ||
        !Array.isArray(other) || !Number.isInteger(devices)) return fail("server");
    return reply({profile:mineProfile, mine, other, devices});
  } catch {
    return fail("server");
  }
});
