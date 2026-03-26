/**
 * Love in Motion — Directus Seed Script
 *
 * Creates collections and populates them with demo data via the Directus REST API.
 * Requires Node 18+ (uses built-in fetch).
 *
 * Usage:  node seed.js
 */

const DIRECTUS_URL = "http://localhost:8055";
const ADMIN_EMAIL = "admin@loveinmotion.app";
const ADMIN_PASSWORD = "admin123";

let accessToken = null;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function api(method, path, body) {
  const headers = { "Content-Type": "application/json" };
  if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;

  const res = await fetch(`${DIRECTUS_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }

  if (!res.ok) {
    const msg = json?.errors?.[0]?.message || text;
    throw new Error(`${method} ${path} → ${res.status}: ${msg}`);
  }

  return json?.data ?? json;
}

// ---------------------------------------------------------------------------
// Authentication
// ---------------------------------------------------------------------------

async function authenticate() {
  console.log("🔑 Authenticating…");
  const data = await api("POST", "/auth/login", {
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
  });
  accessToken = data.access_token;
  console.log("   Authenticated as", ADMIN_EMAIL);
}

// ---------------------------------------------------------------------------
// Collection helpers
// ---------------------------------------------------------------------------

async function getExistingCollections() {
  const data = await api("GET", "/collections");
  const collections = Array.isArray(data) ? data : [];
  const names = collections.map((c) => c.collection).filter(Boolean);
  console.log(`   Found ${names.length} collections (incl. system)`);
  return new Set(names);
}

async function createCollection(collection, fields, meta = {}) {
  console.log(`   Creating collection "${collection}"…`);
  await api("POST", "/collections", {
    collection,
    schema: {},
    meta: {
      icon: meta.icon || "box",
      note: meta.note || null,
      ...meta,
    },
    fields: [
      {
        field: "id",
        type: "integer",
        meta: { hidden: true, readonly: true, interface: "input" },
        schema: { is_primary_key: true, has_auto_increment: true },
      },
      ...fields,
    ],
  });
}

function stringField(field, opts = {}) {
  return {
    field,
    type: "string",
    meta: { interface: "input", ...(opts.meta || {}) },
    schema: { is_nullable: opts.nullable ?? true },
  };
}

function textField(field, opts = {}) {
  return {
    field,
    type: "text",
    meta: { interface: opts.wysiwyg ? "input-rich-text-html" : "input-multiline", ...(opts.meta || {}) },
    schema: { is_nullable: opts.nullable ?? true },
  };
}

function integerField(field, opts = {}) {
  return {
    field,
    type: "integer",
    meta: { interface: "input", ...(opts.meta || {}) },
    schema: { is_nullable: opts.nullable ?? true },
  };
}

function dateField(field, opts = {}) {
  return {
    field,
    type: "date",
    meta: { interface: "datetime", ...(opts.meta || {}) },
    schema: { is_nullable: opts.nullable ?? true },
  };
}

function fileField(field, opts = {}) {
  return {
    field,
    type: "uuid",
    meta: { interface: "file", special: ["file"], ...(opts.meta || {}) },
    schema: { is_nullable: opts.nullable ?? true },
  };
}

// ---------------------------------------------------------------------------
// Permissions — public read access
// ---------------------------------------------------------------------------

async function getPublicPolicyId() {
  const policies = await api("GET", "/policies");
  const pub = policies.find((p) => p.name === "$t:public_label");
  if (!pub) throw new Error("Public policy not found in Directus");
  return pub.id;
}

async function setPublicReadAccess(collection, policyId) {
  console.log(`   Setting public read access for "${collection}"…`);
  await api("POST", "/permissions", {
    policy: policyId,
    collection,
    action: "read",
    fields: ["*"],
  });
}

// ---------------------------------------------------------------------------
// Insert items
// ---------------------------------------------------------------------------

async function insertItems(collection, items) {
  console.log(`   Inserting ${items.length} items into "${collection}"…`);
  await api("POST", `/items/${collection}`, items);
}

// ---------------------------------------------------------------------------
// Schema definitions
// ---------------------------------------------------------------------------

const COLLECTIONS = {
  events: {
    meta: { icon: "event" },
    fields: [
      stringField("title"),
      dateField("date"),
      stringField("time"),
      stringField("location"),
      stringField("type"),
      textField("description"),
    ],
  },
  chakras: {
    meta: { icon: "self_improvement" },
    fields: [
      stringField("name"),
      integerField("number"),
      stringField("color"),
      stringField("body_position"),
      stringField("sanskrit_name"),
      textField("description"),
    ],
  },
  quotes: {
    meta: { icon: "format_quote" },
    fields: [
      textField("text"),
      stringField("author"),
      stringField("source"),
    ],
  },
  pages: {
    meta: { icon: "article" },
    fields: [
      stringField("slug"),
      stringField("title"),
      textField("body", { wysiwyg: true }),
      stringField("meta_description"),
    ],
  },
  infos: {
    meta: { icon: "info" },
    fields: [
      stringField("key"),
      stringField("value"),
    ],
  },
};

// ---------------------------------------------------------------------------
// Demo data
// ---------------------------------------------------------------------------

const DEMO_DATA = {
  events: [
    { title: "Love in Motion — April Session", date: "2026-04-07", time: "20:30", location: "Hasenheide 9, 10967 Berlin", type: "regular", description: "Reguläre Dienstags-Session mit aktiver Kundalini-Meditation. Wir reisen gemeinsam durch die sieben Chakren." },
    { title: "Love in Motion — Spring Awakening", date: "2026-04-14", time: "20:30", location: "Hasenheide 9, 10967 Berlin", type: "extended", description: "Extended Session mit Sounds Exploration — Live-Musik trifft Meditation. Eine klangliche Reise durch die Chakren." },
    { title: "Love in Motion — April Session", date: "2026-04-21", time: "20:30", location: "Hasenheide 9, 10967 Berlin", type: "regular", description: "Reguläre Dienstags-Session." },
    { title: "Love in Motion — April Session", date: "2026-04-28", time: "20:30", location: "Hasenheide 9, 10967 Berlin", type: "regular", description: "Reguläre Dienstags-Session." },
    { title: "Love in Motion — Beltane Special", date: "2026-05-01", time: "20:30", location: "Hasenheide 9, 10967 Berlin", type: "extended", description: "Spezial-Session zum Beltane-Fest mit erweiterter Sound Journey und Gastmusikern." },
    { title: "Love in Motion — Mai Session", date: "2026-05-05", time: "20:30", location: "Hasenheide 9, 10967 Berlin", type: "regular", description: "Reguläre Dienstags-Session." },
  ],

  chakras: [
    { name: "Wurzelchakra", number: 1, color: "#E74C3C", body_position: "Basis der Wirbelsäule", sanskrit_name: "Muladhara", description: "Das Fundament. Verbindung zur Erde, Sicherheit, Überleben und Urvertrauen. Element: Erde." },
    { name: "Sakralchakra", number: 2, color: "#F39C12", body_position: "Unterhalb des Nabels", sanskrit_name: "Svadhisthana", description: "Kreativität, Sinnlichkeit, Emotionen und Lebensfreude. Element: Wasser." },
    { name: "Solarplexuschakra", number: 3, color: "#F1C40F", body_position: "Oberbauch / Solarplexus", sanskrit_name: "Manipura", description: "Persönliche Kraft, Willenskraft, Selbstbewusstsein und Transformation. Element: Feuer." },
    { name: "Herzchakra", number: 4, color: "#27AE60", body_position: "Mitte der Brust", sanskrit_name: "Anahata", description: "Liebe, Mitgefühl, Vergebung und emotionale Heilung. Element: Luft." },
    { name: "Kehlchakra", number: 5, color: "#3498DB", body_position: "Kehle", sanskrit_name: "Vishuddha", description: "Ausdruck, Kommunikation, Wahrheit und Authentizität. Element: Äther." },
    { name: "Stirnchakra", number: 6, color: "#8E44AD", body_position: "Zwischen den Augenbrauen", sanskrit_name: "Ajna", description: "Intuition, innere Weisheit, Klarheit und Vorstellungskraft. Das dritte Auge." },
    { name: "Kronenchakra", number: 7, color: "#9B59B6", body_position: "Scheitel des Kopfes", sanskrit_name: "Sahasrara", description: "Spirituelle Verbindung, Erleuchtung, universelles Bewusstsein. Jenseits der Elemente." },
  ],

  quotes: [
    { text: "Wenn du dich in Liebe bewegst, bewegt sich das ganze Universum mit dir.", author: "Osho", source: "" },
    { text: "Die wahre Liebe beginnt dort, wo nichts als Gegenleistung erwartet wird.", author: "Alejandro Jodorowsky", source: "" },
    { text: "Der Körper ist der Tempel der Seele. Bewegung ist sein Gebet.", author: "Sushanti", source: "Love in Motion" },
    { text: "Meditation ist nicht Flucht vor der Welt, sondern Ankunft in der Wirklichkeit.", author: "Osho", source: "" },
    { text: "Tanze, als würde niemand zusehen. Liebe, als wärst du nie verletzt worden.", author: "Unbekannt", source: "" },
  ],

  pages: [
    {
      slug: "about",
      title: "Über Love in Motion",
      body: "<p>Love in Motion ist eine aktive Meditation, die sich auf die Wirbelsäule und die sieben Chakren (Energiezentren) konzentriert. Die Sessions verwenden Bewegungstechniken, Mantras, Klänge und Atemarbeit, um die Kundalini-Energie zu aktivieren.</p><p>Gegründet von Sushanti, einer erfahrenen Meditationslehrerin mit tiefen Wurzeln in östlichen Weisheitstraditionen. Ihre Praxis vereint Elemente aus Oshos aktiven Meditationen, tantrischer Philosophie und schamanischer Heilarbeit.</p>",
      meta_description: "Love in Motion — Aktive Kundalini-Meditation in Berlin",
    },
    {
      slug: "contact",
      title: "Kontakt",
      body: "<p>Love in Motion findet jeden Dienstag um 20:30 Uhr statt.</p><p>Hasenheide 9, 10967 Berlin</p><p>Keine Vorerfahrung nötig. Komm wie du bist.</p>",
      meta_description: "Kontakt und Anfahrt zu Love in Motion Berlin",
    },
  ],

  infos: [
    { key: "address", value: "Hasenheide 9, 10967 Berlin" },
    { key: "email", value: "info@loveinmotion.app" },
    { key: "instagram", value: "https://www.instagram.com/loveinmotionwakeup/" },
    { key: "donation_amount", value: "10" },
    { key: "session_time", value: "Dienstags, 20:30 Uhr" },
    { key: "phone", value: "" },
  ],
};

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  console.log("=== Love in Motion — Seed Script ===\n");

  await authenticate();

  // Fetch existing collections to avoid duplicates
  console.log("\n📦 Checking existing collections…");
  const existing = await getExistingCollections();

  // Create collections
  console.log("\n📦 Creating collections…");
  for (const [name, def] of Object.entries(COLLECTIONS)) {
    if (existing.has(name)) {
      console.log(`   Skipping "${name}" — already exists`);
      continue;
    }
    await createCollection(name, def.fields, def.meta);
  }

  // Set public read access
  console.log("\n🔓 Setting public read permissions…");
  const publicPolicyId = await getPublicPolicyId();
  console.log(`   Public policy ID: ${publicPolicyId}`);
  for (const name of Object.keys(COLLECTIONS)) {
    try {
      await setPublicReadAccess(name, publicPolicyId);
    } catch (err) {
      // Permission may already exist
      if (err.message.includes("already exists") || err.message.includes("unique") || err.message.includes("UNIQUE")) {
        console.log(`   Skipping "${name}" — permission already set`);
      } else {
        throw err;
      }
    }
  }

  // Insert demo data
  console.log("\n📝 Inserting demo data…");
  for (const [collection, items] of Object.entries(DEMO_DATA)) {
    try {
      await insertItems(collection, items);
    } catch (err) {
      console.error(`   Error inserting into "${collection}": ${err.message}`);
    }
  }

  console.log("\n✅ Seed complete!\n");
}

main().catch((err) => {
  console.error("\n❌ Seed failed:", err.message);
  process.exit(1);
});
