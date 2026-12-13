// `uvcs-mcp doctor` tells whether a newer release exists (ProAnima Brand
// standard, rule upd-packages). Only this explicit command goes to the
// network; the MCP server itself never does. The answer of the registry is
// untrusted: only a plain SemVer string is used, and every failure turns into
// "skipped" so the check can never fail the doctor run.

const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;
const DEFAULT_TIMEOUT_MS = 3_000;

export function updateCheckDisabled(env = process.env) {
  return ["1", "true", "yes"].includes(String(env.UVCS_NO_UPDATE_CHECK ?? "").trim().toLowerCase());
}

export async function checkForUpdate({ packageName, currentVersion, fetchImpl = globalThis.fetch, timeoutMs = DEFAULT_TIMEOUT_MS }) {
  if (typeof fetchImpl !== "function") return { status: "skipped", reason: "fetch is not available" };
  const url = `https://registry.npmjs.org/${packageName.replace("/", "%2F")}/latest`;
  let body;
  try {
    const response = await fetchImpl(url, {
      headers: { accept: "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(timeoutMs)
    });
    if (!response.ok) return { status: "skipped", reason: `npm registry answered HTTP ${response.status}` };
    body = await response.json();
  } catch (error) {
    return { status: "skipped", reason: error?.name === "TimeoutError" ? "npm registry did not answer in time" : "npm registry is not reachable" };
  }

  const latest = typeof body?.version === "string" ? body.version.trim() : "";
  if (!SEMVER.test(latest)) return { status: "skipped", reason: "npm registry returned no valid version" };
  return compareVersions(latest, currentVersion) > 0
    ? { status: "available", latest }
    : { status: "latest", latest };
}

export function formatUpdateCheck(result, { packageName, currentVersion }) {
  switch (result.status) {
    case "available":
      return `Update:    ${result.latest} is available (installed ${currentVersion}). Pin it in the MCP client: npx -y ${packageName}@${result.latest}\n`;
    case "latest":
      return `Update:    ${currentVersion} is the latest release\n`;
    case "disabled":
      return "";
    default:
      return `Update:    check skipped (${result.reason})\n`;
  }
}

// A release outranks a pre-release of the same version (1.5.0 > 1.5.0-beta.1).
export function compareVersions(left, right) {
  const a = String(left).match(SEMVER);
  const b = String(right).match(SEMVER);
  if (!a || !b) return 0;
  for (let index = 1; index <= 3; index += 1) {
    const difference = Number(a[index]) - Number(b[index]);
    if (difference !== 0) return Math.sign(difference);
  }
  if (a[4] === b[4]) return 0;
  if (!a[4]) return 1;
  if (!b[4]) return -1;
  return a[4] > b[4] ? 1 : -1;
}
