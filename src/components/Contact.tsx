import { useState, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { Mail, Send, Download, CheckCircle2, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import SectionHeader from "./SectionHeader";
import { profile } from "../data/profile";

// ─── EmailJS config ───────────────────────────────────────────────────────────
// 1. Sign up free at https://emailjs.com
// 2. Add a Gmail service → copy Service ID below
// 3. Create an email template with variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
//    → copy Template ID below
// 4. Go to Account → copy your Public Key below
const EMAILJS_SERVICE_ID  = "service_9zcmf0b";
const EMAILJS_TEMPLATE_ID = "template_dldciqq";
const EMAILJS_PUBLIC_KEY  = "_fkMWiChH_Kv8w-e5";
// ─────────────────────────────────────────────────────────────────────────────

type Status = "idle" | "sending" | "success" | "error";

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ from_name: "", from_email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.from_name.trim() || form.from_name.trim().length < 2)
      e.from_name = "Please enter your name.";
    if (!form.from_email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.from_email))
      e.from_email = "Please enter a valid email.";
    if (!form.subject.trim() || form.subject.trim().length < 3)
      e.subject = "Please enter a subject.";
    if (!form.message.trim() || form.message.trim().length < 20)
      e.message = "Please enter a message (at least 20 characters).";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypotRef.current?.value) return; // bot trap

    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.from_name.trim(),
          from_email: form.from_email.trim(),
          subject:    form.subject.trim(),
          message:    form.message.trim(),
          to_email:   profile.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("success");
      setForm({ from_name: "", from_email: "", subject: "", message: "" });
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    backgroundColor: "var(--bg-secondary)",
    color: "var(--text-primary)",
    border: `1px solid ${errors[field] ? "#ef4444" : "var(--border)"}`,
    borderRadius: "0.5rem",
    padding: "0.65rem 0.9rem",
    fontSize: "0.9rem",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s ease",
  });

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    (e.target.style.borderColor = "var(--accent)");
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>, field: string) =>
    (e.target.style.borderColor = errors[field] ? "#ef4444" : "var(--border)");

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: "var(--bg-secondary)" }}>
      <div className="section-container" ref={ref}>
        <SectionHeader
          label="Contact"
          title="Get in Touch"
          description="Whether you are a professor, researcher or engineer — I would be happy to discuss opportunities."
          centered
        />

        <div className="grid lg:grid-cols-5 gap-8 max-w-4xl mx-auto">

          {/* Left: contact info */}
          <div
            className="lg:col-span-2 space-y-4"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateX(-20px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <div className="rounded-xl border p-5" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border)" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "var(--text-primary)" }}>
                Let's talk
              </h3>
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                Feel free to reach out about technical projects, collaborations or any engineering topic you'd like to discuss.
              </p>

              <div className="space-y-2.5">
                {/* Email */}
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg border transition-all no-underline group"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent)" }}>
                    <Mail size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Email</p>
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{profile.email}</p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={profile.linkedin}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border transition-all no-underline"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent)" }}>
                    <LinkedinIcon size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>LinkedIn</p>
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Connect on LinkedIn</p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={profile.github}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border transition-all no-underline"
                  style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-secondary)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "var(--accent-bg)", color: "var(--accent)" }}>
                    <GithubIcon size={15} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>GitHub</p>
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>github.com/midnight004</p>
                  </div>
                </a>
              </div>

              <div className="pt-4 mt-4 border-t" style={{ borderColor: "var(--border)" }}>
                <a href={profile.cvFile} download className="btn-outline w-full justify-center">
                  <Download size={15} />
                  Download CV
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div
            className="lg:col-span-3"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "none" : "translateX(20px)",
              transition: "opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s",
            }}
          >
            <div className="card p-6">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 size={44} style={{ color: "#059669" }} className="mb-3" />
                  <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                    Message sent!
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    Thanks for reaching out. I'll get back to you as soon as possible.
                  </p>
                  <button className="mt-6 btn-outline text-sm" onClick={() => setStatus("idle")}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate>
                  {/* Honeypot — hidden from humans, catches bots */}
                  <input
                    ref={honeypotRef}
                    type="text"
                    name="website"
                    tabIndex={-1}
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }}
                    autoComplete="off"
                  />

                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="from_name" className="block text-xs font-semibold mb-1.5"
                        style={{ color: "var(--text-secondary)" }}>
                        Name <span style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <input
                        id="from_name"
                        name="from_name"
                        type="text"
                        value={form.from_name}
                        onChange={(e) => setForm({ ...form, from_name: e.target.value })}
                        placeholder="Your name"
                        style={inputStyle("from_name")}
                        onFocus={onFocus}
                        onBlur={(e) => onBlur(e, "from_name")}
                        autoComplete="name"
                        aria-required="true"
                        maxLength={100}
                      />
                      {errors.from_name && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.from_name}</p>}
                    </div>
                    <div>
                      <label htmlFor="from_email" className="block text-xs font-semibold mb-1.5"
                        style={{ color: "var(--text-secondary)" }}>
                        Email <span style={{ color: "var(--accent)" }}>*</span>
                      </label>
                      <input
                        id="from_email"
                        name="from_email"
                        type="email"
                        value={form.from_email}
                        onChange={(e) => setForm({ ...form, from_email: e.target.value })}
                        placeholder="their@email.com"
                        style={inputStyle("from_email")}
                        onFocus={onFocus}
                        onBlur={(e) => onBlur(e, "from_email")}
                        autoComplete="email"
                        aria-required="true"
                        maxLength={200}
                      />
                      {errors.from_email && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.from_email}</p>}
                    </div>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="subject" className="block text-xs font-semibold mb-1.5"
                      style={{ color: "var(--text-secondary)" }}>
                      Subject <span style={{ color: "var(--accent)" }}>*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="What's this about?"
                      style={inputStyle("subject")}
                      onFocus={onFocus}
                      onBlur={(e) => onBlur(e, "subject")}
                      aria-required="true"
                      maxLength={200}
                    />
                    {errors.subject && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.subject}</p>}
                  </div>

                  <div className="mb-5">
                    <label htmlFor="message" className="block text-xs font-semibold mb-1.5"
                      style={{ color: "var(--text-secondary)" }}>
                      Message <span style={{ color: "var(--accent)" }}>*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Your message..."
                      style={{ ...inputStyle("message"), resize: "vertical", minHeight: "120px" }}
                      onFocus={onFocus}
                      onBlur={(e) => onBlur(e, "message")}
                      aria-required="true"
                      maxLength={2000}
                    />
                    {errors.message && <p className="text-xs mt-1" style={{ color: "#ef4444" }}>{errors.message}</p>}
                  </div>

                  {status === "error" && (
                    <div
                      className="flex items-center gap-2 p-3 rounded-lg mb-4 text-sm"
                      style={{ backgroundColor: "rgba(239,68,68,0.1)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)" }}
                      role="alert"
                    >
                      <AlertCircle size={15} />
                      Failed to send. Please email me directly at {profile.email}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center"
                    disabled={status === "sending"}
                    aria-busy={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
