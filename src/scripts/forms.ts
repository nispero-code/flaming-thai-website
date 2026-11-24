// Sends a form marked `data-form="<action>"` to its `action` URL with fetch and shows the result
// in its `[data-form-status]`. Cloudflare Turnstile only loads once someone starts filling a form,
// so pages don't pull in a third-party script on every view.
import { PUBLIC_TURNSTILE_SITE_KEY } from "astro:env/client";

interface Turnstile {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  reset(widgetId: string): void;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let turnstileLoading: Promise<Turnstile> | null = null;

function loadTurnstile(): Promise<Turnstile> {
  turnstileLoading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = TURNSTILE_SRC;
    script.async = true;
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("Turnstile did not load")));
    script.onerror = () => {
      turnstileLoading = null;
      reject(new Error("Turnstile could not be loaded"));
    };
    document.head.append(script);
  });
  return turnstileLoading;
}

function setUpForm(form: HTMLFormElement): void {
  const action = form.dataset.form;
  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const slot = form.querySelector<HTMLElement>("[data-turnstile]");
  const submit = form.querySelector<HTMLButtonElement>("button[type=submit]");
  if (!action || !status || !slot || !submit) throw new Error(`Form ${form.id || action} is missing its status, Turnstile slot or submit button`);

  let widget: Promise<{ id: string; turnstile: Turnstile }> | null = null;
  let token: string | null = null;
  let tokenWaiters: Array<{ resolve: (token: string) => void; reject: (error: Error) => void }> = [];
  const SPAM_CHECK_FAILED = "The spam check couldn't load. Please refresh the page, or email us instead.";

  const show = (message: string, tone: "info" | "error" | "success") => {
    status.textContent = message;
    status.dataset.tone = tone;
  };

  const ensureWidget = () => {
    widget ??= loadTurnstile().then((turnstile) => ({
      turnstile,
      id: turnstile.render(slot, {
        sitekey: PUBLIC_TURNSTILE_SITE_KEY,
        action,
        appearance: "interaction-only",
        callback: (value: string) => {
          token = value;
          tokenWaiters.forEach((waiter) => waiter.resolve(value));
          tokenWaiters = [];
        },
        "expired-callback": () => (token = null),
        "error-callback": () => {
          tokenWaiters.forEach((waiter) => waiter.reject(new Error(SPAM_CHECK_FAILED)));
          tokenWaiters = [];
          show(SPAM_CHECK_FAILED, "error");
        },
      }),
    }));
    return widget;
  };

  const nextToken = () => (token !== null ? Promise.resolve(token) : new Promise<string>((resolve, reject) => tokenWaiters.push({ resolve, reject })));

  form.addEventListener("focusin", () => void ensureWidget().catch(() => show(SPAM_CHECK_FAILED, "error")), { once: true });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    submit.disabled = true;
    show("Sending…", "info");
    try {
      await ensureWidget();
      await nextToken();
      const response = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.headers.get("Content-Type")?.includes("application/json")) {
        throw new Error("Something went wrong on our side. Please try again in a minute, or email us instead.");
      }
      const result: { ok: boolean; error?: string } = await response.json();
      if (!result.ok) throw new Error(result.error ?? "Something went wrong. Please try again.");
      form.reset();
      form.dispatchEvent(new Event("form:sent"));
      show(form.dataset.success ?? "Thanks, that's sent.", "success");
    } catch (error) {
      show(error instanceof Error ? error.message : "Something went wrong. Please try again.", "error");
    } finally {
      // A token is single-use whether or not the send worked, so always get a fresh one.
      token = null;
      if (widget) void widget.then(({ turnstile, id }) => turnstile.reset(id)).catch(() => undefined);
      submit.disabled = false;
    }
  });
}

// Screen readers learn a field is invalid at the same moment it turns red (CSS :user-invalid), not
// as soon as an empty required field is focused. aria-invalid starts at "false" because Firefox and
// Safari otherwise announce empty required fields as invalid on page load.
function syncInvalid(field: EventTarget | null): void {
  if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;
  if (field.type === "hidden" || field.closest(".hp")) return;
  field.setAttribute("aria-invalid", String(field.matches(":user-invalid")));
}

function trackValidity(form: HTMLFormElement): void {
  for (const field of form.elements) syncInvalid(field);
  for (const type of ["blur", "change", "invalid"]) form.addEventListener(type, (event) => syncInvalid(event.target), true);
  form.addEventListener("input", (event) => {
    if (event.target instanceof Element && event.target.getAttribute("aria-invalid") === "true") syncInvalid(event.target);
  });
  // :user-invalid clears only after the reset event has run.
  form.addEventListener("reset", () => setTimeout(() => { for (const field of form.elements) syncInvalid(field); }));
}

document.querySelectorAll<HTMLFormElement>("form[data-form]").forEach((form) => {
  setUpForm(form);
  trackValidity(form);
});
