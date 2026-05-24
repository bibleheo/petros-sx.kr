/* eslint-disable */
// Main app — composes all sections + Tweaks
const { useState: useStateA, useEffect: useEffectA } = React;

// Convert a hex accent into a soft (≈12% alpha) variant
function softOf(hex) {
  const m = hex.replace("#", "");
  const n = m.length === 3
    ? m.split("").map((c) => c + c).join("")
    : m;
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0.13)`;
}

function applyAccent(hex) {
  const root = document.documentElement;
  root.style.setProperty("--accent", hex);
  root.style.setProperty("--accent-soft", softOf(hex));
}

function App() {
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "accent": "#ff6a1f",
    "heroLayout": "fullbleed"
  }/*EDITMODE-END*/;

  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = useStateA("ko");
  const t = useT(lang);
  const [modalPart, setModalPart] = useStateA(null);
  const [catalogOpen, setCatalogOpen] = useStateA(false);

  useEffectA(() => {
    applyAccent(tweaks.accent);
  }, [tweaks.accent]);

  useEffectA(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Global scroll-reveal observer — runs on mount + when content re-renders
  useEffectA(() => {
    const els = document.querySelectorAll(".reveal-up:not(.is-in)");
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (ents) => {
        ents.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [lang, tweaks.heroLayout]);

  return (
    <>
      <Nav lang={lang} setLang={setLang} t={t} />
      <Hero
        t={t}
        layout={tweaks.heroLayout}
        lang={lang}
        onCatalog={() => setCatalogOpen(true)}
      />
      <Why t={t} />
      <Products t={t} onOpen={setModalPart} />
      <Pricing t={t} />
      <Process t={t} />
      <Trust t={t} />
      <Company t={t} />
      <Quote t={t} />
      <Footer t={t} />

      <ProductModal part={modalPart} t={t} onClose={() => setModalPart(null)} />
      <CatalogModal
        open={catalogOpen}
        t={t}
        lang={lang}
        onClose={() => setCatalogOpen(false)}
      />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Brand accent">
          <TweakColor
            label="Color"
            value={tweaks.accent}
            options={["#ff6a1f", "#00b3d9", "#d4a017"]}
            onChange={(v) => setTweak("accent", v)}
          />
        </TweakSection>

        <TweakSection label="Hero layout">
          <TweakRadio
            label="Variant"
            value={tweaks.heroLayout}
            options={[
              { value: "fullbleed", label: "Full-bleed" },
              { value: "split", label: "Split" },
              { value: "centered", label: "Centered" },
            ]}
            onChange={(v) => setTweak("heroLayout", v)}
          />
        </TweakSection>

        <TweakSection label="Language">
          <TweakRadio
            label="Locale"
            value={lang}
            options={[
              { value: "ko", label: "KR" },
              { value: "en", label: "EN" },
            ]}
            onChange={setLang}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
