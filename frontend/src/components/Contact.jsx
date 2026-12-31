import { useEffect, useState, useRef } from "react";
import {
  portfolioContent as data,
  serviceById,
  draftHref,
} from "../content/portfolio";
const { contact, services } = data;
const linkedIn = contact.socialLinks.find((x) => x.label === "LinkedIn");
const optionalFields = [
  "Company",
  "Current system",
  "Preferred timeline",
  "Budget range",
  "Contact preference",
];
function Copy({ text, label }) {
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
      <button type="button" onClick={copy}>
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
  const [brief, setBrief] = useState("");
  const review = useRef(null);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("service");
    setService(serviceById(id)?.id || "");
  }, []);
  useEffect(() => {
    if (brief) review.current.focus();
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
    setBrief(
      controls
        .filter((el) => el.value.trim())
        .map(
          (el) =>
            el.name +
            ": " +
            (el.name === "Service"
              ? serviceById(el.value).title
              : el.value.trim()),
        )
        .join("\n"),
    );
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
          Tell me what you need. You can review the brief before opening it in
          your email app.
        </p>
        <div className="direct">
          <a href={"mailto:" + contact.email}>{contact.email}</a>
          <Copy text={contact.email} label="Copy email" />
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
            setBrief("");
            setErrors({ ...errors, [e.target.name]: "" });
          }}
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
          <button className="cta" type="submit">
            Review project brief
          </button>
        </form>
        {brief && (
          <section tabIndex={-1} ref={review}>
            <h2>Review your brief</h2>
            <pre>{brief}</pre>
            <p>
              Send the draft from your email app. For long briefs or if your
              email app doesn’t open, copy the text into an email to{" "}
              {contact.email}.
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
