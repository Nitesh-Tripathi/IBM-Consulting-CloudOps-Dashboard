import React, { useRef, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Card, SectionTitle, StatCard, StatusDot, TechTag, ProgressBar } from './UI';
import { services, requestHistory, regions } from '../data/mockData';
import { useLiveMetrics } from '../hooks/useLiveMetrics';

const LOG_COLORS = { ok: '#22c55e', warn: '#f59e0b', error: '#ef4444', info: '#00d4ff' };

function Topology() {
  const canvasRef = useRef(null);
  const nodes = [
    { id: 'gw', label: 'API Gateway', icon: '🌐', cls: 'gateway', xPct: 0.47, y: 18 },
    { id: 'auth', label: 'auth-svc', icon: '🔐', cls: 'service', xPct: 0.10, y: 110 },
    { id: 'user', label: 'user-svc', icon: '👤', cls: 'service', xPct: 0.33, y: 110 },
    { id: 'order', label: 'order-svc', icon: '📦', cls: 'service', xPct: 0.56, y: 110 },
    { id: 'pay', label: 'payment-svc', icon: '💳', cls: 'service', xPct: 0.78, y: 110 },
    { id: 'mongo', label: 'MongoDB', icon: '🍃', cls: 'db', xPct: 0.15, y: 215 },
    { id: 'pg', label: 'PostgreSQL', icon: '🐘', cls: 'db', xPct: 0.44, y: 215 },
    { id: 'redis', label: 'Redis', icon: '⚡', cls: 'db', xPct: 0.75, y: 215 },
  ];
  const edges = [
    ['gw','auth'],['gw','user'],['gw','order'],['gw','pay'],
    ['auth','mongo'],['user','pg'],['order','pg'],['pay','redis'],
  ];

  return (
    <div ref={canvasRef} style={{ position: 'relative', height: 290, width: '100%' }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        {edges.map(([a, b], i) => {
          const na = nodes.find(n => n.id === a);
          const nb = nodes.find(n => n.id === b);
          return (
            <line key={i}
              x1={`${na.xPct * 100 + 4.5}%`} y1={na.y + 28}
              x2={`${nb.xPct * 100 + 4.5}%`} y2={nb.y}
              stroke="rgba(0,212,255,0.2)" strokeWidth={1.5}
              strokeDasharray="6 4"
              style={{ animation: 'flow-line 3s linear infinite' }}
            />
          );
        })}
      </svg>
      {nodes.map(n => (
        <div key={n.id} style={{
          position: 'absolute', left: `${n.xPct * 100}%`, top: n.y,
          background: 'var(--surface2)', border: `1px solid ${n.cls === 'gateway' ? 'var(--accent)' : n.cls === 'db' ? 'rgba(124,58,237,0.5)' : 'var(--border)'}`,
          borderRadius: 8, padding: '6px 10px', fontFamily: 'var(--font-mono)',
          fontSize: 10, textAlign: 'center', cursor: 'pointer', whiteSpace: 'nowrap',
          color: n.cls === 'gateway' ? 'var(--accent)' : n.cls === 'db' ? '#c4b5fd' : 'var(--text)',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 0 16px rgba(0,212,255,0.18)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <div style={{ fontSize: 16, marginBottom: 3 }}>{n.icon}</div>
          <div>{n.label}</div>
        </div>
      ))}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
      <div style={{ color: 'var(--muted)', marginBottom: 4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color }}>{p.name}: {p.value.toLocaleString()}</div>
      ))}
    </div>
  );
};

export default function Overview() {
  const { rps, latency, logs } = useLiveMetrics();
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [logs]);

  const healthy = services.filter(s => s.status === 'healthy').length;

  return (
    <div className="fade-up">
      <SectionTitle>SYSTEM OVERVIEW</SectionTitle>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard label="Services Online" value={healthy} valueColor="var(--green)"
          sub={`of ${services.length} total`} delta="+1 today" deltaUp />
        <StatCard label="Avg Latency" value={`${latency}ms`} valueColor="var(--accent)"
          sub="P99: 142ms" delta="↓12ms" deltaUp />
        <StatCard label="Requests / sec" value={rps.toLocaleString()} valueColor="var(--accent)"
          sub="Today's peak: 4.1k" delta="+8.3%" deltaUp />
        <StatCard label="Incidents (24h)" value="1" valueColor="var(--yellow)"
          sub="auth-service degraded" delta="+1" deltaUp={false} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 16, marginBottom: 24 }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>SERVICE HEALTH</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--green)', border: '1px solid var(--green)', borderRadius: 20, padding: '2px 8px' }}>● LIVE</span>
          </div>
          {services.slice(0, 8).map(s => (
            <div key={s.id} style={{
              display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0',
              borderBottom: '1px solid var(--border)', cursor: 'pointer',
            }}>
              <StatusDot status={s.status} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, flex: 1 }}>{s.name}</span>
              <TechTag tech={s.tech} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', minWidth: 50, textAlign: 'right' }}>
                {s.latency > 0 ? `${s.latency}ms` : 'DOWN'}
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, minWidth: 55, textAlign: 'right',
                color: s.uptime > 99 ? 'var(--green)' : s.uptime > 95 ? 'var(--yellow)' : 'var(--red)',
              }}>{s.uptime.toFixed(2)}%</span>
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>MICROSERVICES TOPOLOGY</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent)', border: '1px solid var(--accent)', borderRadius: 20, padding: '2px 8px' }}>HYBRID CLOUD</span>
          </div>
          <Topology />
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 24 }}>
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>RESOURCE UTILIZATION</div>
          {[
            { label: 'CPU', val: 62, color: 'var(--accent)' },
            { label: 'Memory', val: 74, color: 'var(--yellow)' },
            { label: 'Storage', val: 38, color: 'var(--green)' },
            { label: 'Network I/O', val: 51, color: 'var(--accent2)' },
          ].map(m => (
            <div key={m.label} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span>{m.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--muted)' }}>{m.val}%</span>
              </div>
              <ProgressBar value={m.val} color={m.color} />
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>REQUEST VOLUME (12H)</div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={requestHistory} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,45,69,0.5)" />
              <XAxis dataKey="hour" tick={{ fontSize: 9, fill: '#64748b', fontFamily: 'Space Mono' }} />
              <YAxis tick={{ fontSize: 9, fill: '#64748b', fontFamily: 'Space Mono' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="requests" name="req/s" stroke="#00d4ff" strokeWidth={2} fill="url(#reqGrad)" />
              <Area type="monotone" dataKey="errors" name="errors" stroke="#ef4444" strokeWidth={1.5} fill="none" strokeDasharray="4 2" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>CLOUD REGIONS</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {regions.map(r => (
              <div key={r.name} style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 6, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ fontSize: 22 }}>{r.flag}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{r.provider}</div>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: r.color }}>{r.latency}ms</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <SectionTitle>LIVE SYSTEM LOGS</SectionTitle>
      <div ref={logRef} style={{
        background: '#050810', border: '1px solid var(--border)', borderRadius: 6,
        padding: 16, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.9,
        height: 220, overflowY: 'auto',
      }}>
        {logs.map(l => (
          <div key={l.id} style={{ display: 'flex', gap: 12 }} className="slide-in">
            <span style={{ color: 'var(--muted)', flexShrink: 0 }}>{l.time}</span>
            <span style={{ color: LOG_COLORS[l.level], minWidth: 44, flexShrink: 0 }}>{l.level.toUpperCase()}</span>
            <span style={{ color: 'var(--accent)', minWidth: 140, fontSize: 11 }}>[{l.svc}]</span>
            <span style={{ color: 'var(--text)' }}>{l.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
