import { useEffect, useState, useRef } from "react";
import {
  portfolioContent as data,
  serviceById,
  draftHref,
} from "../content/portfolio";
const { contact, services } = data;
const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const linkedIn = contact.socialLinks.find((x) => x.label === "LinkedIn");
const optionalFields = [
  "Company",
  "Current system",
  "Preferred timeline",
  "Budget range",
  "Contact preference",
];
function Copy({ text, label, accessibleLabel }) {
  const [status, setStatus] = useState("");
  const fallback = useRef(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      fallback.current.hidden = true;
      setStatus("Copied");
    } catch {
      fallback.current.hidden = false;
      fallback.current.focus();
      fallback.current.select();
      setStatus("Select and copy manually");
    }
  }
  return (
    <div className="copy" data-enhanced>
      <button type="button" aria-label={accessibleLabel} onClick={copy}>
        {label}
      </button>{" "}
      <span role="status">{status}</span>
      <textarea
        aria-label={label + " manually"}
        hidden
        readOnly
        value={text}
        ref={fallback}
      />
    </div>
  );
}
export default function Contact() {
  const [service, setService] = useState("");
  const [errors, setErrors] = useState({});
  const [draft, setDraft] = useState(null);
  const brief = draft?.brief;
  const review = useRef(null);
  const delivery = useDelivery();
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("service");
    setService(serviceById(id)?.id || "");
  }, []);
  useEffect(() => {
    if (brief && review.current) review.current.focus();
  }, [brief]);
  function submit(e) {
    e.preventDefault();
    const controls = Array.from(e.currentTarget.elements).filter(
      (el) => el.required || el.name,
    );
    const issues = {};
    for (const field of controls) {
      if (field.required && !field.value.trim())
        issues[field.name] = "Please complete this field.";
      else if (!field.validity.valid)
        issues[field.name] = "Enter a valid email address.";
    }
    setErrors(issues);
    if (Object.keys(issues).length) {
      controls.find((el) => issues[el.name]).focus();
      return;
    }
    const message = controls
      .filter((el) => el.value.trim())
      .map(
        (el) =>
          el.name +
          ": " +
          (el.name === "Service"
            ? serviceById(el.value).title
            : el.value.trim()),
      )
      .join("\n");
    const project = {
      brief: message,
      reply: controls.find((el) => el.name === "Reply email").value.trim(),
    };
    setDraft(project);
    if (siteKey) delivery.send(project);
  }
  function error(name) {
    return (
      <span role="alert" id={name.replaceAll(" ", "-")}>
        {errors[name]}
      </span>
    );
  }
  return (
    <div className="enquiry">
      <div className="enquiry-intro">
        <h1>Discuss a Project</h1>
        <p data-enhanced>
          {siteKey
            ? "Send your requirements here and I’ll reply by email."
            : "Tell me what you need. You can review the brief before sending it."}
        </p>
        <div className="addresses">
          {[contact.email, contact.alternateEmail].map((email) => (
            <div className="direct" key={email}>
              <a href={"mailto:" + email}>{email}</a>
              <Copy
                text={email}
                label="Copy email"
                accessibleLabel={"Copy email " + email}
              />
            </div>
          ))}
        </div>
        <a href={linkedIn.href}>Connect on LinkedIn ↗</a>
      </div>
      <div>
        <form
          data-enhanced
          method="dialog"
          noValidate
          onSubmit={submit}
          onChange={(e) => {
            setDraft(null);
            delivery.edit();
            setErrors({ ...errors, [e.target.name]: "" });
          }}
        >
          <fieldset
            disabled={delivery.state === "sending" || delivery.state === "sent"}
            className="min-w-0"
          >
            <h2>Project brief</h2>
            <p>
              Fields marked * are required. Omit passwords, API keys and
              confidential customer data.
            </p>
            <label>
              Service *
              <select
                required
                name="Service"
                aria-invalid={!!errors.Service}
                aria-describedby="Service"
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                <option value="">Choose a service</option>
                {services.items.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.title}
                  </option>
                ))}
              </select>
            </label>
            {error("Service")}
            <label>
              {serviceById(service)?.prompt ||
                "What would you like me to build or explore?"}{" "}
              *
              <textarea
                required
                name="Description"
                aria-invalid={!!errors.Description}
                aria-describedby="Description"
                rows="4"
              />
            </label>
            {error("Description")}
            <div className="reply">
              {["Name", "Reply email"].map((name) => (
                <div key={name}>
                  <label>
                    {name} *
                    <input
                      required
                      name={name}
                      autoComplete={name === "Name" ? "name" : "email"}
                      type={name === "Reply email" ? "email" : "text"}
                      aria-invalid={!!errors[name]}
                      aria-describedby={name.replaceAll(" ", "-")}
                    />
                  </label>
                  {error(name)}
                </div>
              ))}
            </div>
            <details className="optional">
              <summary>More project details (optional)</summary>
              {optionalFields.map((name) => (
                <label key={name}>
                  {name}
                  <input name={name} />
                </label>
              ))}
            </details>
          </fieldset>
          {siteKey && (
            <div
              ref={delivery.container}
              className="mt-4"
              hidden={delivery.state === "sent"}
            />
          )}
          {delivery.state !== "sent" && (
            <button
              className="cta"
              type="submit"
              disabled={!!siteKey && !delivery.ready}
            >
              {siteKey
                ? delivery.state === "sending"
                  ? "Sending…"
                  : "Send project brief"
                : "Review project brief"}
            </button>
          )}
          <p role="status">{delivery.message}</p>
        </form>
        {brief && (!siteKey || delivery.state === "failed") && (
          <section tabIndex={-1} ref={review}>
            <h2>Review your brief</h2>
            <pre>{brief}</pre>
            <p>
              Open a draft and send it from your email app, or copy the brief
              into a message to either address above.
            </p>
            <a className="cta" href={draftHref(brief)}>
              Open email draft
            </a>
            <Copy text={brief} label="Copy project brief" />
          </section>
        )}
      </div>
    </div>
  );
}

let turnstileLoader;
function loadTurnstile() {
  if (!turnstileLoader) {
    turnstileLoader = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        turnstileLoader = null;
        reject(new Error("Turnstile unavailable"));
      };
      document.head.append(script);
    });
  }
  return turnstileLoader;
}

function useDelivery() {
  const container = useRef(null);
  const widget = useRef(null);
  const [token, setToken] = useState("");
  const [state, setState] = useState("ready");
  useEffect(() => {
    if (!siteKey) return;
    let active = true;
    loadTurnstile()
      .then((api) => {
        if (!active) return;
        widget.current = api.render(container.current, {
          sitekey: siteKey,
          action: "project",
          size: "compact",
          callback: (value) => {
            setToken(value);
            setState((previous) =>
              previous === "blocked" ? "ready" : previous,
            );
          },
          "expired-callback": () => setToken(""),
          "error-callback": () => {
            setToken("");
            setState("blocked");
          },
        });
      })
      .catch(() => {
        if (active) setState("blocked");
      });
    return () => {
      active = false;
      if (widget.current !== null) {
        window.turnstile.remove(widget.current);
        widget.current = null;
      }
    };
  }, []);

  async function send(draft) {
    if (!token || state === "sending") return;
    setState("sending");
    try {
      const response = await fetch("https://contact.kavindasupun.dev/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, ...draft }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || !(await response.json()).accepted) throw new Error();
      setState("sent");
    } catch {
      setState("failed");
      setToken("");
      if (widget.current !== null) window.turnstile.reset(widget.current);
    }
  }

  const messages = {
    ready: token ? "" : "Waiting for spam verification…",
    blocked:
      "Verification is unavailable. Please email me using either address above.",
    sending: "Sending your project brief…",
    sent: "Your brief was accepted for email delivery. I’ll reply to the email you provided.",
    failed:
      "Delivery could not be confirmed. Retry or use the email options below.",
  };
  return {
    container,
    send,
    state,
    ready: Boolean(token) && state !== "sending" && state !== "sent",
    message: siteKey ? messages[state] : "",
    edit() {
      if (state === "failed") setState("ready");
    },
  };
}
