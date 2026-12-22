import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const results = [];

function addResult(label, passed, detail) {
  results.push({ check: label, result: passed ? "PASS" : "FAIL", detail });
}

function errorCode(error) {
  if (typeof error !== "object" || error === null) return "unknown";

  if ("code" in error && typeof error.code === "string") return error.code;
  if ("statusCode" in error && typeof error.statusCode === "string") return error.statusCode;
  if ("status" in error && typeof error.status === "number") return String(error.status);
  return "unknown";
}

function isAccessDenied(error) {
  if (typeof error !== "object" || error === null) return false;

  const code = "code" in error && typeof error.code === "string" ? error.code : "";
  const status =
    "statusCode" in error && typeof error.statusCode === "string"
      ? error.statusCode
      : "status" in error && typeof error.status === "number"
        ? String(error.status)
        : "";

  return (
    code === "42501" ||
    code === "PGRST301" ||
    status === "401" ||
    status === "403"
  );
}

async function runRequest(label, request, expected, unexpectedSuccessDetail) {
  try {
    const { data, error } = await request();

    if (expected === "denied") {
      if (!error) {
        addResult(
          label,
          false,
          `Request succeeded; ${unexpectedSuccessDetail ?? "a probe row or object may remain."}`,
        );
      } else if (isAccessDenied(error)) {
        addResult(label, true, `Blocked (${errorCode(error)}).`);
      } else {
        addResult(label, false, `Failed for an unrelated reason (${errorCode(error)}).`);
      }
      return;
    }

    if (error) {
      addResult(label, false, `Request failed (${errorCode(error)}).`);
      return;
    }

    const rowCount = Array.isArray(data) ? data.length : data ? 1 : 0;
    if (expected === "published" && rowCount > 0) {
      addResult(label, true, `${rowCount} published row(s) visible.`);
    } else if (expected === "hidden" && rowCount === 0) {
      addResult(label, true, "No unpublished rows visible.");
    } else {
      addResult(
        label,
        false,
        expected === "hidden"
          ? "An unpublished row was visible to the public role."
          : "No published seed row was visible.",
      );
    }
  } catch (error) {
    addResult(label, false, `Request threw (${errorCode(error)}).`);
  }
}

function makeProbeRows() {
  const id = randomUUID();
  const slug = `rls-probe-${id.replaceAll("-", "")}`;
  const userId = randomUUID();

  return {
    ids: {
      admins: userId,
      offices: id,
      posts: id,
      services: id,
      site_settings: 2,
      stats: id,
    },
    inserts: {
      admins: { user_id: userId },
      offices: {
        id,
        name: "RLS probe",
        city: "RLS probe",
        country: "RLS probe",
        country_code: "840",
        address: "RLS probe",
        email: `${slug}@example.invalid`,
        phone: null,
        sort_order: 0,
        is_published: false,
      },
      posts: {
        id,
        slug,
        title: "RLS probe",
        category: "RLS probe",
        excerpt: "Non-production test row.",
        body: "Non-production test row.",
        cover_path: null,
        published_at: new Date().toISOString(),
        is_published: false,
      },
      services: {
        id,
        slug,
        title: "RLS probe",
        summary: "Non-production test row.",
        description: "Non-production test row.",
        image_key: "serviceHolidays",
        sort_order: 0,
        is_published: false,
      },
      site_settings: {
        id: 2,
        whatsapp_number: "+10000000000",
        contact_email: `${slug}@example.invalid`,
        phone: "+10000000000",
        address: "RLS probe",
      },
      stats: {
        id,
        label: "RLS probe",
        value: 0,
        suffix: "",
        prefix: "",
        sort_order: 0,
        is_published: false,
      },
    },
  };
}

async function runChecks() {
  let client;
  try {
    client = createClient(supabaseUrl, publishableKey, {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
    });
  } catch {
    addResult("Public Supabase client", false, "Client initialization failed.");
    return;
  }
  const probe = makeProbeRows();
  const publishedTables = ["services", "offices", "stats", "posts"];

  for (const table of publishedTables) {
    await runRequest(
      `Public SELECT ${table}`,
      () => client.from(table).select("id").eq("is_published", true).limit(1),
      "published",
    );
  }

  await runRequest(
    "Public SELECT site_settings",
    () => client.from("site_settings").select("id").eq("id", 1).maybeSingle(),
    "published",
  );
  await runRequest(
    "Unpublished posts remain hidden",
    () => client.from("posts").select("id").eq("is_published", false).limit(1),
    "hidden",
  );
  await runRequest(
    "Public SELECT admins denied",
    () => client.from("admins").select("user_id").limit(1),
    "denied",
  );

  for (const table of ["admins", "services", "offices", "stats", "posts", "site_settings"]) {
    const targetColumn = table === "admins" ? "user_id" : "id";
    const targetId = probe.ids[table];

    await runRequest(
      `Public INSERT ${table} denied`,
      () => client.from(table).insert(probe.inserts[table]).select(),
      "denied",
      `remove the probe row at ${table}.${targetColumn}=${targetId} with an authorized admin session.`,
    );

    const update =
      table === "admins"
        ? { created_at: new Date().toISOString() }
        : table === "site_settings"
          ? { address: "RLS probe" }
          : { sort_order: 0 };

    await runRequest(
      `Public UPDATE ${table} denied`,
      () => client.from(table).update(update).eq(targetColumn, targetId).select(),
      "denied",
    );
    await runRequest(
      `Public DELETE ${table} denied`,
      () => client.from(table).delete().eq(targetColumn, targetId).select(),
      "denied",
    );
  }

  const storageProbePath = `rls-probe/${randomUUID()}.webp`;
  await runRequest(
    "Public storage upload denied",
    () =>
      client.storage
        .from("site-media")
        .upload(storageProbePath, Buffer.from("RIFF0000WEBP", "ascii"), {
          contentType: "image/webp",
          upsert: false,
        }),
    "denied",
    `remove site-media/${storageProbePath} with an authorized admin session.`,
  );
}

if (!supabaseUrl || !publishableKey) {
  console.error(
    "RLS tests require NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in the environment.",
  );
  process.exitCode = 1;
} else {
  await runChecks();

  console.log("RLS probe results (publishable-key client)");
  console.table(results);
  const failed = results.filter(({ result }) => result === "FAIL").length;
  console.log(`${results.length - failed}/${results.length} checks passed.`);
  if (failed > 0) process.exitCode = 1;
}
