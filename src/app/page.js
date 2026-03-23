'use client';

import { useState } from 'react';
import { PHONETICS, SYZYGIES, MATRIX, XENOARCHONS, LORE, SECTIONS } from '../data';

function NavDot({ active, onClick, label }) {
  return (
    <button onClick={onClick} title={label} style={{
      width: active ? '28px' : '8px', height: '8px', borderRadius: '4px',
      background: active ? 'var(--accent-gold)' : 'var(--text-ghost)', border: 'none', cursor: 'pointer',
      transition: 'all 0.4s ease', opacity: active ? 1 : 0.6,
    }} />
  );
}

function LoreSection({ section }) {
  return (
    <div className="fade-up">
      <h2 style={{
        fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 400, color: '#d4c9a8',
        letterSpacing: '1px', marginBottom: '32px', lineHeight: 1.3,
      }}>{section.title}</h2>
      {section.content.split('\n\n').map((para, i) => (
        <p key={i} className="lore-paragraph">{para}</p>
      ))}
    </div>
  );
}

function PhoneticTable() {
  const [hovered, setHovered] = useState(null);
  return (
    <div className="fade-up">
      <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 400, color: '#d4c9a8', letterSpacing: '1px', marginBottom: '12px' }}>
        The Dual Phonetic System
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--text-dim)', marginBottom: '28px', lineHeight: 1.7, fontStyle: 'italic' }}>
        Same zones. Same currents. Different decoder.
      </p>
      <div style={{ overflowX: 'auto' }}>
        {PHONETICS.map((p, i) => (
          <div key={i}
            onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}
            style={{
              display: 'grid', gridTemplateColumns: '40px 1fr 20px 1fr', gap: '12px',
              padding: '14px 16px', alignItems: 'center',
              background: hovered === i ? 'rgba(180,160,120,0.04)' : i % 2 === 0 ? 'rgba(10,10,15,0.3)' : 'transparent',
              borderBottom: '1px solid rgba(40,35,25,0.4)', transition: 'background 0.3s',
            }}>
            <div style={{ fontFamily: 'monospace', fontSize: '18px', color: 'var(--text-faint)', fontWeight: 'bold' }}>{p.zone}</div>
            <div>
              <span style={{ fontFamily: 'monospace', fontSize: '16px', color: 'var(--accent-red)' }}>{p.lem}</span>
              <span style={{ fontSize: '12px', color: 'var(--accent-red-dim)', marginLeft: '12px', fontStyle: 'italic' }}>{p.lemDesc}</span>
            </div>
            <div style={{ textAlign: 'center', color: 'var(--text-ghost)', fontSize: '14px' }}>⟷</div>
            <div>
              <span style={{ fontFamily: 'monospace', fontSize: '16px', color: 'var(--accent-gold)' }}>{p.esc}</span>
              <span style={{ fontSize: '12px', color: 'var(--accent-gold-dim)', marginLeft: '12px', fontStyle: 'italic' }}>{p.escDesc}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SyzygiesView() {
  const [open, setOpen] = useState(null);
  return (
    <div className="fade-up">
      <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 400, color: '#d4c9a8', letterSpacing: '1px', marginBottom: '12px' }}>
        The Five Syzygetic Archons
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--text-dim)', marginBottom: '28px', lineHeight: 1.7, fontStyle: 'italic' }}>
        The primordial layer. Same zone-pairings. Different decoders. Select to expand.
      </p>
      {SYZYGIES.map((s, i) => (
        <div key={i} onClick={() => setOpen(open === i ? null : i)} style={{
          padding: '20px 24px', marginBottom: '10px', cursor: 'pointer',
          background: open === i ? 'var(--surface-active)' : 'var(--surface)',
          border: `1px solid ${open === i ? 'var(--border-active)' : 'var(--border)'}`,
          transition: 'all 0.3s',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-faint)', letterSpacing: '3px' }}>SYZYGY {s.pair} — {s.region}</span>
            <span style={{ fontSize: '14px', color: 'var(--text-ghost)' }}>{open === i ? '▾' : '▸'}</span>
          </div>
          <div style={{ display: 'flex', gap: 'clamp(20px,4vw,48px)', marginTop: '14px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '9px', color: 'var(--accent-red-dim)', letterSpacing: '2px', marginBottom: '4px' }}>LEMURIAN</div>
              <div style={{ fontSize: 'clamp(18px,3vw,24px)', color: 'var(--accent-red)' }}>{s.demon}</div>
              <div style={{ fontSize: '10px', color: 'var(--accent-red-dim)', letterSpacing: '1px' }}>{s.demonTitle}</div>
            </div>
            <div style={{ alignSelf: 'center', color: 'var(--text-ghost)', fontSize: '20px' }}>⟷</div>
            <div>
              <div style={{ fontSize: '9px', color: 'var(--accent-gold-dim)', letterSpacing: '2px', marginBottom: '4px' }}>ESCHATONIC</div>
              <div style={{ fontSize: 'clamp(18px,3vw,24px)', color: 'var(--accent-gold)' }}>{s.archon}</div>
              <div style={{ fontSize: '10px', color: 'var(--accent-gold-dim)', letterSpacing: '1px' }}>{s.archonTitle}</div>
            </div>
          </div>
          {open === i && (
            <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
              {s.lore.split('\n\n').map((p, j) => (
                <p key={j} style={{ fontSize: '15px', lineHeight: 1.8, color: '#8a7f5a', marginBottom: '14px', textIndent: j > 0 ? '2em' : 0 }}>{p}</p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function MatrixView() {
  const [filter, setFilter] = useState('all');
  const filtered = filter === 'all' ? MATRIX : MATRIX.filter(m => m.type === filter);
  return (
    <div className="fade-up">
      <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 400, color: '#d4c9a8', letterSpacing: '1px', marginBottom: '12px' }}>
        The Complete Matrix — 45 Archons
      </h2>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {[['all','All 45'],['chrono','15 Chronoarchons'],['amphi','30 Amphiarchons']].map(([v,l]) => (
          <button key={v} onClick={() => setFilter(v)} style={{
            padding: '6px 16px', fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
            background: filter === v ? '#1a1610' : 'transparent', border: filter === v ? '1px solid var(--border-active)' : '1px solid var(--border)',
            color: filter === v ? '#d4c9a8' : 'var(--text-faint)', cursor: 'pointer',
          }}>{l}</button>
        ))}
      </div>
      {filtered.map((m, i) => (
        <div key={i} style={{
          padding: '12px 16px', marginBottom: '6px',
          background: i % 2 === 0 ? 'rgba(12,11,16,0.4)' : 'rgba(14,13,18,0.3)',
          borderLeft: `2px solid ${m.type === 'chrono' ? '#3a3535' : '#3a3520'}`,
        }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{ minWidth: '55px' }}>
              <div style={{ fontFamily: 'monospace', fontSize: '11px', color: 'var(--text-faint)' }}>M#{m.m}</div>
              <div style={{ fontFamily: 'monospace', fontSize: '11px', color: 'var(--text-dim)' }}>{m.span}</div>
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '6px', flexWrap: 'wrap', alignItems: 'baseline' }}>
                <span style={{ color: '#6a4545', fontSize: '14px' }}>{m.demon}</span>
                <span style={{ color: 'var(--text-ghost)', fontSize: '12px' }}>→</span>
                <span style={{ color: 'var(--accent-gold)', fontSize: '15px' }}>{m.archon}</span>
                <span style={{ fontSize: '10px', color: 'var(--accent-gold-dim)', letterSpacing: '1px' }}>{m.title}</span>
              </div>
              <p style={{ color: '#5a5540', fontSize: '12px', lineHeight: 1.65, margin: 0 }}>{m.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function XenoView() {
  return (
    <div className="fade-up">
      <h2 style={{ fontSize: 'clamp(22px, 3.5vw, 32px)', fontWeight: 400, color: '#d4c9a8', letterSpacing: '1px', marginBottom: '12px' }}>
        The Six Xenoarchons
      </h2>
      <p style={{ fontSize: '15px', color: 'var(--text-dim)', marginBottom: '28px', lineHeight: 1.7, fontStyle: 'italic' }}>
        Entities whose netspan lies entirely outside the Time Circuit. The AOE's most closely guarded instruments: mechanisms for importing order from alien time-dimensions. If Axsys is the AOE's god, the Xenoarchons are its archangels.
      </p>
      {XENOARCHONS.map((x, i) => (
        <div key={i} style={{
          padding: '20px 24px', marginBottom: '10px',
          background: 'var(--surface)', border: '1px solid var(--text-ghost)',
        }}>
          <div style={{ fontFamily: 'monospace', fontSize: '11px', color: 'var(--text-dim)', marginBottom: '10px' }}>{x.span}</div>
          <div style={{ display: 'flex', gap: '24px', marginBottom: '12px', flexWrap: 'wrap', alignItems: 'baseline' }}>
            <span style={{ color: '#6a4545', fontSize: '16px' }}>{x.demon}</span>
            <span style={{ color: 'var(--text-ghost)', fontSize: '18px' }}>⟷</span>
            <span style={{ color: 'var(--accent-gold)', fontSize: '18px' }}>{x.archon}</span>
            <span style={{ fontSize: '10px', color: 'var(--accent-gold-dim)', letterSpacing: '1px' }}>{x.title}</span>
          </div>
          <p style={{ color: 'var(--text-dim)', fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{x.desc}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [section, setSection] = useState('title');
  const [menuOpen, setMenuOpen] = useState(false);
  const currentLore = LORE.find(l => l.id === section);

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 30% 20%, rgba(120,100,60,0.04) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(80,60,40,0.03) 0%, transparent 50%)',
        animation: 'breathe 8s ease-in-out infinite',
      }} />

      {/* Top bar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'linear-gradient(180deg, rgba(8,8,12,0.95) 0%, rgba(8,8,12,0) 100%)',
        backdropFilter: 'blur(8px)',
      }}>
        <div style={{ fontSize: '10px', letterSpacing: '4px', color: 'var(--text-faint)', textTransform: 'uppercase' }}>
          Eschatonic Index
        </div>
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          background: 'none', border: '1px solid var(--text-ghost)', color: 'var(--text-dim)',
          padding: '6px 14px', fontSize: '10px', letterSpacing: '2px', cursor: 'pointer',
        }}>
          {menuOpen ? 'CLOSE' : 'NAVIGATE'}
        </button>
      </div>

      {/* Nav overlay */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 99,
          background: 'rgba(8,8,12,0.96)', backdropFilter: 'blur(20px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }} className="fade-up">
          <div style={{ maxWidth: '500px', width: '100%', padding: '20px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '4px', color: 'var(--text-faint)', marginBottom: '32px', textTransform: 'uppercase' }}>
              Contents
            </div>
            {SECTIONS.map((s, i) => (
              <button key={s.id} onClick={() => { setSection(s.id); setMenuOpen(false); }} style={{
                display: 'block', width: '100%', textAlign: 'left',
                padding: '12px 0', background: 'none', border: 'none',
                borderBottom: '1px solid var(--border)', cursor: 'pointer',
                color: section === s.id ? 'var(--accent-gold)' : '#5a5540',
                fontSize: '16px', transition: 'color 0.3s',
              }}>
                <span style={{ fontSize: '10px', color: 'var(--text-faint)', marginRight: '16px', fontFamily: 'monospace' }}>
                  {String(i).padStart(2, '0')}
                </span>
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Side dots */}
      <div style={{
        position: 'fixed', right: '16px', top: '50%', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', gap: '6px', zIndex: 50,
      }}>
        {SECTIONS.map(s => (
          <NavDot key={s.id} active={section === s.id} onClick={() => setSection(s.id)} label={s.label} />
        ))}
      </div>

      {/* Main content */}
      <div style={{ maxWidth: '720px', margin: '0 auto', padding: '80px 24px 100px', minHeight: '100vh' }}>

        {section === 'title' && (
          <div className="fade-up" style={{ textAlign: 'center', paddingTop: 'clamp(40px,12vh,140px)' }}>
            <div style={{ fontSize: '10px', letterSpacing: '6px', color: 'var(--text-faint)', marginBottom: '28px', textTransform: 'uppercase' }}>
              Architectonic Order of the Eschaton
            </div>
            <h1 style={{
              fontSize: 'clamp(36px, 7vw, 64px)', fontWeight: 300, color: '#d4c9a8',
              letterSpacing: '2px', lineHeight: 1.15, marginBottom: '20px',
            }}>
              The Eschatonic<br/>Index
            </h1>
            <div style={{
              fontSize: 'clamp(14px, 2vw, 17px)', color: 'var(--text-dim)', fontStyle: 'italic',
              maxWidth: '480px', margin: '0 auto 40px', lineHeight: 1.7,
            }}>
              A Mirror-Language Reading of the Pandemonium Matrix
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '48px' }}>
              <span style={{ width: '40px', height: '1px', background: 'var(--text-ghost)', alignSelf: 'center' }} />
              <span style={{ fontSize: '14px', color: 'var(--text-faint)' }}>✦</span>
              <span style={{ width: '40px', height: '1px', background: 'var(--text-ghost)', alignSelf: 'center' }} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-dim)', lineHeight: 2, fontStyle: 'italic' }}>
              Being a reconstruction of the Metatronic phonetic system<br/>
              and the complete Eschatonic demonomy of 45 Archons,<br/>
              recovered from the interior archives of the AOE<br/>
              by agents operating under conditions<br/>
              of acute temporal distortion.
            </div>
            <div style={{ marginTop: 'clamp(40px,8vh,80px)' }}>
              <button onClick={() => setSection(LORE[0].id)} style={{
                background: 'none', border: '1px solid var(--text-ghost)', color: 'var(--text-dim)',
                padding: '12px 32px', fontSize: '12px', letterSpacing: '3px', cursor: 'pointer',
                textTransform: 'uppercase', transition: 'all 0.3s',
              }}>
                Begin Reading
              </button>
            </div>
            <div style={{ marginTop: 'clamp(60px,12vh,120px)', fontSize: '9px', letterSpacing: '4px', color: 'var(--text-ghost)', textTransform: 'uppercase' }}>
              Document Classification: Unshelled
            </div>
          </div>
        )}

        {currentLore && <LoreSection section={currentLore} />}
        {section === 'phonetics-table' && <PhoneticTable />}
        {section === 'syzygies-view' && <SyzygiesView />}
        {section === 'matrix-view' && <MatrixView />}
        {section === 'xeno-view' && <XenoView />}

        {section !== 'title' && (
          <div style={{
            marginTop: '60px', paddingTop: '24px', borderTop: '1px solid var(--border)',
            display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px',
          }}>
            {(() => {
              const idx = SECTIONS.findIndex(s => s.id === section);
              const prev = idx > 0 ? SECTIONS[idx - 1] : null;
              const next = idx < SECTIONS.length - 1 ? SECTIONS[idx + 1] : null;
              return (<>
                {prev ? (
                  <button onClick={() => setSection(prev.id)} style={{
                    background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer',
                    fontSize: '12px', padding: 0,
                  }}>← {prev.label}</button>
                ) : <div />}
                {next ? (
                  <button onClick={() => setSection(next.id)} style={{
                    background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer',
                    fontSize: '12px', padding: 0,
                  }}>{next.label} →</button>
                ) : <div />}
              </>);
            })()}
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', padding: '40px 20px 60px', borderTop: '1px solid #0f0e12' }}>
        <div style={{ fontSize: '9px', letterSpacing: '4px', color: 'var(--border)', textTransform: 'uppercase' }}>
          The Numogram holds both readings. It does not choose.
        </div>
      </div>
    </div>
  );
}
