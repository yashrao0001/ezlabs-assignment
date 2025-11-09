import React, { useMemo, useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiResult, setApiResult] = useState(null);

  const emailRegex = useMemo(
    () =>
      /^(?:[a-zA-Z0-9_'^&/+-])+(?:\.(?:[a-zA-Z0-9_'^&/+-])+)*@(?:(?:[a-zA-Z0-9-])+\.)+[a-zA-Z]{2,}$/,
    []
  );

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!emailRegex.test(form.email.trim()))
      e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    setApiResult(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            message: form.message.trim(),
          }),
          mode: "cors",
        }
      );

      if (res.ok) {
        let data = {};
        try {
          data = await res.json();
        } catch {}
        setForm((p) => ({ ...p, message: "Form Submitted" }));
        setApiResult({ ok: true, data });
      } else {
        const text = await res.text();
        setApiResult({
          ok: false,
          error: `Request failed (${res.status})`,
          details: text,
        });
      }
    } catch (err) {
      setApiResult({ ok: false, error: "Network error", details: String(err) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="wrap">
      <img
        src="/corner-top-right.png"
        alt=""
        aria-hidden
        className="corner tr"
      />
      <img
        src="/corner-bottom-left.png"
        alt=""
        aria-hidden
        className="corner bl"
      />

      <header className="container header">
        <div className="brand">
          <span className="brand-v">V</span>
          <span className="brand-films">Films</span>
        </div>
        <div className="burger" aria-hidden="true">
          <span></span>
          <span></span>
        </div>
      </header>

      <main className="container">
        <div className="grid">
          <section className="copy">
            <p>
              Whether you have an idea, a question, or simply want to explore
              how V can work together, V&apos;re just a message away.
            </p>
            <p>Let’s catch up over coffee ☕</p>
            <p>Great stories always begin with a good conversation</p>
          </section>

          <section>
            <div className="titlebox">
              <h1 className="title">Join the Story</h1>
              <p className="subtitle">
                Ready to bring your vision to life? Let’s talk.
              </p>
            </div>

            <form noValidate onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="name" className="sr-only">
                  Your name*
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name*"
                  value={form.name}
                  onChange={onChange}
                  className={errors.name ? "invalid" : ""}
                />
                {errors.name && <div className="error">{errors.name}</div>}
              </div>

              <div className="field">
                <label htmlFor="email" className="sr-only">
                  Your email*
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Your email*"
                  value={form.email}
                  onChange={onChange}
                  className={errors.email ? "invalid" : ""}
                />
                {errors.email && <div className="error">{errors.email}</div>}
              </div>

              <div className="field">
                <label htmlFor="phone" className="sr-only">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={onChange}
                  className={errors.phone ? "invalid" : ""}
                />
                {errors.phone && <div className="error">{errors.phone}</div>}
              </div>

              <div className="field">
                <label htmlFor="message" className="sr-only">
                  Your message*
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Your message*"
                  value={form.message}
                  onChange={onChange}
                  className={errors.message ? "invalid" : ""}
                />
                {errors.message && (
                  <div className="error">{errors.message}</div>
                )}
              </div>

              <button type="submit" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit"}
              </button>

              {apiResult && (
                <div className={`result ${apiResult.ok ? "ok" : "fail"}`}>
                  {apiResult.ok ? (
                    <>
                      <p className="result-title">Submitted successfully.</p>
                      {apiResult.data?.id && (
                        <p>
                          Server id:{" "}
                          <span className="mono">{apiResult.data.id}</span>
                        </p>
                      )}
                    </>
                  ) : (
                    <>
                      <p className="result-title">Submission failed.</p>
                      <p>{apiResult.error}</p>
                    </>
                  )}
                </div>
              )}

              <p className="contactline">
                <span className="underline">vernita@varnanfilms.co.in</span>
                <span className="sep">|</span>
                +91 98736 84567
              </p>
            </form>
          </section>
        </div>

        <footer>
          © {new Date().getFullYear()} EZ Labs Assignment • Built with React
        </footer>
      </main>
    </div>
  );
}
