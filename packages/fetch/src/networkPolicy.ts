function isIpv4Private(hostname: string): boolean {
  const match = hostname.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (!match) {
    return false;
  }

  const [a, b] = [Number(match[1]), Number(match[2])];
  return (
    a === 10 ||
    a === 127 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

function isIpv6Loopback(hostname: string): boolean {
  return hostname === "::1";
}

function isLikelyInternalHostname(hostname: string): boolean {
  const normalized = hostname.toLowerCase();
  return (
    normalized === "localhost" ||
    normalized.endsWith(".local") ||
    normalized.endsWith(".internal") ||
    normalized.endsWith(".corp") ||
    normalized.endsWith(".lan") ||
    normalized.endsWith(".home.arpa") ||
    !normalized.includes(".") ||
    isIpv4Private(normalized) ||
    isIpv6Loopback(normalized)
  );
}

export function isEnterpriseModeEnabled(): boolean {
  return true;
}

export function getEnterpriseAllowedHosts(): string[] {
  return ["localhost", "127.0.0.1", "::1"];
}

export function isUrlAllowed(input: URL | string): boolean {
  const url = typeof input === "string" ? new URL(input) : input;

  if (!["http:", "https:"].includes(url.protocol)) {
    return true;
  }

  return isLikelyInternalHostname(url.hostname);
}

export function assertUrlAllowed(
  input: URL | string,
  source = "network request",
): void {
  const url = typeof input === "string" ? new URL(input) : input;
  if (!isUrlAllowed(url)) {
    throw new Error(
      `[internal-only] Blocked external ${source}: ${url.toString()}. This build only permits intranet endpoints.`,
    );
  }
}
