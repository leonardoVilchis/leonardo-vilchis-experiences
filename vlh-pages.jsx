// vlh-pages.jsx — Page components. All consume CONTENT[lang].
// Each page exports a top-level component that takes { c, lang } where c is
// the content slice for that page in the current language.

const { useState, useEffect, useMemo } = React;

// ── shared bits ──────────────────────────────────────────────────────────

const Kicker = ({ children }) => (
  <div className="kicker">{children}</div>
);

const Photo = ({ size = 'lg', tilt = 0, caption }) => {
  const dims = size === 'lg'
    ? { w: 320, h: 400 }
    : size === 'md' ? { w: 220, h: 280 } : { w: 120, h: 150 };
  return (
    <figure style={{
      margin: 0, position: 'relative',
      transform: tilt ? `rotate(${tilt}deg)` : 'none',
    }}>
      <div style={{
        width: dims.w, height: dims.h,
        background:
          'linear-gradient(135deg, var(--paper-3), var(--paper-2))',
        border: '1px solid var(--rule)',
        borderRadius: 4,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 1px 0 rgba(26,22,18,.06), 0 12px 30px -16px rgba(26,22,18,.18)',
      }}>
        {/* striped placeholder + label */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage:
            'repeating-linear-gradient(135deg, transparent 0 12px, rgba(26,22,18,.045) 12px 13px)',
        }}/>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: 6,
          fontFamily: 'var(--font-mono)', fontSize: 10,
          color: 'var(--ink-faint)', letterSpacing: '.14em',
        }}>
          <div style={{
            width: 36, height: 36, border: '1px solid var(--ink-faint)',
            borderRadius: '50%', display:'flex', alignItems:'center',
            justifyContent:'center', fontFamily:'var(--font-serif)',
            fontStyle:'italic', fontSize: 16, color: 'var(--ink-soft)',
          }}>JLV</div>
          <div>FIG. — RETRATO</div>
          <div style={{opacity:.5}}>drop image here</div>
        </div>
      </div>
      {caption && (
        <figcaption style={{
          fontFamily: 'var(--font-mono)', fontSize: 10,
          color: 'var(--ink-faint)', marginTop: 8, textAlign: 'right',
          letterSpacing: '.1em',
        }}>{caption}</figcaption>
      )}
    </figure>
  );
};

const Stack = ({ items, accentFirst }) => (
  <div style={{display:'flex', gap:6, flexWrap:'wrap'}}>
    {items.map((t,i) => (
      <span key={t} className={`chip ${accentFirst && i===0 ? 'hot':''}`}>{t}</span>
    ))}
  </div>
);

// ── 01 · HOME ────────────────────────────────────────────────────────────

const HomePage = ({ c, meta, onNav }) => (
  <div className="page page-enter">
    <Kicker>{c.kicker}</Kicker>
    <h1 className="h1" style={{marginTop: 14}}>
      {c.h1a} <span className="acc">{c.h1b}</span><br/>
      <em>{c.h1c}</em> <span className="underline-acc">{c.h1d}</span>
    </h1>
    <p className="lead" style={{maxWidth:'62ch'}}>{c.sub}</p>

    <div style={{display:'flex', gap:12, marginTop:28, flexWrap:'wrap'}}>
      <a href={'#'+meta.cvFile} className="dl-btn" style={{padding:'10px 18px'}}>
        ↓ {c.cta.primary}
      </a>
      <button className="dl-btn" onClick={()=>onNav('contact')} style={{
        padding:'10px 18px', background:'transparent', color:'var(--ink)',
        border:'1px solid var(--ink)'
      }}>{c.cta.secondary}</button>
    </div>

    {/* stats row */}
    <div style={{
      display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 18,
      marginTop: 56,
    }} className="stagger">
      {c.stats.map(s => (
        <div key={s.k} className="card">
          <div className="label">{s.k}</div>
          <div className="h2" style={{
            fontSize: 56, marginTop: 4, lineHeight: 1, letterSpacing:'-.03em'
          }}>{s.n}</div>
          <div className="body" style={{
            fontSize: 14, marginTop: 8, color:'var(--ink-soft)'
          }}>{s.v}</div>
        </div>
      ))}
    </div>

    {/* now + highlights */}
    <div style={{
      display:'grid', gridTemplateColumns:'1.1fr 1fr', gap: 24, marginTop: 28,
    }}>
      <div className="card tinted" style={{padding: 26}}>
        <div className="label" style={{color:'var(--accent-deep)'}}>● {c.now.kicker}</div>
        <div className="h2" style={{fontSize: 32, marginTop: 10, lineHeight: 1.04}}>
          {c.now.role}
        </div>
        <div className="body" style={{
          fontFamily:'var(--font-sans)', fontSize: 14, marginTop: 4,
          color: 'var(--ink-soft)'
        }}>
          @ {c.now.co}&nbsp;&nbsp;·&nbsp;&nbsp;
          <span style={{fontFamily:'var(--font-mono)', fontSize: 11, letterSpacing:'.04em'}}>
            {c.now.since}
          </span>
        </div>
        <p className="body" style={{marginTop: 14, fontSize: 15}}>
          {c.now.blurb}
        </p>
      </div>

      <div>
        <div className="label" style={{marginBottom: 12}}>— {c.highlights.kicker}</div>
        <div style={{display:'flex', flexDirection:'column'}}>
          {c.highlights.items.map((h,i) => (
            <div key={i} style={{
              padding: '14px 0',
              borderTop: '1px solid var(--rule)',
              borderBottom: i === c.highlights.items.length-1 ? '1px solid var(--rule)' : 'none',
              display: 'grid',
              gridTemplateColumns: '54px 1fr auto',
              gap: 12, alignItems: 'baseline',
            }}>
              <span className="pill soft" style={{fontSize: 9, padding:'2px 7px'}}>{h.k}</span>
              <span style={{
                fontFamily:'var(--font-news)', fontSize: 15, lineHeight: 1.4,
                color: 'var(--ink)'
              }}>{h.t}</span>
              <span className="label" style={{whiteSpace:'nowrap'}}>{h.m}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ── 02 · ABOUT ───────────────────────────────────────────────────────────

const AboutPage = ({ c }) => (
  <div className="page page-enter">
    <div className="about-grid">
      <div>
        <Kicker>{c.kicker}</Kicker>
        <h1 className="h1" style={{fontSize: 'clamp(48px, 6vw, 86px)'}}>
          {c.h1a} <em>{c.h1b}</em><span className="acc">.</span>
        </h1>
        <p className="lead" style={{
          fontFamily:'var(--font-serif)', fontStyle:'italic',
          fontSize: 22, lineHeight: 1.35, color: 'var(--ink)',
          marginTop: 24, maxWidth: '52ch',
        }}>
          {c.lead}
        </p>
        <div style={{marginTop: 26, display:'flex', flexDirection:'column', gap: 16}}>
          {c.paras.map((p,i) => (
            <p key={i} className="body">{p}</p>
          ))}
        </div>
      </div>
      <div className="about-photo">
        <Photo size="lg" caption="fig. 01 — retrato"/>
      </div>
    </div>

    <div className="rule" style={{marginTop: 56}}/>

    <div className="label" style={{marginBottom: 18}}>— {c.principles.kicker}</div>
    <div className="two-col stagger" style={{gap: 24}}>
      {c.principles.items.map(p => (
        <div key={p.n} style={{
          paddingTop: 18, borderTop: '1px solid var(--rule)'
        }}>
          <div style={{
            display:'flex', alignItems:'baseline', gap: 14, marginBottom: 8,
          }}>
            <span style={{
              fontFamily:'var(--font-mono)', fontSize: 11,
              color:'var(--accent)', letterSpacing:'.08em'
            }}>§ {p.n}</span>
            <span style={{
              fontFamily:'var(--font-serif)', fontSize: 24, lineHeight: 1.1,
            }}>{p.t}</span>
          </div>
          <p className="body" style={{fontSize: 15}}>{p.b}</p>
        </div>
      ))}
    </div>
  </div>
);

// ── 03 · WORK / EXPERIENCE ───────────────────────────────────────────────

const WorkPage = ({ c }) => (
  <div className="page page-enter">
    <Kicker>{c.kicker}</Kicker>
    <h1 className="h1">{c.h1.split(',')[0]}<span className="acc">,</span><br/>
      <em>{c.h1.split(',')[1]}</em>
    </h1>
    <p className="lead">{c.sub}</p>

    <div style={{
      position:'relative', marginTop: 56, paddingLeft: 140,
    }}>
      {/* timeline rail */}
      <div style={{
        position:'absolute', left: 115, top: 8, bottom: 8,
        width: 1, background: 'var(--rule)',
      }}/>
      <div className="stagger" style={{display:'flex', flexDirection:'column', gap: 8}}>
        {c.jobs.map((j, i) => (
          <article key={i} style={{
            position:'relative', padding: '22px 0 26px',
            borderBottom: i < c.jobs.length-1 ? '1px solid var(--rule)' : 'none',
          }}>
            {/* dot */}
            <div style={{
              position: 'absolute',
              left: -32, top: 28,
              width: 14, height: 14, borderRadius: '50%',
              background: j.cur ? 'var(--accent)' : 'var(--paper)',
              border: '1.5px solid ' + (j.cur ? 'var(--accent)' : 'var(--ink)'),
              boxShadow: j.cur ? '0 0 0 4px var(--paper), 0 0 0 5px var(--accent-soft)' : 'none',
            }}/>
            {/* year */}
            <div style={{
              position: 'absolute', left: -140, top: 26, width: 100,
              fontFamily: 'var(--font-mono)', fontSize: 11,
              color: 'var(--ink-soft)', letterSpacing: '.04em',
            }}>{j.year}</div>

            <header style={{
              display:'flex', alignItems:'baseline', justifyContent:'space-between',
              gap: 14, flexWrap: 'wrap'
            }}>
              <div style={{
                fontFamily: 'var(--font-serif)', fontSize: 30,
                lineHeight: 1.05, letterSpacing: '-.01em',
              }}>
                {j.role}
              </div>
              {j.cur && <span className="pill accent" style={{fontSize: 9}}>● {c.kicker.includes('PRESENTE') ? 'AHORA' : 'NOW'}</span>}
            </header>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 11,
              color: 'var(--ink-soft)', letterSpacing: '.06em',
              marginTop: 6, textTransform: 'uppercase',
            }}>@ {j.co}</div>

            <ul style={{
              fontFamily: 'var(--font-news)', fontSize: 15.5,
              color: 'var(--ink-soft)', marginTop: 14,
              paddingLeft: 0, listStyle: 'none', display:'flex',
              flexDirection:'column', gap: 4, maxWidth: '64ch',
            }}>
              {j.bullets.map((b,k) => (
                <li key={k} style={{
                  position:'relative', paddingLeft: 18, lineHeight: 1.5,
                }}>
                  <span style={{
                    position:'absolute', left: 0, top: 10,
                    width: 6, height: 1, background: 'var(--ink-ghost)'
                  }}/>
                  {b}
                </li>
              ))}
            </ul>

            {j.key && (
              <div style={{
                marginTop: 16, padding: '14px 18px',
                background: 'var(--paper-2)',
                borderLeft: '2px solid var(--accent)',
                borderRadius: '0 4px 4px 0',
                maxWidth: '72ch',
              }}>
                <div className="label" style={{color:'var(--accent-deep)'}}>★ {j.keyLabel}</div>
                <div style={{
                  fontFamily:'var(--font-serif)', fontStyle:'italic',
                  fontSize: 17, lineHeight: 1.4, marginTop: 6,
                  color: 'var(--ink)',
                }}>
                  {j.key}
                </div>
              </div>
            )}

            <div style={{marginTop: 16}}>
              <Stack items={j.stack} accentFirst={j.cur}/>
            </div>
          </article>
        ))}
      </div>
    </div>
  </div>
);

// ── 04 · PROJECTS ────────────────────────────────────────────────────────

const ProjectsPage = ({ c }) => {
  const [filter, setFilter] = useState(c.filters[0]);
  const items = filter === c.filters[0]
    ? c.items
    : c.items.filter(p => p.tag.toLowerCase().includes(filter.toLowerCase().replace('e-commerce','commerce')));

  return (
    <div className="page page-enter">
      <Kicker>{c.kicker}</Kicker>
      <h1 className="h1">{c.h1}</h1>
      <p className="lead">{c.sub}</p>

      <div style={{display:'flex', gap:6, marginTop: 36, flexWrap:'wrap'}}>
        {c.filters.map(f => (
          <button key={f} onClick={()=>setFilter(f)} className="pill"
            style={{
              cursor:'pointer',
              background: f===filter ? 'var(--ink)' : 'var(--paper)',
              color: f===filter ? 'var(--paper)' : 'var(--ink-soft)',
              borderColor: f===filter ? 'var(--ink)' : 'var(--rule)',
              padding: '5px 11px',
            }}>{f}</button>
        ))}
      </div>

      <div style={{
        display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 20,
        marginTop: 28
      }} className="stagger">
        {items.map((p,i) => (
          <article key={i} className="card" style={{padding: 0, overflow:'hidden'}}>
            {/* thumbnail */}
            <div style={{
              height: 200,
              background:
                'repeating-linear-gradient(135deg, var(--paper-3) 0 14px, var(--paper-2) 14px 15px)',
              borderBottom: '1px solid var(--rule)',
              display:'flex', alignItems:'center', justifyContent:'center',
              position:'relative',
            }}>
              <div style={{
                fontFamily:'var(--font-serif)', fontStyle:'italic',
                fontSize: 40, color: 'var(--ink-ghost)',
                letterSpacing:'-.02em',
              }}>
                {String(i+1).padStart(2,'0')}
              </div>
              <span className="pill soft" style={{
                position:'absolute', top: 12, left: 12, fontSize: 9
              }}>{p.tag}</span>
              <span className="label" style={{
                position:'absolute', bottom: 10, right: 14,
              }}>{p.year}</span>
            </div>
            <div style={{padding: '18px 20px 20px'}}>
              <h3 style={{
                fontFamily:'var(--font-serif)', fontSize: 22,
                lineHeight: 1.15, letterSpacing:'-.01em', fontWeight: 400,
              }}>{p.name}</h3>
              <p className="body" style={{
                fontSize: 14.5, marginTop: 8, color:'var(--ink-soft)'
              }}>{p.blurb}</p>
              <div style={{marginTop: 14}}>
                <Stack items={p.stack}/>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

// ── 05 · EDUCATION ───────────────────────────────────────────────────────

const EduPage = ({ c }) => (
  <div className="page page-enter">
    <Kicker>{c.kicker}</Kicker>
    <h1 className="h1">{c.h1}</h1>

    <div style={{
      display:'grid', gridTemplateColumns:'1.3fr 1fr', gap: 40,
      marginTop: 48,
    }}>
      <div>
        <div className="card" style={{padding: 26}}>
          <div className="label">— DEGREE</div>
          <h2 style={{
            fontFamily:'var(--font-serif)', fontSize: 34,
            lineHeight: 1.05, marginTop: 8, fontWeight: 400,
            letterSpacing:'-.01em',
          }}>{c.degree.title}</h2>
          <div style={{
            fontFamily:'var(--font-mono)', fontSize: 12,
            color: 'var(--ink-soft)', letterSpacing:'.04em', marginTop: 8,
          }}>{c.degree.school}</div>
        </div>
        <div style={{marginTop: 18, padding: '16px 20px',
          borderTop:'1px solid var(--rule)', display:'flex',
          justifyContent:'space-between', alignItems:'baseline'}}>
          <div>
            <div className="label">— DIPLOMA</div>
            <div style={{
              fontFamily:'var(--font-serif)', fontSize: 20, marginTop: 4,
            }}>{c.diploma.title}</div>
          </div>
          <span className="chip">Linux</span>
        </div>
      </div>

      <div>
        <div className="label" style={{marginBottom: 14}}>— {c.idiomas.kicker}</div>
        <div style={{display:'flex', flexDirection:'column', gap: 20}}>
          {c.idiomas.items.map((i, k) => (
            <div key={i.l}>
              <div style={{
                display:'flex', justifyContent:'space-between', alignItems:'baseline'
              }}>
                <span style={{
                  fontFamily:'var(--font-serif)', fontSize: 22
                }}>{i.l}</span>
                <span style={{
                  fontFamily:'var(--font-mono)', fontSize: 11,
                  color:'var(--ink-soft)', letterSpacing:'.05em'
                }}>{i.lv}</span>
              </div>
              <div style={{
                height: 6, background: 'var(--paper-3)',
                marginTop: 8, borderRadius: 99, overflow:'hidden',
                border: '1px solid var(--rule)',
              }}>
                <div style={{
                  width: i.pct+'%', height:'100%',
                  background: k===0 ? 'var(--ink)' : 'var(--accent)',
                  transition: 'width .8s cubic-bezier(.2,.7,.2,1) .2s',
                }}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ── 06 · CERTIFICATIONS / AWARDS ─────────────────────────────────────────

const AwardsPage = ({ c }) => (
  <div className="page page-enter">
    <Kicker>{c.kicker}</Kicker>
    <h1 className="h1">{c.h1}</h1>
    <p className="lead">{c.sub}</p>

    <div style={{
      display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 18,
      marginTop: 40,
    }} className="stagger">
      {c.items.map((it, i) => (
        <div key={i} className="card" style={{padding: 20, position:'relative'}}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            border: '1px solid var(--ink)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:'var(--font-serif)', fontStyle:'italic',
            fontSize: 16, color:'var(--ink)',
            background: 'var(--paper-2)',
          }}>★</div>
          <div className="pill soft" style={{
            position:'absolute', top: 18, right: 16, fontSize: 9
          }}>{it.tag}</div>
          <div style={{
            fontFamily:'var(--font-serif)', fontSize: 19, lineHeight: 1.2,
            marginTop: 18, letterSpacing:'-.005em',
          }}>{it.name}</div>
          <div style={{
            fontFamily:'var(--font-mono)', fontSize: 11,
            color:'var(--ink-soft)', marginTop: 8, letterSpacing:'.04em',
          }}>{it.issuer}</div>
        </div>
      ))}
    </div>

    <div className="rule" style={{marginTop: 48}}/>

    <div className="label">— {c.strengths.kicker}</div>
    <div style={{
      display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 0,
      marginTop: 14, borderTop:'1px solid var(--rule)',
    }}>
      {c.strengths.items.map((s,i) => (
        <div key={i} style={{
          padding: '16px 4px',
          borderBottom: '1px solid var(--rule)',
          borderRight: i%2===0 ? '1px solid var(--rule)' : 'none',
          paddingLeft: i%2===0 ? 4 : 22,
          display:'flex', gap: 16, alignItems:'baseline',
        }}>
          <span style={{
            fontFamily:'var(--font-mono)', fontSize: 11,
            color:'var(--accent)', letterSpacing:'.06em',
          }}>§ {String(i+1).padStart(2,'0')}</span>
          <span style={{
            fontFamily:'var(--font-serif)', fontSize: 20,
          }}>{s}</span>
        </div>
      ))}
    </div>
  </div>
);

// ── 07 · WRITING ─────────────────────────────────────────────────────────

const WritingPage = ({ c }) => (
  <div className="page page-enter">
    <Kicker>{c.kicker}</Kicker>
    <h1 className="h1">{c.h1}</h1>
    <p className="lead">{c.sub}</p>

    <div style={{marginTop: 48}} className="stagger">
      {c.drafts.map((d,i) => (
        <article key={i} style={{
          display:'grid',
          gridTemplateColumns:'auto 1fr auto auto',
          gap: 24, alignItems:'baseline',
          padding: '22px 0',
          borderTop:'1px solid var(--rule)',
          borderBottom: i===c.drafts.length-1 ? '1px solid var(--rule)' : 'none',
          cursor: 'pointer', transition: 'padding .18s ease',
        }}
          onMouseEnter={e => e.currentTarget.style.paddingLeft = '8px'}
          onMouseLeave={e => e.currentTarget.style.paddingLeft = '0'}
        >
          <span style={{
            fontFamily:'var(--font-mono)', fontSize: 11,
            color:'var(--ink-faint)', letterSpacing:'.08em',
            minWidth: 100,
          }}>{String(i+1).padStart(2,'0')} · {d.d}</span>
          <h3 style={{
            fontFamily:'var(--font-serif)', fontSize: 26,
            lineHeight: 1.2, fontWeight: 400, letterSpacing:'-.01em',
          }}>{d.t}</h3>
          <span className="pill" style={{fontSize: 9}}>{d.tag}</span>
          <span style={{
            fontFamily:'var(--font-mono)', fontSize: 14, color: 'var(--accent)',
          }}>→</span>
        </article>
      ))}
    </div>
  </div>
);

// ── 08 · CONTACT ─────────────────────────────────────────────────────────

const ContactPage = ({ c, meta }) => (
  <div className="page page-enter">
    <Kicker>{c.kicker}</Kicker>
    <div className="contact-grid" style={{marginTop: 18}}>
      <div>
        <h1 className="h1" style={{fontSize:'clamp(56px, 7vw, 100px)', lineHeight:.9}}>
          {c.h1a}<br/><em>{c.h1b}</em>
        </h1>
        <p className="lead" style={{maxWidth:'48ch'}}>{c.sub}</p>

        <form style={{marginTop: 36}} onSubmit={e => e.preventDefault()}>
          <div className="label" style={{marginBottom: 12}}>— {c.formTitle}</div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 12}}>
            <Field label={c.fields.name}/>
            <Field label={c.fields.email}/>
          </div>
          <div style={{marginTop: 12}}>
            <Field label={c.fields.subject}/>
          </div>
          <div style={{marginTop: 12}}>
            <Field label={c.fields.message} multiline/>
          </div>
          <button type="submit" className="dl-btn" style={{
            marginTop: 18, padding: '11px 22px',
          }}>{c.submit} →</button>
        </form>
      </div>

      <aside>
        <div className="card tinted" style={{padding: 26}}>
          <div className="label" style={{marginBottom: 16}}>— {c.directTitle}</div>
          <div style={{
            display:'grid', gridTemplateColumns:'auto 1fr', gap: '14px 18px',
            alignItems: 'baseline',
          }}>
            {c.direct.map(d => (
              <React.Fragment key={d.k}>
                <span className="label" style={{whiteSpace:'nowrap'}}>{d.k}</span>
                <a href={d.href} style={{
                  fontFamily:'var(--font-mono)', fontSize: 13,
                  color:'var(--ink)', borderBottom:'1px solid var(--rule)',
                  paddingBottom: 2, transition: 'color .14s, border-color .14s',
                  wordBreak: 'break-word', overflowWrap: 'anywhere',
                  minWidth: 0,
                }}
                  onMouseEnter={e => { e.currentTarget.style.color='var(--accent)'; e.currentTarget.style.borderColor='var(--accent)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color='var(--ink)'; e.currentTarget.style.borderColor='var(--rule)'; }}
                >{d.v}</a>
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{
          marginTop: 16, padding: '18px 22px',
          background: 'var(--accent-soft)',
          borderRadius: 8,
          fontFamily:'var(--font-serif)', fontStyle:'italic',
          fontSize: 18, color: 'var(--accent-deep)',
          lineHeight: 1.35,
        }}>{c.ps}</div>
      </aside>
    </div>
  </div>
);

const Field = ({ label, multiline }) => {
  const [focus, setFocus] = useState(false);
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <label style={{display:'block'}}>
      <div className="label" style={{
        marginBottom: 6, color: focus ? 'var(--accent)' : 'var(--ink-faint)',
        transition:'color .14s',
      }}>{label}</div>
      <Tag
        onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}
        rows={multiline ? 4 : undefined}
        style={{
          width:'100%', padding:'10px 12px',
          background:'var(--paper)',
          border:'1px solid ' + (focus ? 'var(--ink)' : 'var(--rule)'),
          borderRadius: 4,
          fontFamily: 'var(--font-sans)', fontSize: 14,
          color: 'var(--ink)',
          outline: 'none', resize: multiline ? 'vertical' : 'none',
          transition:'border-color .14s, box-shadow .14s',
          boxShadow: focus ? '0 0 0 3px var(--accent-soft)' : 'none',
        }}/>
    </label>
  );
};

Object.assign(window, {
  HomePage, AboutPage, WorkPage, ProjectsPage,
  EduPage, AwardsPage, WritingPage, ContactPage,
});
