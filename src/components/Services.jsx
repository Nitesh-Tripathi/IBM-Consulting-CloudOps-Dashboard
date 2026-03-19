import React, { useState } from 'react';
import { Card, SectionTitle, StatusDot, TechTag, Badge, ProgressBar } from './UI';
import { services, endpoints } from '../data/mockData';
import { useServiceMetrics } from '../hooks/useLiveMetrics';

function ServiceModal({ svc, onClose }) {
  if (!svc) return null;
  const sparkData = Array.from({ length: 20 }, (_, i) => ({
    v: svc.status === 'healthy' ? 40 + Math.sin(i * 0.8) * 20 + Math.random() * 15
      : svc.status === 'warning' ? 20 + Math.random() * 50
      : Math.random() * 10,
  }));
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
      zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }} onClick={onClose}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12,
        padding: 28, width: 440, maxWidth: '92vw',
      }} onClick={e => e.stopPropagation()} className="fade-up">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, marginBottom: 4 }}>{svc.name}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>{svc.desc}</div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 20, lineHeight: 1 }}>×</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
          {[
            { label: 'Status', value: svc.status.toUpperCase(), color: svc.status === 'healthy' ? 'var(--green)' : svc.status === 'warning' ? 'var(--yellow)' : 'var(--red)' },
            { label: 'Latency', value: svc.latency > 0 ? `${svc.latency}ms` : 'DOWN', color: 'var(--accent)' },
            { label: 'Uptime', value: `${svc.uptime}%`, color: svc.uptime > 99 ? 'var(--green)' : 'var(--yellow)' },
            { label: 'Replicas', value: `${svc.replicas} pods`, color: 'var(--text)' },
          ].map(m => (
            <div key={m.label} style={{ background: 'var(--surface2)', borderRadius: 6, padding: 12 }}>
              <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{m.label}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700, color: m.color }}>{m.value}</div>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
            <span style={{ color: 'var(--muted)' }}>CPU</span><span style={{ fontFamily: 'var(--font-mono)', color: svc.cpu > 80 ? 'var(--red)' : 'var(--muted)' }}>{svc.cpu}%</span>
          </div>
          <ProgressBar value={svc.cpu} color={svc.cpu > 80 ? 'var(--red)' : svc.cpu > 60 ? 'var(--yellow)' : 'var(--accent)'} />
        </div>
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
            <span style={{ color: 'var(--muted)' }}>Memory</span><span style={{ fontFamily: 'var(--font-mono)', color: svc.mem > 85 ? 'var(--red)' : 'var(--muted)' }}>{svc.mem}%</span>
          </div>
          <ProgressBar value={svc.mem} color={svc.mem > 85 ? 'var(--red)' : svc.mem > 70 ? 'var(--yellow)' : 'var(--accent2)'} />
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', marginBottom: 8 }}>RESPONSE TIME (LAST 20 POLLS)</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 40 }}>
          {sparkData.map((d, i) => (
            <div key={i} style={{
              flex: 1, borderRadius: '2px 2px 0 0', minHeight: 3,
              height: `${Math.max(3, d.v)}%`,
              background: svc.status === 'healthy' ? 'var(--accent)' : svc.status === 'warning' ? 'var(--yellow)' : 'var(--red)',
              opacity: 0.6,
            }} />
          ))}
        </div>

        <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
          <TechTag tech={svc.tech} />
          <Badge variant={svc.status === 'healthy' ? 'success' : svc.status === 'warning' ? 'warning' : 'failed'}>
            {svc.status.toUpperCase()}
          </Badge>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const liveServices = useServiceMetrics(services);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? liveServices : liveServices.filter(s => s.status === filter);

  return (
    <div className="fade-up">
      <SectionTitle>MICROSERVICES REGISTRY</SectionTitle>

      {/* Filter buttons */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['all', 'healthy', 'warning', 'critical'].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            padding: '5px 14px', borderRadius: 4, cursor: 'pointer',
            fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: 1, textTransform: 'uppercase',
            border: `1px solid ${filter === f ? 'var(--accent)' : 'var(--border)'}`,
            background: filter === f ? 'rgba(0,212,255,0.08)' : 'none',
            color: filter === f ? 'var(--accent)' : 'var(--muted)',
            transition: 'all 0.2s',
          }}>
            {f} {f !== 'all' && `(${liveServices.filter(s => s.status === f).length})`}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14, marginBottom: 32 }}>
        {filtered.map(s => (
          <Card key={s.id} onClick={() => setSelected(s)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{s.name}</div>
              <StatusDot status={s.status} size={10} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 12, lineHeight: 1.5 }}>{s.desc}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
              <span style={{ color: 'var(--muted)' }}>Latency</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: s.latency < 100 ? 'var(--green)' : s.latency < 200 ? 'var(--yellow)' : 'var(--red)' }}>
                {s.latency > 0 ? `${s.latency}ms` : 'DOWN'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 12 }}>
              <span style={{ color: 'var(--muted)' }}>Uptime</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: s.uptime > 99 ? 'var(--green)' : s.uptime > 95 ? 'var(--yellow)' : 'var(--red)' }}>
                {s.uptime}%
              </span>
            </div>
            <ProgressBar value={s.cpu} color="var(--accent)" style={{ marginBottom: 4 }} />
            <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 10 }}>CPU: {s.cpu}%</div>
            <TechTag tech={s.tech} />
          </Card>
        ))}
      </div>

      <SectionTitle>API GATEWAY — APIGEE / API CONNECT</SectionTitle>
      <Card>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Endpoint', 'Method', 'Avg Latency', 'Req/min', 'Error Rate', 'Status'].map(h => (
                  <th key={h} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: 1, color: 'var(--muted)', textTransform: 'uppercase', padding: '8px 12px', textAlign: 'left', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {endpoints.map((e, i) => (
                <tr key={i} style={{ cursor: 'default' }}
                  onMouseEnter={el => el.currentTarget.style.background = 'rgba(255,255,255,0.015)'}
                  onMouseLeave={el => el.currentTarget.style.background = 'none'}
                >
                  <td style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)', borderBottom: '1px solid rgba(30,45,69,0.5)' }}>{e.endpoint}</td>
                  <td style={{ padding: '10px 12px', borderBottom: '1px solid rgba(30,45,69,0.5)' }}>
                    <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 3, fontFamily: 'var(--font-mono)', background: 'rgba(124,58,237,0.15)', color: '#c4b5fd' }}>{e.method}</span>
                  </td>
                  <td style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: 12, borderBottom: '1px solid rgba(30,45,69,0.5)' }}>{e.latency}ms</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: 12, borderBottom: '1px solid rgba(30,45,69,0.5)' }}>{e.rpm.toLocaleString()}</td>
                  <td style={{ padding: '10px 12px', fontFamily: 'var(--font-mono)', fontSize: 12, borderBottom: '1px solid rgba(30,45,69,0.5)', color: e.errorRate > 5 ? 'var(--red)' : e.errorRate > 1 ? 'var(--yellow)' : 'var(--green)' }}>{e.errorRate}%</td>
                  <td style={{ padding: '10px 12px', borderBottom: '1px solid rgba(30,45,69,0.5)' }}>
                    <Badge variant={e.status}>{e.status.toUpperCase()}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {selected && <ServiceModal svc={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
