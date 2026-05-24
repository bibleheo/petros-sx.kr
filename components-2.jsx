/* eslint-disable */
// Components — Part 2: Pricing, Process, Trust, Company
const { useState: useState2, useEffect: useEffect2, useRef: useRef2 } = React;

/* ---------------- Pricing comparison ---------------- */
function PricingBar({ name, val, max, accent = false, animated, save }) {
  const pct = (val / max) * 100;
  return (
    <div className="bar">
      <div className="bar__head">
        <span className="bar__name">{name}</span>
        <span className="bar__val">
          {accent ? "" : ""}
          {val.toLocaleString()} <span style={{ opacity: 0.7 }}>idx</span>
        </span>
      </div>
      <div className="bar__track">
        <div
          className={"bar__fill" + (accent ? " is-ours" : "")}
          style={{ width: animated ? pct + "%" : "0%" }}
        >
          {save && <div className="bar__save-tag">−{save}%</div>}
        </div>
      </div>
    </div>
  );
}

function Pricing({ t }) {
  const [animated, setAnimated] = useState2(false);
  const [monthly, setMonthly] = useState2(500); // 만원
  const ref = useRef2(null);

  useEffect2(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (ents) => {
        ents.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setAnimated(true), 200);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  // Comparison data: index 100 vs 73 (27% saving)
  const yearly = Math.round(monthly * 12 * 0.27);

  return (
    <section className="section pricing" id="pricing" ref={ref}>
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">{t.pricing.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {t.pricing.title}
            </h2>
          </div>
          <p className="section-lede pricing__lede">{t.pricing.lede}</p>
        </div>

        <div className="pricing__panel">
          <div>
            <div className={"bars" + (animated ? " is-animated" : "")}>
              <PricingBar
                name={t.pricing.comp}
                val={100}
                max={100}
                animated={animated}
              />
              <PricingBar
                name={t.pricing.ours}
                val={73}
                max={100}
                accent
                animated={animated}
                save={27}
              />
            </div>

            <div className="pricing__legend">
              <span>
                <span
                  className="pricing__legend-sw"
                  style={{ background: "var(--metal-2)" }}
                />
                {t.pricing.comp}
              </span>
              <span>
                <span
                  className="pricing__legend-sw"
                  style={{ background: "var(--accent)" }}
                />
                {t.pricing.ours}
              </span>
            </div>
          </div>

          <div className="pricing__sim">
            <h3>{t.pricing.yearly.title}</h3>
            <p>{t.pricing.yearly.lede}</p>

            <div className="pricing__input">
              <div className="pricing__input-l">{t.pricing.yearly.input}</div>
              <div className="pricing__slider-wrap">
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={monthly}
                  onChange={(e) => setMonthly(+e.target.value)}
                />
                <div className="pricing__slider-val">
                  {monthly.toLocaleString()} {t.pricing.yearly.unit}
                </div>
              </div>
            </div>

            <div className="pricing__result">
              <div className="pricing__result-l">
                {t.pricing.yearly.result}
              </div>
              <div className="pricing__result-v">
                {yearly.toLocaleString()}
                <span className="unit">{t.pricing.yearly.unit}</span>
              </div>
              <p className="pricing__note">{t.pricing.yearly.note}</p>
            </div>
          </div>
        </div>

        <p className="pricing__disclaimer">{t.pricing.disclaimer}</p>
      </div>
    </section>
  );
}

/* ---------------- Process diagram ---------------- */
function Process({ t }) {
  const [active, setActive] = useState2(0);
  const steps = t.process.steps;
  const fillPct = (active / (steps.length - 1)) * 100;

  // auto-cycle once if no interaction
  const [touched, setTouched] = useState2(false);
  useEffect2(() => {
    if (touched) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % steps.length);
    }, 3200);
    return () => clearInterval(id);
  }, [touched, steps.length]);

  const cur = steps[active];

  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">{t.process.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {t.process.title}
            </h2>
          </div>
          <p className="section-lede">{t.process.lede}</p>
        </div>

        <div className="process__rail">
          <div className="process__rail-line" />
          <div
            className="process__rail-fill"
            style={{ width: `calc(${fillPct}% * 0.86 + 7%)` }}
          />
          <div className="process__steps">
            {steps.map((s, i) => (
              <button
                key={s.n}
                className={
                  "process__step" +
                  (i === active ? " is-active" : "") +
                  (i < active ? " is-done" : "")
                }
                onClick={() => {
                  setTouched(true);
                  setActive(i);
                }}
                onMouseEnter={() => {
                  setTouched(true);
                  setActive(i);
                }}
              >
                <div className="process__step-dot">{s.n}</div>
                <h4 className="process__step-t">{s.t}</h4>
                <div className="process__step-o">{s.o}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="process__hint">
          <span style={{ color: "var(--accent)" }}>•</span> {t.process.hint}
        </div>

        <div className="process__detail" key={active}>
          <div>
            <div className="process__detail-eyebrow">
              STEP {cur.n} · {cur.o}
            </div>
            <h3 className="process__detail-t">{cur.t}</h3>
            <p className="process__detail-d">{cur.d}</p>
          </div>
          <div className="process__detail-side">
            <div className="process__detail-side-l">
              {t.process.eyebrow === "QC PROCESS" ? "RESPONSIBLE" : "담당"}
            </div>
            <div className="process__detail-side-v">{cur.who}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Trust / capacity ---------------- */
function CountUp({ to, suffix = "", duration = 1500 }) {
  const [n, setN] = useState2(0);
  const ref = useRef2(null);
  useEffect2(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (ents) => {
        if (ents[0].isIntersecting) {
          const start = performance.now();
          const tick = (t) => {
            const p = Math.min(1, (t - start) / duration);
            // ease-out
            const e = 1 - Math.pow(1 - p, 3);
            setN(Math.round(to * e));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, duration]);
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

function Trust({ t }) {
  return (
    <section className="section section--dark" id="trust">
      <div className="container">
        <div className="trust__layout">
          <div>
            <div className="section-eyebrow">{t.trust.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {t.trust.title}
            </h2>
            <p className="section-lede">{t.trust.lede}</p>

            <div className="trust__stats">
              {t.trust.stats.map((s, i) => {
                // try to render as countup if numeric
                const num = parseInt(s.v.replace(/[^\d]/g, ""), 10);
                const suffix = s.v.replace(/[\d,]/g, "").trim();
                const isNumeric = !isNaN(num) && /[\d]/.test(s.v);
                return (
                  <div className="trust__stat" key={i}>
                    <div className="trust__stat-v">
                      {isNumeric ? (
                        <>
                          <CountUp to={num} />
                          {suffix && (
                            <span style={{ fontSize: 18, marginLeft: 4 }}>
                              {" "}
                              {suffix}
                            </span>
                          )}
                        </>
                      ) : (
                        s.v
                      )}
                    </div>
                    <div className="trust__stat-l">{s.l}</div>
                  </div>
                );
              })}
            </div>

            <div className="trust__cert">{t.trust.cert}</div>
          </div>

          <div className="trust__photos">
            <div className="ph ph__corners">
              <span className="ph__label">{t.trust.photo1}</span>
              <span className="ph__caption">SUZHOU HQ</span>
            </div>
            <div className="ph ph__corners">
              <span className="ph__label">{t.trust.photo2}</span>
              <span className="ph__caption">KR / SEOUL</span>
            </div>
            <div className="ph ph__corners">
              <span className="ph__label">{t.trust.photo3}</span>
              <span className="ph__caption">CMM ROOM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Company (KR + CN) ---------------- */
function Company({ t }) {
  return (
    <section className="section" id="company">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">{t.company.eyebrow}</div>
            <h2 className="section-title" style={{ whiteSpace: "pre-line" }}>
              {t.company.title}
            </h2>
          </div>
          <p className="section-lede">
            {t.company.kr.role} · {t.company.cn.role}
          </p>
        </div>

        <div className="company__layout">
          {/* Korea */}
          <article className="company__card">
            <div className="company__card-tag">KR · 한국 법인</div>
            <div>
              <h3 className="company__card-name">{t.company.kr.label}</h3>
              <div className="company__card-sub">{t.company.kr.sub}</div>
            </div>
            <span className="company__card-role">{t.company.kr.role}</span>

            <div className="company__card-divider" />

            <div className="company__people">
              {t.company.kr.people.map((p) => (
                <div className="company__person" key={p.n}>
                  <div className="company__person-avatar" />
                  <div>
                    <div className="company__person-name">{p.n}</div>
                    <div className="company__person-r">{p.r}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="company__card-divider" />
            <div className="company__card-addr">{t.company.kr.addr}</div>
          </article>

          {/* China HQ */}
          <article className="company__card">
            <div className="company__card-tag">CN · 본사 HQ</div>
            <div>
              <h3 className="company__card-name">{t.company.cn.label}</h3>
              <div className="company__card-sub">{t.company.cn.sub}</div>
            </div>
            <span className="company__card-role">{t.company.cn.role}</span>

            <div className="company__card-divider" />

            <div className="company__card-line">• {t.company.cn.line1}</div>
            <div className="company__card-line">• {t.company.cn.line2}</div>

            <div className="company__card-divider" />
            <div className="company__card-addr">{t.company.cn.addr}</div>
          </article>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Pricing, Process, Trust, Company, CountUp });
