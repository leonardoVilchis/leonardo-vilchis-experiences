// vlh-shell.jsx — App shell: sidebar + topbar + page router.

const { useState: useS, useEffect: useE, useRef } = React;

const PAGE_MAP = {
  home:     window.HomePage,
  about:    window.AboutPage,
  work:     window.WorkPage,
  projects: window.ProjectsPage,
  edu:      window.EduPage,
  awards:   window.AwardsPage,
  writing:  window.WritingPage,
  contact:  window.ContactPage,
};

// Read [data-screen-label] from `dom:` line.
const SCREEN_LABEL = {
  home:'01 Index', about:'02 Sobre mí', work:'03 Experiencia',
  projects:'04 Proyectos', edu:'05 Educación', awards:'06 Certificaciones',
  writing:'07 Escritos', contact:'08 Contacto',
};

function Sidebar({ lang, setLang, page, setPage }) {
  const c = window.CONTENT[lang];
  const meta = c.meta;
  return (
    <aside className="sb">
      <div className="sb-top">
        <div className="sb-avatar" aria-hidden="true"/>
        <div style={{minWidth: 0, flex: 1}}>
          <div className="sb-name">
            Juan<br/>Leonardo <em>Vilchis</em>
          </div>
          <div className="sb-role">{meta.role}</div>
        </div>
      </div>

      <div className="sb-status" title={meta.status}>
        <span className="dot"/>{meta.status}
      </div>

      <nav className="sb-nav" aria-label="Sections">
        {c.nav.map(item => (
          <button key={item.id}
            aria-current={item.id===page ? 'true' : 'false'}
            onClick={()=>setPage(item.id)}>
            <span className="n">{item.n}</span>
            <span className="l">{item.label}</span>
            <span className="arr">→</span>
          </button>
        ))}
      </nav>

      <div className="sb-foot">
        <div>
          <div className="sb-kicker" style={{marginBottom: 8}}>{c.sidebar.elsewhere}</div>
          <div className="sb-links">
            <a href="#"><span className="ar">→</span>github</a>
            <a href="#"><span className="ar">→</span>linkedin</a>
            <a href={`mailto:${meta.email}`}><span className="ar">→</span>email</a>
          </div>
        </div>

        <div>
          <div className="sb-kicker" style={{marginBottom: 6}}>{c.sidebar.lang}</div>
          <div className="sb-langrow">
            <button aria-pressed={lang==='es'} onClick={()=>setLang('es')}>ES</button>
            <button aria-pressed={lang==='en'} onClick={()=>setLang('en')}>EN</button>
          </div>
        </div>

        <div style={{
          fontFamily:'var(--font-mono)', fontSize: 9.5,
          color: 'var(--ink-faint)', letterSpacing:'.1em',
          paddingTop: 4, borderTop: '1px dashed var(--rule)',
          display:'flex', justifyContent:'space-between'
        }}>
          <span>v2026.5</span>
          <span>{meta.timezone}</span>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ lang, page }) {
  const c = window.CONTENT[lang];
  const navItem = c.nav.find(n => n.id === page);
  return (
    <div className="topbar">
      <div className="crumb">
        <span className="blink"/>{navItem?.crumb}
      </div>
      <div className="tb-right">
        <span className="label">{c.meta.cvFile}</span>
        <a className="dl-btn" href={'#'+c.meta.cvFile} download>
          <span className="arr">↓</span>{c.sidebar.download}
        </a>
      </div>
    </div>
  );
}

function App() {
  const [lang, setLang] = useS('es');
  const [page, setPage] = useS('home');
  const contentRef = useRef(null);

  // scroll to top on page change
  useE(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [page, lang]);

  // update <html lang> + title for accessibility / SEO niceties
  useE(() => {
    document.documentElement.lang = lang;
    const c = window.CONTENT[lang];
    document.title = `${c.meta.name} — ${c.meta.role}`;
  }, [lang]);

  const c = window.CONTENT[lang];
  const Page = PAGE_MAP[page];
  const slice = c[page];

  return (
    <div className="shell" data-screen-label={SCREEN_LABEL[page]}>
      <Sidebar lang={lang} setLang={setLang} page={page} setPage={setPage}/>
      <main className="main">
        <Topbar lang={lang} page={page}/>
        <div className="content" ref={contentRef}>
          <Page c={slice} meta={c.meta} onNav={setPage} lang={lang} key={page+lang}/>
          <Footer lang={lang}/>
        </div>
      </main>
    </div>
  );
}

function Footer({ lang }){
  const c = window.CONTENT[lang];
  return (
    <footer style={{
      maxWidth: 1100, margin: '0 auto', padding: '0 var(--gutter) 56px',
      display:'flex', justifyContent:'space-between', alignItems:'baseline',
      fontFamily:'var(--font-mono)', fontSize: 11,
      color: 'var(--ink-faint)', letterSpacing:'.05em',
      borderTop: '1px solid var(--rule)', paddingTop: 28, marginTop: 32,
    }}>
      <span>© {new Date().getFullYear()} · {c.meta.name}</span>
      <span>· {c.meta.location} ·</span>
      <span>{c.meta.email}</span>
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
