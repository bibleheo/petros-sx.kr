/* eslint-disable */
// Components — Part 1: Nav, Hero, Why, Products, ProductModal
const { useState, useEffect, useRef, useMemo } = React;

/* ---------------- helpers ---------------- */
function useT(lang) {
  return useMemo(() => window.I18N[lang], [lang]);
}

// IntersectionObserver hook for scroll reveal
function useReveal(opts = { threshold: 0.15 }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const obs = new IntersectionObserver(
      (ents) => {
        ents.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("is-in");
            obs.unobserve(el);
          }
        });
      },
      opts
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Arrow({ size = 14 }) {
  return (
    <svg
      className="arrow"
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2.5 7h9M7.5 3l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------------- Nav ---------------- */
function Nav({ lang, setLang, t, onCatalog }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(100, (y / h) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const navLinks = [
    { href: "#products", label: t.nav.products },
    { href: "#why", label: t.nav.why },
    { href: "#process", label: t.nav.process },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#company", label: t.nav.company },
  ];

  return (
    <>
    <div className="scroll-progress" style={{ width: progress + "%" }} />
    <nav className={"nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand">
          <span className="nav__brand-mark">PX</span>
          <span>
            PETROS SX <span style={{ color: "var(--accent)" }}>KOREA</span>
            <div className="nav__brand-sub">HOT RUNNER PARTS</div>
          </span>
        </a>
        <div className="nav__links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>
        <div className="nav__right">
          <div className="lang-toggle" role="tablist" aria-label="Language">
            <button
              className={lang === "ko" ? "is-active" : ""}
              onClick={() => setLang("ko")}
            >
              KR
            </button>
            <button
              className={lang === "en" ? "is-active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
          <a href="#quote" className="btn btn--primary">
            {t.nav.quote}
            <Arrow />
          </a>
          <button
            type="button"
            className="nav__burger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <line x1="1" y1="2" x2="17" y2="2"/>
              <line x1="1" y1="7" x2="17" y2="7"/>
              <line x1="1" y1="12" x2="17" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </nav>

    <div className={"nav__drawer" + (open ? " is-open" : "")} aria-hidden={!open}>
      <div className="nav__drawer-top">
        <div className="nav__brand" style={{ color: "#fff" }}>
          <span className="nav__brand-mark">PX</span>
          <span>PETROS SX <span style={{ color: "var(--accent)" }}>KOREA</span></span>
        </div>
        <button
          className="nav__drawer-close"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >×</button>
      </div>

      <div className="nav__drawer-links">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#quote" onClick={() => setOpen(false)}>{t.nav.quote}</a>
      </div>

      <div className="nav__drawer-foot">
        <div className="nav__drawer-lang">
          <button
            className={lang === "ko" ? "is-active" : ""}
            onClick={() => setLang("ko")}
          >KR</button>
          <button
            className={lang === "en" ? "is-active" : ""}
            onClick={() => setLang("en")}
          >EN</button>
        </div>
        <a href="#quote" className="btn btn--primary" onClick={() => setOpen(false)}>
          {t.cta.quote}
          <Arrow />
        </a>
        <div className="nav__drawer-contact">
          DIRECT LINE
          <div>02-0000-0000 · sales@petros-sx.kr</div>
        </div>
      </div>
    </div>
    </>
  );
}

/* ---------------- Hero ---------------- */
function HeroPhoto({ t }) {
  return (
    <div className="ph ph__corners">
      <span className="ph__label">{t.hero.photoLabel}</span>
      <span className="ph__caption">{t.hero.photoCap}</span>
      {/* decorative measurement marks */}
      <svg
        viewBox="0 0 800 400"
        preserveAspectRatio="xMidYMid meet"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {/* Grid graticule */}
        <g stroke="rgba(170,181,199,0.06)" strokeWidth="0.5">
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={"v" + i} x1={i * 50} y1="0" x2={i * 50} y2="400" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={"h" + i} x1="0" y1={i * 50} x2="800" y2={i * 50} />
          ))}
        </g>

        {/* Center crosshair + part diagram */}
        <g fill="none" stroke="#aab5c7" strokeWidth="0.7" opacity="0.45">
          <line x1="400" y1="40" x2="400" y2="360" strokeDasharray="2 4" />
          <line x1="120" y1="200" x2="680" y2="200" strokeDasharray="2 4" />
        </g>

        {/* Valve pin technical drawing */}
        <g
          fill="none"
          stroke="#cfd6df"
          strokeWidth="0.9"
          transform="translate(0,0)"
        >
          {/* Outer cylinder */}
          <rect x="220" y="185" width="320" height="30" rx="1" />
          {/* Pin shaft */}
          <rect x="220" y="195" width="280" height="10" rx="1" />
          {/* Tip taper */}
          <path d="M500 195 L540 200 L500 205 Z" />
          {/* Head */}
          <rect x="200" y="175" width="22" height="50" rx="1" />
          {/* Highlight tip + head w/ accent */}
          <path
            d="M500 195 L540 200 L500 205 Z"
            fill="var(--accent)"
            opacity="0.85"
            stroke="none"
          />
          <rect x="200" y="175" width="22" height="50" rx="1" stroke="var(--accent)" />

          {/* Dimension lines */}
          <g stroke="#9aa3ad" opacity="0.7" strokeWidth="0.5">
            <line x1="200" y1="160" x2="540" y2="160" />
            <line x1="200" y1="155" x2="200" y2="165" />
            <line x1="540" y1="155" x2="540" y2="165" />
            <line x1="560" y1="195" x2="560" y2="205" />
            <line x1="555" y1="195" x2="565" y2="195" />
            <line x1="555" y1="205" x2="565" y2="205" />
          </g>

          {/* Spec callouts */}
          <g
            fill="#cfd6df"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            letterSpacing="1.4"
            stroke="none"
          >
            <text x="350" y="152">L 340.00 ±0.05</text>
            <text x="572" y="203">Φ 10.000</text>
            <text x="220" y="245">MAT · SKD11</text>
            <text x="320" y="245">HRC 58–62</text>
            <text x="420" y="245">Ra 0.4</text>
            <text x="500" y="245">STRAIGHT ±5μm</text>
          </g>

          {/* Corner registration ticks */}
          <g stroke="#aab5c7" opacity="0.5">
            <path d="M40 40 L40 60 M40 40 L60 40" />
            <path d="M760 40 L760 60 M760 40 L740 40" />
            <path d="M40 360 L40 340 M40 360 L60 360" />
            <path d="M760 360 L760 340 M760 360 L740 360" />
          </g>

          {/* Top-right tag */}
          <g
            fill="#cfd6df"
            fontFamily="JetBrains Mono, monospace"
            fontSize="8"
            letterSpacing="1.6"
            stroke="none"
          >
            <text x="640" y="55">DWG / SX-VP-040</text>
            <text x="640" y="68" opacity="0.6">REV 02 · 2026</text>
          </g>
        </g>
      </svg>
    </div>
  );
}

function Hero({ t, layout, lang, onCatalog }) {
  // Split title into lines & highlight a word
  const titleLines = t.hero.title.split("\n");

  return (
    <header className="hero" data-layout={layout} id="top">
      <div className="container">
        {layout === "fullbleed" && (
          <div className="hero__photo reveal-up">
            <HeroPhoto t={t} />
          </div>
        )}

        <div className="hero__body">
          <div>
            <div className="section-eyebrow reveal-up">{t.hero.eyebrow}</div>
            <h1 className="hero__title reveal-up" data-delay="1">
              {titleLines.map((line, i) => (
                <div key={i}>
                  {i === titleLines.length - 1 ? (
                    <span className="hero__title-accent">{line}</span>
                  ) : (
                    line
                  )}
                </div>
              ))}
            </h1>
          </div>

          <div className="reveal-up" data-delay="2">
            {layout === "split" && (
              <div className="hero__photo-inline ph ph__corners">
                <span className="ph__label">{t.hero.photoLabel}</span>
                <span className="ph__caption">{t.hero.photoCap}</span>
              </div>
            )}
            <p className="hero__lede">{t.hero.lede}</p>
            <div className="hero__ctas">
              <a href="#quote" className="btn btn--primary">
                {t.cta.quote}
                <Arrow />
              </a>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={onCatalog}
              >
                {t.cta.catalog}
              </button>
            </div>
          </div>
        </div>

        <div className="hero__stats reveal-up" data-delay="3">
          {[t.hero.stat1, t.hero.stat2, t.hero.stat3].map((s, i) => (
            <div className="hero__stat" key={i}>
              <div className="hero__stat-v">
                {s.v.replace(/[^\d]/g, "") ? (
                  <>
                    {s.v.replace(/[^0-9]/g, "")}
                    <span className="unit">
                      {s.v.replace(/[0-9]/g, "")}
                    </span>
                  </>
                ) : (
                  s.v
                )}
              </div>
              <div className="hero__stat-l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

/* ---------------- Why ---------------- */
function Why({ t }) {
  return (
    <section className="section" id="why">
      <div className="container">
        <div className="section-head">
          <div className="reveal-up">
            <div className="section-eyebrow">{t.why.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {t.why.title}
            </h2>
          </div>
          <p className="section-lede reveal-up" data-delay="1">{t.why.lede}</p>
        </div>

        <div className="why__grid">
          {t.why.items.map((item, i) => (
            <article className="why__card reveal-up" data-delay={String((i % 2) + 1)} key={item.n}>
              <div className="why__card-n">
                <span>{item.n}</span>
                <span className="why__card-k mono">{item.k}</span>
              </div>
              <h3 className="why__card-t">{item.t}</h3>
              <p className="why__card-d">{item.d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Products ---------------- */
function PartDiagram({ id, accent = "var(--accent)" }) {
  // simple technical line-art per product
  const stroke = "#aab5c7";
  const sw = 0.8;
  const wrap = {
    width: "100%",
    height: "100%",
    overflow: "visible",
  };
  if (id === "oil-cylinder") {
    return (
      <svg viewBox="0 0 240 160" style={wrap} fill="none" stroke={stroke} strokeWidth={sw}>
        <rect x="40" y="60" width="160" height="40" />
        <rect x="50" y="70" width="140" height="20" stroke={accent} />
        <line x1="60" y1="40" x2="60" y2="120" strokeDasharray="3 3" />
        <line x1="180" y1="40" x2="180" y2="120" strokeDasharray="3 3" />
        <circle cx="120" cy="80" r="6" fill={accent} stroke="none" />
        <text x="40" y="35" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">OIL CYLINDER · Φ32-80</text>
        <text x="40" y="135" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">PNEUMATIC / HYDRAULIC</text>
      </svg>
    );
  }
  if (id === "nozzle-tip") {
    return (
      <svg viewBox="0 0 240 160" style={wrap} fill="none" stroke={stroke} strokeWidth={sw}>
        <path d="M40 70 L160 70 L200 80 L160 90 L40 90 Z" />
        <path d="M160 70 L200 80 L160 90 Z" fill={accent} stroke="none" opacity="0.85" />
        <line x1="40" y1="60" x2="200" y2="60" strokeDasharray="2 2" />
        <line x1="40" y1="100" x2="200" y2="100" strokeDasharray="2 2" />
        <text x="40" y="35" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">NOZZLE TIP · Φ3-24</text>
        <text x="40" y="135" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">TORPEDO / OPEN / VG</text>
      </svg>
    );
  }
  if (id === "valve-pin") {
    return (
      <svg viewBox="0 0 240 160" style={wrap} fill="none" stroke={stroke} strokeWidth={sw}>
        <rect x="40" y="76" width="150" height="8" />
        <rect x="180" y="72" width="14" height="16" stroke={accent} />
        <line x1="40" y1="80" x2="194" y2="80" stroke={accent} strokeWidth="0.5" strokeDasharray="2 3" />
        <text x="40" y="35" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">VALVE PIN · Φ2-12</text>
        <text x="40" y="135" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">HRC 58-62 / ±5μm</text>
      </svg>
    );
  }
  // guide-pin
  return (
    <svg viewBox="0 0 240 160" style={wrap} fill="none" stroke={stroke} strokeWidth={sw}>
      <rect x="50" y="64" width="140" height="32" />
      <rect x="60" y="56" width="120" height="8" stroke={accent} />
      <rect x="60" y="96" width="120" height="8" stroke={accent} />
      <line x1="50" y1="40" x2="50" y2="120" strokeDasharray="3 3" />
      <line x1="190" y1="40" x2="190" y2="120" strokeDasharray="3 3" />
      <text x="40" y="35" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">GUIDE PIN · Φ8-40</text>
      <text x="40" y="135" fill={stroke} fontFamily="JetBrains Mono, monospace" fontSize="7" letterSpacing="1">DIN / JIS / KS</text>
    </svg>
  );
}

function ProductPh({ id }) {
  return (
    <div className="ph">
      <div style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        placeItems: "center",
        padding: "24px 32px",
      }}>
        <PartDiagram id={id} />
      </div>
    </div>
  );
}

function Products({ t, onOpen }) {
  return (
    <section className="section section--gray" id="products">
      <div className="container">
        <div className="section-head">
          <div className="reveal-up">
            <div className="section-eyebrow">{t.products.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {t.products.title}
            </h2>
          </div>
          <p className="section-lede reveal-up" data-delay="1">{t.products.lede}</p>
        </div>

        <div className="products__grid">
          {t.products.list.map((p, i) => (
            <button
              key={p.id}
              className="product-card reveal-up"
              data-delay={String(i % 3)}
              onClick={() => onOpen(p)}
              aria-label={`Open ${p.name}`}
            >
              <ProductPh id={p.id} />
              <div className="product-card__body">
                <div className="product-card__en">{p.en.toUpperCase()}</div>
                <h3 className="product-card__name">{p.name}</h3>
                <div className="product-card__spec mono">{p.spec}</div>
                <div className="product-card__hl">{p.highlight}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="products__table">
          <div className="products__table-head">
            <h4>{t.products.tableTitle}</h4>
            <span className="tag">SPEC SUMMARY</span>
          </div>
          <div className="products__table-wrap">
            <table>
              <thead>
                <tr>
                  {t.products.cols.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.products.rows.map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600 }}>{r[0]}</td>
                    <td className="mono">{r[1]}</td>
                    <td className="mono">{r[2]}</td>
                    <td>{r[3]}</td>
                    <td className="mono">{r[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Product modal ---------------- */
function ProductModal({ part, t, onClose }) {
  useEffect(() => {
    if (!part) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [part, onClose]);

  if (!part) return null;
  return (
    <div className="modal-bg" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        style={{ position: "relative" }}
      >
        <div className="modal__ph">
          <ProductPh id={part.id} />
        </div>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal__body">
          <div className="modal__en">{part.en.toUpperCase()}</div>
          <h3 className="modal__name">{part.name}</h3>

          <div className="modal__row">
            <div className="modal__row-l">{t.products.modal.spec}</div>
            <div className="modal__row-v mono">{part.spec}</div>
          </div>
          <div className="modal__row">
            <div className="modal__row-l">{t.products.modal.desc}</div>
            <div className="modal__row-v">{part.desc}</div>
          </div>
          <div className="modal__row">
            <div className="modal__row-l">{t.products.modal.highlight}</div>
            <div className="modal__hl">{part.highlight}</div>
          </div>

          <div className="modal__cta">
            <a href="#quote" onClick={onClose} className="btn btn--primary">
              {t.products.modal.cta}
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Catalog request modal ---------------- */
function CatalogModal({ open, t, lang, onClose }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setEmail("");
      setDone(false);
    }
  }, [open]);

  if (!open) return null;
  const c = t.catalog || {};
  return (
    <div className="modal-bg" onClick={onClose}>
      <div
        className="catalog-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button className="modal__close" onClick={onClose} aria-label="Close" style={{ background: "rgba(255,255,255,0.06)", color: "#fff", border: "1px solid rgba(255,255,255,0.1)" }}>×</button>
        <div className="catalog-modal__side">
          <div className="catalog-modal__cover">
            <div className="catalog-modal__cover-tag">PETROS SX</div>
            <div className="catalog-modal__cover-title">
              HOT RUNNER
              <br />
              PARTS
              <br />
              CATALOG
            </div>
            <div className="catalog-modal__cover-meta">
              2026 · KR EDITION · v1.2
            </div>
            <div className="catalog-modal__cover-foot">
              苏现精密科技 · SUZHOU
            </div>
          </div>
        </div>
        <div className="catalog-modal__body">
          {!done ? (
            <>
              <div className="section-eyebrow" style={{ margin: 0 }}>
                {c.eyebrow || "CATALOG · 2026"}
              </div>
              <h3 className="catalog-modal__title">{c.title}</h3>
              <p className="catalog-modal__lede">{c.lede}</p>
              <ul className="catalog-modal__list">
                {(c.items || []).map((it, i) => (
                  <li key={i}>
                    <span className="catalog-modal__list-n mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <form
                className="catalog-modal__form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
              >
                <div className="field">
                  <label className="field__l">{c.emailLabel}</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={c.placeholder}
                  />
                </div>
                <button type="submit" className="btn btn--primary">
                  {c.send}
                  <Arrow />
                </button>
              </form>
              <div className="catalog-modal__note mono">{c.note}</div>
            </>
          ) : (
            <div className="catalog-modal__done">
              <div className="quote__done-icon">✓</div>
              <h3 className="catalog-modal__title">{c.doneTitle}</h3>
              <p className="catalog-modal__lede">{c.doneDesc}</p>
              <button className="btn btn--ghost" onClick={onClose}>
                {c.close}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Nav, Hero, Why, Products, ProductModal, CatalogModal, Arrow, useT, useReveal });
