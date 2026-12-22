import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "node:crypto";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const nonAdminEmail = process.env.TEST_NONADMIN_EMAIL;
const nonAdminPassword = process.env.TEST_NONADMIN_PASSWORD;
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

function isPermissionOrRlsDenied(error) {
  return typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "42501";
}

async function runDeniedUpdate(label, request, targetDescription, zeroRowsMeansRls = true) {
  try {
    const { data, error } = await request();

    if (error) {
      const code = errorCode(error);
      if (isPermissionOrRlsDenied(error)) {
        addResult(label, true, `Blocked by permission/RLS (${code}).`);
      } else {
        addResult(
          label,
          false,
          `TEST PROBLEM, not a security result: update for ${targetDescription} failed with ${code}.`,
        );
      }
      return;
    }

    if (Array.isArray(data) && data.length === 0) {
      addResult(
        label,
        zeroRowsMeansRls,
        zeroRowsMeansRls
          ? `RLS hid ${targetDescription}; zero rows affected.`
          : `TEST PROBLEM, not a security result: zero rows affected for ${targetDescription}, but the target was not verified to exist.`,
      );
      return;
    }

    const affected = Array.isArray(data) ? data.length : 1;
    addResult(
      label,
      false,
      `SECURITY RESULT: public UPDATE unexpectedly succeeded for ${targetDescription}; ${affected} row(s) affected.`,
    );
  } catch (error) {
    addResult(
      label,
      false,
      `TEST PROBLEM, not a security result: update for ${targetDescription} threw (${errorCode(error)}).`,
    );
  }
}

async function runDeniedDelete(label, request, targetDescription) {
  try {
    const { data, error } = await request();
    if (error) {
      if (isPermissionOrRlsDenied(error)) {
        addResult(label, true, `Blocked by permission/RLS (${errorCode(error)}).`);
      } else {
        addResult(
          label,
          false,
          `TEST PROBLEM, not a security result: delete for ${targetDescription} failed with ${errorCode(error)}.`,
        );
      }
      return;
    }

    if (Array.isArray(data) && data.length === 0) {
      addResult(label, true, `RLS hid ${targetDescription}; zero rows affected.`);
      return;
    }

    const affected = Array.isArray(data) ? data.length : 1;
    addResult(label, false, `SECURITY RESULT: delete unexpectedly affected ${affected} row(s) for ${targetDescription}.`);
  } catch {
    addResult(label, false, `TEST PROBLEM, not a security result: delete for ${targetDescription} threw.`);
  }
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
        addResult(label, false, `TEST PROBLEM, not a security result: request failed with ${errorCode(error)}.`);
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

  await runRequest(
    "Public SELECT leads denied",
    () => client.from("leads").select("id").limit(1),
    "denied",
  );
  await runRequest(
    "Public INSERT leads denied",
    () =>
      client.from("leads").insert({
        first_name: "RLS",
        last_name: "Probe",
        email: `${randomUUID()}@example.invalid`,
        phone: "+10000000000",
        services: ["other"],
        source_page: "/plan-your-trip",
        consent: true,
        consented_at: new Date().toISOString(),
      }).select(),
    "denied",
  );
  await runDeniedUpdate(
    "Public UPDATE leads denied",
    () => client.from("leads").update({ status: "spam" }).eq("id", randomUUID()).select(),
    "a nonexistent leads row",
    false,
  );
  await runRequest(
    "Public DELETE leads denied",
    () => client.from("leads").delete().eq("id", randomUUID()).select(),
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

    await runRequest(
      `Public DELETE ${table} denied`,
      () => client.from(table).delete().eq(targetColumn, targetId).select(),
      "denied",
    );
  }

  await runDeniedUpdate(
    "Public UPDATE admins denied",
    () =>
      client
        .from("admins")
        .update({ created_at: new Date().toISOString() })
        .eq("user_id", randomUUID())
        .select("user_id"),
    "a nonexistent admins row",
    false,
  );

  const realUpdateTargets = [
    {
      table: "services",
      select: "id,title",
      filter: (query) => query.eq("is_published", true).limit(1),
      update: (row) => ({ title: row.title }),
      description: "published services row",
    },
    {
      table: "offices",
      select: "id,name",
      filter: (query) => query.eq("is_published", true).limit(1),
      update: (row) => ({ name: row.name }),
      description: "published offices row",
    },
    {
      table: "stats",
      select: "id,label",
      filter: (query) => query.eq("is_published", true).limit(1),
      update: (row) => ({ label: row.label }),
      description: "published stats row",
    },
    {
      table: "posts",
      select: "id,title",
      filter: (query) => query.eq("is_published", true).limit(1),
      update: (row) => ({ title: row.title }),
      description: "published posts row",
    },
  ];

  for (const target of realUpdateTargets) {
    try {
      let query = client.from(target.table).select(target.select);
      query = target.filter(query);
      const { data, error } = await query.maybeSingle();

      if (error) {
        addResult(
          `Public UPDATE ${target.table} denied`,
          false,
          `TEST PROBLEM, not a security result: could not find a real ${target.description} (${errorCode(error)}).`,
        );
        continue;
      }
      if (!data) {
        addResult(
          `Public UPDATE ${target.table} denied`,
          false,
          `TEST PROBLEM, not a security result: no real ${target.description} exists to probe.`,
        );
        continue;
      }

      await runDeniedUpdate(
        `Public UPDATE ${target.table} denied`,
        () =>
          client
            .from(target.table)
            .update(target.update(data))
            .eq("id", data.id)
            .select("id"),
        target.description,
      );
    } catch (error) {
      addResult(
        `Public UPDATE ${target.table} denied`,
        false,
        `TEST PROBLEM, not a security result: locating ${target.description} threw (${errorCode(error)}).`,
      );
    }
  }

  try {
    const { data, error } = await client
      .from("site_settings")
      .select("id,address")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      addResult(
        "Public UPDATE site_settings denied",
        false,
        `TEST PROBLEM, not a security result: could not find site_settings id=1 (${errorCode(error)}).`,
      );
    } else if (!data) {
      addResult(
        "Public UPDATE site_settings denied",
        false,
        "TEST PROBLEM, not a security result: site_settings id=1 does not exist.",
      );
    } else {
      await runDeniedUpdate(
        "Public UPDATE site_settings denied",
        () =>
          client
            .from("site_settings")
            .update({ address: data.address })
            .eq("id", data.id)
            .select("id"),
        "site_settings id=1",
      );
    }
  } catch (error) {
    addResult(
      "Public UPDATE site_settings denied",
      false,
      `TEST PROBLEM, not a security result: locating site_settings id=1 threw (${errorCode(error)}).`,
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

  await runNonAdminChecks(client, probe);
}

async function runNonAdminChecks(anonymousClient, probe) {
  if (!nonAdminEmail || !nonAdminPassword) {
    console.log("Optional non-admin RLS checks skipped: TEST_NONADMIN_EMAIL and TEST_NONADMIN_PASSWORD are not both set.");
    return;
  }

  const { data, error } = await anonymousClient.auth.signInWithPassword({
    email: nonAdminEmail,
    password: nonAdminPassword,
  });
  if (error || !data.user) {
    addResult("Non-admin test sign-in", false, "Sign-in failed; verify the optional test account configuration.");
    return;
  }
  const { data: isAdmin, error: adminError } = await anonymousClient.rpc("is_admin");
  if (adminError || isAdmin !== false) {
    addResult("Non-admin test account", false, "Configured account is not verified as a non-admin.");
    await anonymousClient.auth.signOut();
    return;
  }
  const userId = data.user.id;
  const client = anonymousClient;
  console.log("Optional non-admin RLS checks running (credentials are not displayed).");

  for (const table of ["leads", "admins", "audit_log"]) {
    await runRequest(
      `Non-admin SELECT ${table} denied`,
      () => client.from(table).select("*").limit(1),
      "denied",
    );
  }

  const adminInsert = {
    ...probe.inserts.admins,
    user_id: userId,
  };
  const leadInsert = {
    first_name: "RLS",
    last_name: "Probe",
    email: `nonadmin-${randomUUID()}@example.invalid`,
    phone: "+10000000000",
    services: ["other"],
    source_page: "/rls-probe",
    consent: true,
    consented_at: new Date().toISOString(),
  };
  const auditInsert = {
    actor_id: userId,
    action: "update",
    table_name: "rls_probe",
    row_id: randomUUID(),
    summary: "field",
  };
  const nonAdminInserts = {
    admins: adminInsert,
    services: probe.inserts.services,
    offices: probe.inserts.offices,
    stats: probe.inserts.stats,
    posts: probe.inserts.posts,
    site_settings: probe.inserts.site_settings,
    leads: leadInsert,
    audit_log: auditInsert,
  };

  for (const table of Object.keys(nonAdminInserts)) {
    const row = nonAdminInserts[table];
    await runRequest(
      `Non-admin INSERT ${table} denied`,
      () => client.from(table).insert(row).select(),
      "denied",
      `remove any unexpectedly inserted ${table} test row using an authorized admin session.`,
    );
  }

  const contentUpdateTargets = [
    {
      table: "services",
      query: () => client.from("services").select("id,title").eq("is_published", true).limit(1).maybeSingle(),
      update: (row) => client.from("services").update({ title: row.title }).eq("id", row.id).select("id"),
    },
    {
      table: "offices",
      query: () => client.from("offices").select("id,name").eq("is_published", true).limit(1).maybeSingle(),
      update: (row) => client.from("offices").update({ name: row.name }).eq("id", row.id).select("id"),
    },
    {
      table: "stats",
      query: () => client.from("stats").select("id,label").eq("is_published", true).limit(1).maybeSingle(),
      update: (row) => client.from("stats").update({ label: row.label }).eq("id", row.id).select("id"),
    },
    {
      table: "posts",
      query: () => client.from("posts").select("id,title").eq("is_published", true).limit(1).maybeSingle(),
      update: (row) => client.from("posts").update({ title: row.title }).eq("id", row.id).select("id"),
    },
    {
      table: "site_settings",
      query: () => client.from("site_settings").select("id,address").eq("id", 1).maybeSingle(),
      update: (row) => client.from("site_settings").update({ address: row.address }).eq("id", row.id).select("id"),
    },
  ];

  for (const target of contentUpdateTargets) {
    const { data: row, error: lookupError } = await target.query();
    if (lookupError || !row) {
      addResult(
        `Non-admin UPDATE ${target.table} denied`,
        false,
        "TEST PROBLEM, not a security result: could not find a real row with a valid update column.",
      );
      continue;
    }
    await runDeniedUpdate(
      `Non-admin UPDATE ${target.table} denied`,
      () => target.update(row),
      `published ${target.table} row`,
    );
  }

  const safeUpdateProbes = [
    ["admins", () => client.from("admins").update({ created_at: new Date().toISOString() }).eq("user_id", randomUUID()).select()],
    ["leads", () => client.from("leads").update({ status: "spam" }).eq("id", randomUUID()).select()],
    ["audit_log", () => client.from("audit_log").update({ summary: "field" }).eq("id", randomUUID()).select()],
  ];
  for (const [table, request] of safeUpdateProbes) {
    await runDeniedUpdate(`Non-admin UPDATE ${table} denied`, request, "a nonexistent row", false);
  }

  const safeDeleteProbes = [
    ["admins", () => client.from("admins").delete().eq("user_id", randomUUID()).select()],
    ["services", () => client.from("services").delete().eq("id", randomUUID()).select()],
    ["offices", () => client.from("offices").delete().eq("id", randomUUID()).select()],
    ["stats", () => client.from("stats").delete().eq("id", randomUUID()).select()],
    ["posts", () => client.from("posts").delete().eq("id", randomUUID()).select()],
    ["site_settings", () => client.from("site_settings").delete().eq("id", 2).select()],
    ["leads", () => client.from("leads").delete().eq("id", randomUUID()).select()],
    ["audit_log", () => client.from("audit_log").delete().eq("id", randomUUID()).select()],
  ];
  for (const [table, request] of safeDeleteProbes) {
    await runDeniedDelete(
      `Non-admin DELETE ${table} denied`,
      request,
      "a nonexistent row",
    );
  }

  const storagePath = `rls-probe/nonadmin-${randomUUID()}.webp`;
  await runRequest(
    "Non-admin storage upload denied",
    () =>
      client.storage
        .from("site-media")
        .upload(storagePath, Buffer.from("RIFF0000WEBP", "ascii"), {
          contentType: "image/webp",
          upsert: false,
        }),
    "denied",
    `remove site-media/${storagePath} if the policy unexpectedly allowed upload.`,
  );

  await client.auth.signOut();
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
