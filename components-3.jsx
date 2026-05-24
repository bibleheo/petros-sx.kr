/* eslint-disable */
// Components — Part 3: Quote, Footer
const { useState: useState3 } = React;

/* ---------------- Quote form ---------------- */
function Quote({ t }) {
  const [submitted, setSubmitted] = useState3(false);
  const [file, setFile] = useState3(null);
  const [form, setForm] = useState3({
    company: "",
    name: "",
    contact: "",
    email: "",
    product: "",
    message: "",
  });

  const onChange = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const reset = () => {
    setSubmitted(false);
    setFile(null);
    setForm({
      company: "",
      name: "",
      contact: "",
      email: "",
      product: "",
      message: "",
    });
  };

  return (
    <section className="section quote" id="quote">
      <div className="container">
        <div className="quote__layout">
          <div className="quote__side">
            <div className="section-eyebrow">{t.quote.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {t.quote.title}
            </h2>
            <p className="section-lede">{t.quote.lede}</p>

            <div className="quote__direct">
              <div className="quote__direct-row">
                <div className="quote__direct-l">{t.quote.direct.label}</div>
                <div>
                  <div className="quote__direct-v mono">
                    {t.quote.direct.phone}
                  </div>
                </div>
              </div>
              <div className="quote__direct-row">
                <div className="quote__direct-l">Email</div>
                <div className="quote__direct-v mono">
                  {t.quote.direct.email}
                </div>
              </div>
            </div>
          </div>

          {submitted ? (
            <form className="quote__form">
              <div className="quote__done">
                <div className="quote__done-icon">✓</div>
                <h4>{t.quote.submitted.title}</h4>
                <p>{t.quote.submitted.d}</p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={reset}
                >
                  {t.quote.submitted.again}
                </button>
              </div>
            </form>
          ) : (
            <form className="quote__form" onSubmit={onSubmit}>
              <div className="field">
                <label className="field__l">{t.quote.fields.company}</label>
                <input
                  required
                  value={form.company}
                  onChange={onChange("company")}
                  placeholder={t.quote.placeholders.company}
                />
              </div>
              <div className="field">
                <label className="field__l">{t.quote.fields.name}</label>
                <input
                  required
                  value={form.name}
                  onChange={onChange("name")}
                  placeholder={t.quote.placeholders.name}
                />
              </div>
              <div className="field">
                <label className="field__l">{t.quote.fields.contact}</label>
                <input
                  required
                  value={form.contact}
                  onChange={onChange("contact")}
                  placeholder={t.quote.placeholders.contact}
                />
              </div>
              <div className="field">
                <label className="field__l">{t.quote.fields.email}</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={onChange("email")}
                  placeholder={t.quote.placeholders.email}
                />
              </div>
              <div className="field field--wide">
                <label className="field__l">{t.quote.fields.product}</label>
                <select
                  value={form.product}
                  onChange={onChange("product")}
                  required
                >
                  <option value="">—</option>
                  {t.quote.products.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field field--wide">
                <label className="field__l">{t.quote.fields.message}</label>
                <textarea
                  value={form.message}
                  onChange={onChange("message")}
                  placeholder={t.quote.placeholders.message}
                />
              </div>
              <div className="field field--wide">
                <label className="field__l">{t.quote.fields.file}</label>
                <label className="field__file">
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div className="field__file-icon">PDF</div>
                    <div className="field__file-info">
                      <div className="field__file-l">
                        {file
                          ? file.name
                          : t.quote.fields.file +
                            (t.quote.fields.file.includes("optional") ||
                            t.quote.fields.file.includes("선택")
                              ? ""
                              : "")}
                      </div>
                      <div className="field__file-h">{t.quote.filehint}</div>
                    </div>
                  </div>
                  <span className="btn btn--ghost" style={{ pointerEvents: "none" }}>
                    {file ? "Change" : "Browse"}
                  </span>
                  <input
                    type="file"
                    accept=".step,.stp,.iges,.igs,.pdf,.dwg,.zip"
                    onChange={(e) => setFile(e.target.files[0])}
                  />
                </label>
              </div>

              <div className="quote__submit-row">
                <div className="quote__req">* {t.quote.filehint}</div>
                <button type="submit" className="btn btn--primary">
                  {t.cta.submit}
                  <Arrow />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__brand-mark">PX</div>
            <div className="footer__brand-name">PETROS SX KOREA</div>
            <p className="footer__brand-tag">{t.footer.tag}</p>
          </div>

          <div className="footer__col">
            <h5>{t.footer.links.sitemap}</h5>
            <ul>
              <li><a href="#products">{t.footer.links.product}</a></li>
              <li><a href="#why">{t.footer.links.why}</a></li>
              <li><a href="#process">{t.footer.links.process}</a></li>
              <li><a href="#company">{t.footer.links.company}</a></li>
              <li><a href="#quote">{t.footer.links.quote}</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h5>{t.footer.links.contact}</h5>
            <ul>
              <li>
                <span style={{ color: "#6b7d99" }}>
                  {t.footer.links.phone}
                </span>{" "}
                <span className="mono" style={{ color: "#fff", marginLeft: 6 }}>
                  {t.footer.phone}
                </span>
              </li>
              <li>
                <span style={{ color: "#6b7d99" }}>
                  {t.footer.links.email}
                </span>{" "}
                <span className="mono" style={{ color: "#fff", marginLeft: 6 }}>
                  {t.footer.email}
                </span>
              </li>
              <li style={{ color: "#aab5c7" }}>{t.footer.addr}</li>
            </ul>
          </div>

          <div className="footer__col">
            <h5>{t.footer.links.legal}</h5>
            <div className="footer__legal">
              <span>{t.footer.links.bizName}</span>
              <span style={{ color: "#aab5c7" }}>{t.footer.bizName}</span>
              <span>{t.footer.links.ceo}</span>
              <span style={{ color: "#aab5c7" }}>{t.footer.ceo}</span>
              <span>{t.footer.links.biz}</span>
              <span style={{ color: "#aab5c7" }}>{t.footer.biz}</span>
            </div>
            <div style={{
              marginTop: 16,
              fontSize: 11,
              color: "#6b7d99",
              fontFamily: "var(--font-mono)",
              letterSpacing: 0.4,
              lineHeight: 1.5,
            }}>
              {t.footer.hq}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>{t.footer.copy}</span>
          <span>
            PETROS SX · 苏现精密科技 · SUZHOU / SEOUL
          </span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Quote, Footer });
