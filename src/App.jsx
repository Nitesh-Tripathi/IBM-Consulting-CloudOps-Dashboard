import React, { useState } from 'react';
import Overview from './components/Overview';
import Services from './components/Services';
import DevOps from './components/DevOps';
import Architecture from './components/Architecture';

const TABS = [
  { id: 'overview', label: 'OVERVIEW' },
  { id: 'services', label: 'SERVICES' },
  { id: 'devops', label: 'DEVOPS' },
  { id: 'architecture', label: 'ARCH' },
];

const PAGES = { overview: Overview, services: Services, devops: DevOps, architecture: Architecture };

export default function App() {
  const [active, setActive] = useState('overview');
  const Page = PAGES[active];

  return (
    <>
      <header style={{
        borderBottom: '1px solid var(--border)',
        padding: '14px 0',
        background: 'rgba(10,14,26,0.92)',
        backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--accent)', letterSpacing: 2 }}>
            CLOUD<span style={{ color: 'var(--muted)' }}>/</span>OPS
            <span style={{ color: 'var(--muted)', fontSize: 11, marginLeft: 10 }}>// IBM Consulting Demo</span>
          </div>

          <nav style={{ display: 'flex', gap: 4 }}>
            {TABS.map(t => (
              <button key={t.id} onClick={() => setActive(t.id)} style={{
                padding: '5px 13px', borderRadius: 4, cursor: 'pointer',
                fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: 1,
                border: `1px solid ${active === t.id ? 'var(--accent)' : 'transparent'}`,
                background: active === t.id ? 'rgba(0,212,255,0.08)' : 'none',
                color: active === t.id ? 'var(--accent)' : 'var(--muted)',
                transition: 'all 0.2s',
              }}>{t.label}</button>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--green)' }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', animation: 'pulse 2s infinite' }} />
            ALL SYSTEMS NOMINAL
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '32px 24px 60px' }}>
        <Page key={active} />
      </main>
    </>
  );
}
