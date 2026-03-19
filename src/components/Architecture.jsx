import React, { useState } from 'react';
import { Card, SectionTitle } from './UI';
import { techStack, patterns } from '../data/mockData';

export default function Architecture() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="fade-up">
      <SectionTitle>TECH STACK & DESIGN PATTERNS</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 32 }}>
        {techStack.map((t, i) => (
          <Card key={i} onClick={() => setExpanded(expanded === i ? null : i)}
            style={{ cursor: 'pointer', borderColor: expanded === i ? t.color : 'var(--border)', transition: 'all 0.2s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>{t.icon}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: t.color }}>{t.layer}</span>
              <span style={{ marginLeft: 'auto', color: 'var(--muted)', fontSize: 14 }}>{expanded === i ? '▲' : '▼'}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7, marginBottom: expanded === i ? 14 : 0 }}>
              {expanded === i ? t.desc : t.desc.slice(0, 80) + '…'}
            </div>
            {expanded === i && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }} className="fade-up">
                {t.techs.map(tech => (
                  <span key={tech} style={{
                    fontSize: 11, fontFamily: 'var(--font-mono)', padding: '3px 10px',
                    border: '1px solid var(--border)', borderRadius: 4, color: 'var(--muted)',
                    transition: 'all 0.15s', cursor: 'default',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = t.color; e.currentTarget.style.color = t.color; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}
                  >{tech}</span>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>

      <SectionTitle>MICROSERVICES DESIGN PATTERNS</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
        {patterns.map((p, i) => (
          <Card key={i}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>{p.icon}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)' }}>{p.title}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.7 }}>{p.desc}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
