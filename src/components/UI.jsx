import React from 'react';

export function Card({ children, className = '', style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: 20,
        position: 'relative',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
        ...style,
      }}
      className={`card ${className}`}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,212,255,0.35)'; if (onClick) e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none'; }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20,
      fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: 3,
      color: 'var(--muted)', textTransform: 'uppercase',
    }}>
      {children}
      <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
    </div>
  );
}

export function Badge({ children, variant = 'info' }) {
  const colors = {
    info: { border: 'var(--accent)', color: 'var(--accent)' },
    live: { border: 'var(--green)', color: 'var(--green)' },
    success: { background: 'rgba(34,197,94,0.1)', color: 'var(--green)' },
    warning: { background: 'rgba(245,158,11,0.1)', color: 'var(--yellow)' },
    failed: { background: 'rgba(239,68,68,0.1)', color: 'var(--red)' },
    running: { background: 'rgba(245,158,11,0.1)', color: 'var(--yellow)' },
    pending: { background: 'rgba(100,116,139,0.15)', color: 'var(--muted)' },
  };
  const s = colors[variant] || colors.info;
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: 10, padding: '2px 8px',
      borderRadius: variant === 'info' || variant === 'live' ? 20 : 3,
      border: s.border ? `1px solid ${s.border}` : 'none',
      ...s, display: 'inline-block',
    }}>
      {children}
    </span>
  );
}

export function StatusDot({ status, size = 8 }) {
  const colors = { healthy: 'var(--green)', warning: 'var(--yellow)', critical: 'var(--red)' };
  const anims = { warning: 'pulse-yellow 2s infinite', critical: 'pulse-red 1s infinite' };
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: colors[status] || 'var(--muted)',
      animation: anims[status] || 'none',
    }} />
  );
}

export function TechTag({ tech }) {
  const map = {
    java: { bg: 'rgba(239,68,68,0.1)', color: '#fca5a5' },
    node: { bg: 'rgba(34,197,94,0.1)', color: '#86efac' },
    python: { bg: 'rgba(250,204,21,0.1)', color: '#fde047' },
    go: { bg: 'rgba(0,212,255,0.1)', color: 'var(--accent)' },
    react: { bg: 'rgba(124,58,237,0.2)', color: '#c4b5fd' },
  };
  const s = map[tech] || { bg: 'rgba(100,116,139,0.15)', color: 'var(--muted)' };
  return (
    <span style={{
      fontSize: 10, padding: '2px 8px', borderRadius: 3,
      fontFamily: 'var(--font-mono)', letterSpacing: 0.5,
      background: s.bg, color: s.color,
    }}>
      {tech.toUpperCase()}
    </span>
  );
}

export function ProgressBar({ value, color = 'var(--accent)', style = {} }) {
  return (
    <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden', ...style }}>
      <div style={{
        height: '100%', borderRadius: 2,
        width: `${Math.min(100, value)}%`,
        background: color,
        transition: 'width 0.8s ease',
      }} />
    </div>
  );
}

export function StatCard({ label, value, sub, valueColor = 'var(--accent)', delta, deltaUp }) {
  return (
    <Card>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: 1, color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 12 }}>{label}</div>
      <div style={{ fontSize: 32, fontFamily: 'var(--font-mono)', fontWeight: 700, lineHeight: 1, marginBottom: 8, color: valueColor }}>
        {value}
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)' }}>
        {sub}
        {delta && (
          <span style={{
            fontSize: 11, fontFamily: 'var(--font-mono)', padding: '2px 6px', borderRadius: 3, marginLeft: 8,
            background: deltaUp ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            color: deltaUp ? 'var(--green)' : 'var(--red)',
          }}>{delta}</span>
        )}
      </div>
    </Card>
  );
}
