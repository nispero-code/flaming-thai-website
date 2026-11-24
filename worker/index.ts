import {
  BUSINESS_TYPES,
  FIELD_LIMITS,
  MONTHLY_VOLUMES,
  SAUCE_NAMES,
  type BusinessType,
  type MonthlyVolume,
  type SauceName,
} from "../src/data/wholesale";

interface Env {
  ASSETS: Fetcher;
  FORM_LIMITER: RateLimit;
  WHOLESALE_TO: string;
  NEWSLETTER_TO: string;
  MAIL_FROM: string;
  RESEND_API_KEY: string;
  TURNSTILE_SECRET_KEY: string;
}

interface WholesaleEnquiry {
  name: string;
  business: string;
  email: string;
  phone: string;
  businessType: BusinessType;
  city: string;
  sauces: SauceName[];
  volume: MonthlyVolume | null;
  message: string;
}

type FormKind = "wholesale" | "newsletter";

const MAX_BODY_BYTES = 16 * 1024;
// Deliberately narrow: no display names, quotes or brackets, since the address becomes Reply-To.
const EMAIL_PATTERN = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;

class FormError extends Error {
  constructor(
    readonly status: number,
    readonly publicMessage: string,
  ) {
    super(publicMessage);
  }
}

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    const kind = formKindFor(pathname);
    if (kind === null) return json(404, { ok: false, error: "Not found." });
    if (request.method !== "POST") {
      return json(405, { ok: false, error: "Method not allowed." }, { Allow: "POST" });
    }
    try {
      assertConfigured(env);
      await handleForm(kind, request, env);
      return json(200, { ok: true });
    } catch (error) {
      if (error instanceof FormError) return json(error.status, { ok: false, error: error.publicMessage });
      console.error(JSON.stringify({ event: "form_failed", kind, error: String(error) }));
      return json(500, {
        ok: false,
        error: "Something went wrong on our side. Please email us instead.",
      });
    }
  },
} satisfies ExportedHandler<Env>;

function formKindFor(pathname: string): FormKind | null {
  switch (pathname.replace(/\/$/, "")) {
    case "/api/wholesale":
      return "wholesale";
    case "/api/newsletter":
      return "newsletter";
    default:
      return null;
  }
}

function assertConfigured(env: Env): void {
  const missing = (["WHOLESALE_TO", "NEWSLETTER_TO", "MAIL_FROM", "RESEND_API_KEY", "TURNSTILE_SECRET_KEY"] as const)
    .filter((key) => !env[key]);
  if (missing.length > 0) throw new Error(`Worker is missing configuration: ${missing.join(", ")}`);
}

async function handleForm(kind: FormKind, request: Request, env: Env): Promise<void> {
  assertSameOrigin(request);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip === null) throw new Error("Request reached the Worker without CF-Connecting-IP");
  const { success } = await env.FORM_LIMITER.limit({ key: `${kind}:${rateLimitKey(ip)}` });
  if (!success) throw new FormError(429, "Too many attempts. Please wait a minute and try again.");

  const form = await readForm(request);
  // Bots fill every field; people never see this one. Pretend it worked so they learn nothing.
  if (optional(form, "fax_number_2") !== "") return;

  await verifyTurnstile(form, kind, ip, new URL(request.url).hostname, env);

  if (kind === "wholesale") {
    const enquiry = parseWholesale(form);
    await sendMail(env, {
      to: env.WHOLESALE_TO,
      replyTo: enquiry.email,
      subject: oneLine(`Wholesale enquiry: ${enquiry.business} (${enquiry.city})`),
      text: wholesaleText(enquiry),
    });
  } else {
    const email = parseEmail(required(form, "email", "Email", FIELD_LIMITS.email));
    await sendMail(env, {
      to: env.NEWSLETTER_TO,
      replyTo: email,
      subject: "Newsletter sign-up",
      text: `${email} signed up for the Flaming Thai newsletter on the website.\n`,
    });
  }
  console.log(JSON.stringify({ event: "form_sent", kind }));
}

function assertSameOrigin(request: Request): void {
  const origin = request.headers.get("Origin");
  if (origin === null || origin !== new URL(request.url).origin) {
    throw new FormError(403, "This form can only be sent from the Flaming Thai website.");
  }
}

async function readForm(request: Request): Promise<FormData> {
  const length = Number(request.headers.get("Content-Length"));
  if (!Number.isFinite(length) || length <= 0) throw new FormError(411, "The form arrived empty.");
  if (length > MAX_BODY_BYTES) throw new FormError(413, "That message is too long.");
  const type = request.headers.get("Content-Type") ?? "";
  if (!type.startsWith("multipart/form-data") && !type.startsWith("application/x-www-form-urlencoded")) {
    throw new FormError(415, "The form arrived in a format we can't read.");
  }
  return request.formData();
}

interface TurnstileResult {
  success: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
  metadata?: { result_with_testing_key?: boolean };
}

function isLocal(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1";
}

async function verifyTurnstile(form: FormData, kind: FormKind, ip: string, requestHost: string, env: Env): Promise<void> {
  const token = optional(form, "cf-turnstile-response");
  if (token === "") throw new FormError(400, "Please complete the spam check and try again.");
  const body = new FormData();
  body.append("secret", env.TURNSTILE_SECRET_KEY);
  body.append("response", token);
  body.append("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  if (!response.ok) throw new Error(`Turnstile siteverify returned ${response.status}`);
  const result: TurnstileResult = await response.json();
  if (result.metadata?.result_with_testing_key) {
    // Cloudflare's test keys always pass and echo no action. They're for local development only;
    // anywhere else they mean the real secret was never set.
    if (!isLocal(requestHost)) throw new Error("Turnstile test secret is configured outside local development");
    return;
  }
  // The action ties a token to one form, so a token solved for the newsletter can't send an enquiry;
  // the hostname ties it to this site, so a token solved on another host the widget allows can't either.
  if (!result.success || result.action !== kind || result.hostname !== requestHost) {
    console.warn(JSON.stringify({ event: "turnstile_rejected", kind, codes: result["error-codes"], action: result.action, hostname: result.hostname }));
    throw new FormError(400, "The spam check didn't pass. Please refresh the page and try again.");
  }
}

function parseWholesale(form: FormData): WholesaleEnquiry {
  const businessType = required(form, "businessType", "Type of business", 60);
  if (!isOneOf(BUSINESS_TYPES, businessType)) throw new FormError(400, "Please choose a type of business.");
  const volume = optional(form, "volume");
  if (volume !== "" && !isOneOf(MONTHLY_VOLUMES, volume)) throw new FormError(400, "Please choose a monthly volume.");
  const sauces = [...new Set(form.getAll("sauces").map(String))];
  if (!sauces.every((sauce) => isOneOf(SAUCE_NAMES, sauce))) throw new FormError(400, "Please choose sauces from the list.");

  return {
    name: required(form, "name", "Your name", FIELD_LIMITS.name),
    business: required(form, "business", "Business name", FIELD_LIMITS.business),
    email: parseEmail(required(form, "email", "Email", FIELD_LIMITS.email)),
    phone: parsePhone(required(form, "phone", "Phone", FIELD_LIMITS.phone)),
    businessType,
    city: required(form, "city", "City / province", FIELD_LIMITS.city),
    sauces: sauces as SauceName[],
    volume: volume === "" ? null : volume,
    message: limited(optional(form, "message"), "Tell us about your business", FIELD_LIMITS.message),
  };
}

function wholesaleText(enquiry: WholesaleEnquiry): string {
  return [
    "A wholesale enquiry came in through the Flaming Thai website.",
    "Reply to this email to answer them directly.",
    "",
    `Name:              ${enquiry.name}`,
    `Business:          ${enquiry.business}`,
    `Type of business:  ${enquiry.businessType}`,
    `City / province:   ${enquiry.city}`,
    `Email:             ${enquiry.email}`,
    `Phone:             ${enquiry.phone}`,
    `Sauces:            ${enquiry.sauces.length > 0 ? enquiry.sauces.join(", ") : "Not given"}`,
    `Monthly volume:    ${enquiry.volume ?? "Not given"}`,
    "",
    "About their business:",
    enquiry.message === "" ? "Not given" : enquiry.message,
    "",
  ].join("\n");
}

async function sendMail(env: Env, mail: { to: string; replyTo: string; subject: string; text: string }): Promise<void> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.MAIL_FROM,
      to: splitAddresses(mail.to),
      reply_to: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
    }),
  });
  if (!response.ok) {
    // Resend's error body can echo the submitter's address; log only its error name.
    const body = await response.json<{ name?: string }>().catch(() => null);
    throw new Error(`Resend returned ${response.status} (${body?.name ?? "no error name"})`);
  }
}

// One person on IPv6 usually controls a whole /64, so limit by that rather than the full address.
function rateLimitKey(ip: string): string {
  if (!ip.includes(":")) return ip;
  return ip.split(":").slice(0, 4).join(":") + "::/64";
}

function splitAddresses(list: string): string[] {
  return list.split(",").map((address) => address.trim()).filter((address) => address !== "");
}

function required(form: FormData, field: string, label: string, max: number): string {
  const value = optional(form, field);
  if (value === "") throw new FormError(400, `Please fill in “${label}”.`);
  return limited(value, label, max);
}

function optional(form: FormData, field: string): string {
  const value = form.get(field);
  if (value === null) return "";
  if (typeof value !== "string") throw new FormError(400, "Files can't be sent with this form.");
  return value.trim();
}

function limited(value: string, label: string, max: number): string {
  if (value.length > max) throw new FormError(400, `“${label}” is too long (at most ${max} characters).`);
  return value;
}

function parseEmail(value: string): string {
  if (!EMAIL_PATTERN.test(value)) throw new FormError(400, "Please enter a valid email address.");
  return value;
}

function parsePhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 15 || !/^[\d\s()+\-.]+$/.test(value)) {
    throw new FormError(400, "Please enter a valid phone number.");
  }
  return value;
}

function oneLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").slice(0, 200);
}

function isOneOf<T extends string>(options: readonly T[], value: string): value is T {
  return (options as readonly string[]).includes(value);
}

function json(status: number, body: { ok: boolean; error?: string }, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}
