"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { contact } from "@/lib/projects";

// "handoff": the email service couldn't send, so the visitor's own email app
// was opened with the message ready to go.
type Status = "idle" | "sending" | "sent" | "handoff" | "error";

// Codes the API returns when the problem is on our side, not the visitor's.
const HANDOFF_CODES = new Set(["not_configured", "send_failed"]);

const mailtoFor = (form: { name: string; email: string; subject: string; message: string }) => {
  const body = `${form.message}\n\n${form.name}\n${form.email}`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
};

const emptyForm = { name: "", email: "", subject: "", message: "", company: "" };

const directLinks = [
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Phone", value: contact.phone, href: contact.phoneHref },
  { label: "LinkedIn", value: "peter-adedokun", href: contact.linkedin },
  { label: "GitHub", value: "PeterAdedokun1", href: contact.github },
];

const fieldClass =
  "w-full rounded-[12px] border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/20";

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const { contextSafe } = useGSAP({ scope: formRef });

  // A burst of marigold dots from the button when the message goes through.
  const celebrate = contextSafe(() => {
    const form = formRef.current;
    const button = form?.querySelector<HTMLElement>("[data-send]");
    if (!form || !button || !window.matchMedia(MOTION_OK).matches) return;

    const formBox = form.getBoundingClientRect();
    const buttonBox = button.getBoundingClientRect();
    const originX = buttonBox.left - formBox.left + buttonBox.width / 2;
    const originY = buttonBox.top - formBox.top + buttonBox.height / 2;
    const colors = ["#F2B300", "#2E3FA3", "#161D4F", "#F5BE28"];

    for (let index = 0; index < 28; index += 1) {
      const dot = document.createElement("span");
      dot.setAttribute("aria-hidden", "true");
      dot.className = "pointer-events-none absolute rounded-full";
      const size = gsap.utils.random(6, 14);
      Object.assign(dot.style, {
        width: `${size}px`,
        height: `${size}px`,
        left: `${originX - size / 2}px`,
        top: `${originY - size / 2}px`,
        background: colors[index % colors.length],
      });
      form.appendChild(dot);

      const angle = gsap.utils.random(-Math.PI, 0);
      const reach = gsap.utils.random(80, 220);
      gsap
        .timeline({ onComplete: () => dot.remove() })
        .to(dot, { x: Math.cos(angle) * reach, duration: 1.1, ease: "power2.out" }, 0)
        .to(dot, { y: Math.sin(angle) * reach, duration: 0.5, ease: "power2.out" }, 0)
        .to(dot, { y: `+=${gsap.utils.random(120, 220)}`, duration: 0.7, ease: "power2.in" }, 0.5)
        .to(dot, { scale: 0, opacity: 0, duration: 0.3 }, 0.9);
    }
    gsap.fromTo(button, { scale: 0.9 }, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" });
  });

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const send = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    // If the service can't send, open the visitor's email app with the
    // message already written, so it still reaches me.
    const handOff = () => {
      window.location.href = mailtoFor(form);
      setStatus("handoff");
    };

    let response: Response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      handOff(); // offline or the server is unreachable
      return;
    }

    if (response.ok) {
      setStatus("sent");
      setForm(emptyForm);
      celebrate();
      return;
    }

    const data: { error?: string; code?: string } | null = await response.json().catch(() => null);
    if (response.status >= 500 || (data?.code && HANDOFF_CODES.has(data.code))) {
      handOff();
      return;
    }
    // A 4xx is something the visitor can fix, like an invalid email address.
    setErrorMessage(data?.error || "Check the form and try again.");
    setStatus("error");
  };

  return (
    <section id="contact" className="mx-auto max-w-page px-4 py-14 sm:px-6 sm:py-20 lg:py-28">
      <h2 className="display-title max-w-[16ch]">Tell me what you&apos;re building</h2>
      <div className="mt-8 grid gap-10 sm:mt-12 sm:gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-reveal className="max-w-prose text-lg leading-relaxed">
            I take on product builds, frontend contracts and full-time remote roles. Send a
            few lines about the product, your timeline and where you need help, and I&apos;ll
            reply within a day.
          </p>

          <dl data-reveal className="mt-10 divide-y divide-line border-y border-line">
            {directLinks.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-4 py-1.5">
                <dt className="text-muted">{item.label}</dt>
                <dd className="min-w-0 truncate">
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-block py-2.5 font-medium text-ink underline decoration-ink/20 underline-offset-4 hover:decoration-ink"
                  >
                    {item.value}
                  </a>
                </dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 py-4">
              <dt className="text-muted">Based in</dt>
              <dd className="font-medium text-ink">Lagos, Nigeria (WAT, UTC+1)</dd>
            </div>
          </dl>
        </div>

        <form
          ref={formRef}
          data-reveal
          onSubmit={send}
          className="relative rounded-[24px] border border-line bg-card p-6 sm:p-8 lg:col-span-6 lg:col-start-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" htmlFor="name">
              <input id="name" name="name" required autoComplete="name" value={form.name} onChange={update} className={fieldClass} />
            </Field>
            <Field label="Email" htmlFor="email">
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={update} className={fieldClass} />
            </Field>
          </div>
          <div className="mt-5">
            <Field label="What it's about" htmlFor="subject">
              <input id="subject" name="subject" required placeholder="A new product, a contract, a role" value={form.subject} onChange={update} className={fieldClass} />
            </Field>
          </div>
          <div className="mt-5">
            <Field label="Message" htmlFor="message">
              <textarea id="message" name="message" required rows={6} value={form.message} onChange={update} className={`${fieldClass} resize-y`} />
            </Field>
          </div>

          {/* Honeypot: hidden from people, filled in by bots. */}
          <div aria-hidden className="absolute -left-[9999px]">
            <label htmlFor="company">Company</label>
            <input id="company" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={update} />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              data-send
              data-magnetic
              disabled={status === "sending"}
              className="rounded-full bg-ink px-6 py-3.5 font-medium text-paper active:scale-[0.97] disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" className="text-[0.95rem]">
              {status === "sent" && <span className="text-ink">Message sent. I&apos;ll reply within a day.</span>}
              {status === "error" && <span className="text-[#B42318] dark:text-[#FF9B8F]">{errorMessage}</span>}
            </p>
            {status === "handoff" && (
              <p className="w-full text-[0.95rem] leading-relaxed">
                Your email app opened with the message ready, so just press send. Nothing opened?{" "}
                <a href={mailtoFor(form)} className="font-medium text-ink underline underline-offset-4">
                  Open it again
                </a>{" "}
                or write to {contact.email}.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
