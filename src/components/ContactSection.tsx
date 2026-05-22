import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";
import { useServices } from "@/hooks/useServices";

const FORM_ENDPOINT = "https://formspree.io/f/xwvyrlko";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; service?: string; message?: string }>({});
  const [submissionState, setSubmissionState] = useState<{
    status: "idle" | "sending" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const { services, loading, error, fetchServices } = useServices();

  useEffect(() => {
    const loadServices = async () => {
      await fetchServices();
    };
    loadServices();

    const handleServicesUpdated = () => {
      loadServices();
    };

    window.addEventListener("servicesUpdated", handleServicesUpdated);
    return () => window.removeEventListener("servicesUpdated", handleServicesUpdated);
  }, [fetchServices]);

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const validate = () => {
    const nextErrors: typeof errors = {};

    if (!form.name.trim()) nextErrors.name = "Full Name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.service.trim()) nextErrors.service = "Please select a service.";
    if (!form.message.trim()) nextErrors.message = "Please enter a message.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const selectedService = services.find((service) => service.slug === form.service);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const handleChange =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((current) => ({ ...current, [field]: e.target.value }));
      if (errors[field]) {
        setErrors((current) => ({ ...current, [field]: undefined }));
      }
    };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submissionState.status === "sending") return;
    if (!validate()) return;

    setSubmissionState({ status: "sending", message: "Sending your message..." });

    try {
      const serviceTitle = selectedService?.title || form.service;
      
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        service: serviceTitle,
        message: form.message.trim(),
        _replyto: form.email.trim(),
        _subject: "Website Contact Submission",
      };

      console.log("Submitting payload:", payload);

      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      console.log("Response status:", response.status);
      console.log("Response headers:", response.headers);

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        console.error("Formspree error response:", data);
        const errorMessage = data?.error || data?.errors?.[0] || "Submission failed";
        throw new Error(errorMessage);
      }

      const responseData = await response.json();
      console.log("Formspree success response:", responseData);

      setForm({ name: "", email: "", service: "", message: "" });
      setErrors({});
      setSubmissionState({ status: "success", message: "Thank you! Your message was submitted successfully." });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong while sending your message. Please try again in a moment.";
      console.error("Submission error:", err);
      setSubmissionState({
        status: "error",
        message,
      });
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary tracking-wider uppercase">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mt-3 mb-4">
            Contact <span className="text-gradient-primary">Us</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Ready to start your project? Let’s get your request submitted and our team will follow up promptly.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 items-start">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-[32px] p-6 md:p-8 space-y-6 shadow-xl border border-white/10"
          >
            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange("name")}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-2xl bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              />
              {errors.name && <p className="mt-2 text-xs text-rose-400">{errors.name}</p>}
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange("email")}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-2xl bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
              />
              {errors.email && <p className="mt-2 text-xs text-rose-400">{errors.email}</p>}
            </div>

            <div>
              <label className="text-sm font-semibold text-foreground mb-2 block">Service Needed</label>
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((s) => !s)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                >
                  <span className={`${form.service ? "text-foreground" : "text-muted-foreground"}`}>
                    {form.service ? services.find((s) => s.slug === form.service)?.title || "Select a service" : "Select a service"}
                  </span>
                  <ChevronDown className="ml-2" size={18} />
                </button>

                {dropdownOpen && (
                  <ul
                    role="listbox"
                    tabIndex={-1}
                    className="absolute z-40 mt-2 max-h-60 w-full overflow-auto rounded-2xl bg-secondary border border-border p-2 shadow-xl"
                  >
                    {services && services.length > 0 ? (
                      services.map((service) => (
                        <li
                          key={service.id}
                          role="option"
                          aria-selected={form.service === service.slug}
                          onClick={() => {
                            setForm((current) => ({ ...current, service: service.slug }));
                            if (errors.service) setErrors((c) => ({ ...c, service: undefined }));
                            setDropdownOpen(false);
                          }}
                          className="flex items-center justify-between gap-3 cursor-pointer rounded-xl px-4 py-3 hover:bg-white/5 transition-colors"
                        >
                          <div className="text-sm text-foreground">{service.title}</div>
                          <div className="ml-2">
                            <span className={`inline-block h-3 w-3 rounded-full ${service.active ? "bg-emerald-400" : "bg-rose-400"}`} />
                          </div>
                        </li>
                      ))
                    ) : (
                      <li className="px-4 py-3 text-sm text-muted-foreground">{loading ? "Loading services..." : "No services available"}</li>
                    )}
                  </ul>
                )}
              </div>
              {errors.service && <p className="mt-2 text-xs text-rose-400">{errors.service}</p>}
              {form.service && (
                <div
                  className={`mt-4 rounded-3xl border p-4 text-sm ${
                    selectedService?.active
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-100"
                  }`}
                >
                  {selectedService?.active ? (
                    <p>
                      This service is available — we’ll contact you shortly with the next steps.
                    </p>
                  ) : (
                    <p>
                      This request is queued due to high demand — we’ll follow up as soon as possible.
                    </p>
                  )}
                </div>
              )}
              {error && <p className="mt-3 text-xs text-rose-400">Failed to load services: {error}</p>}
              <p className="text-xs text-muted-foreground mt-3">
                <span className="mr-3">🟢 Active</span>
                <span>🔴 Inactive / Wishlist</span>
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Message</label>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange("message")}
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 rounded-2xl bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all resize-none"
              />
              {errors.message && <p className="mt-2 text-xs text-rose-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submissionState.status === "sending"}
              className="w-full py-4 rounded-2xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submissionState.status === "sending" ? "Sending..." : "Send Message"}
              <Send size={18} />
            </button>

            {submissionState.status === "success" && (
              <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-emerald-400 mt-0.5" size={22} />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Message sent successfully</p>
                    <p className="mt-2 text-sm text-muted-foreground">{submissionState.message}</p>
                  </div>
                </div>
              </div>
            )}

            {submissionState.status === "error" && (
              <div className="rounded-3xl border border-rose-500/30 bg-rose-500/10 p-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-rose-400 mt-0.5" size={22} />
                  <div>
                    <p className="text-sm font-semibold text-foreground">Submission failed</p>
                    <p className="mt-2 text-sm text-muted-foreground">{submissionState.message}</p>
                  </div>
                </div>
              </div>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5 sm:space-y-6"
          >
            {/* Phone */}
            <a
              href="tel:+923022120509"
              className="group glass rounded-3xl p-5 flex items-start gap-4 border border-white/10 hover:border-primary/30 transition-all shadow-sm cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Phone className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Phone</div>
                <div className="text-foreground font-semibold">+92 302 2120509</div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:info@smartcodeitsolutions.com"
              className="group glass rounded-3xl p-5 flex items-start gap-4 border border-white/10 hover:border-primary/30 transition-all shadow-sm cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Mail className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Email</div>
                <div className="text-foreground font-semibold">info@smartcodeitsolutions.com</div>
              </div>
            </a>

            {/* Head Office Location */}
            <a
              href="https://www.google.com/maps?q=24.9500389,67.0778705&z=17&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass rounded-3xl p-5 flex items-start gap-4 border border-white/10 hover:border-primary/30 transition-all shadow-sm cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <MapPin className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Location - Head Office</div>
                <div className="text-foreground font-semibold">SmartCode IT Solution (View on Maps)</div>
              </div>
            </a>

            {/* Second Branch Location */}
            <a
              href="https://www.google.com/maps/search/IBTIHAJ%20Trading%20Company%20(ITC)/@24.95230519,67.07671515,17z?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass rounded-3xl p-5 flex items-start gap-4 border border-white/10 hover:border-primary/30 transition-all shadow-sm cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <MapPin className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-sm font-medium text-muted-foreground">Location - Branch Office</div>
                <div className="text-foreground font-semibold">DTF Printing Branch (View on Maps)</div>
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/923022120509"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 glass rounded-3xl p-5 border border-white/10 hover:border-primary/30 transition-all shadow-sm cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-neon-green/20 flex items-center justify-center">
                <MessageCircle className="text-primary" size={20} />
              </div>
              <div>
                <div className="text-foreground font-semibold">Quick WhatsApp Chat</div>
                <div className="text-sm text-muted-foreground">Get instant response</div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
