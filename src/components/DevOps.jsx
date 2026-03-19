import React, { useState } from 'react';
import { Card, SectionTitle, Badge, ProgressBar } from './UI';
import { pipelineSteps, deployments, services } from '../data/mockData';

function Pipeline({ steps }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', overflowX: 'auto', padding: '8px 0', gap: 0 }}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          {i > 0 && (
            <div style={{ width: 36, height: 2, flexShrink: 0, background: 'var(--border)', position: 'relative', overflow: 'hidden' }}>
              {(s.status === 'done' || (s.status === 'running' && steps[i-1].status === 'done')) && (
                <div style={{ position: 'absolute', inset: 0, background: s.status === 'done' ? 'var(--green)' : 'var(--yellow)' }} />
              )}
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <div style={{
              width: 42, height: 42, borderRadius: '50%',
              border: `2px solid ${s.status === 'done' ? 'var(--green)' : s.status === 'running' ? 'var(--yellow)' : 'var(--border)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, background: 'var(--surface2)',
              opacity: s.status === 'pending' ? 0.45 : 1,
              animation: s.status === 'running' ? 'spin-glow 1s ease infinite' : 'none',
            }}>{s.icon}</div>
            <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--muted)', textAlign: 'center', maxWidth: 58 }}>{s.label}</div>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

export default function DevOps() {
  const [activeTab, setActiveTab] = useState('pipeline');

  const k8sPods = services.slice(0, 6).map(s => ({
    name: s.name,
    replicas: s.replicas,
    running: s.status === 'critical' ? 0 : s.replicas,
    cpu: s.cpu,
    mem: s.mem,
  }));

  return (
    <div className="fade-up">
      <SectionTitle>CI/CD PIPELINE</SectionTitle>

      <Card style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, marginBottom: 4 }}>AUTH-SERVICE — PIPELINE #247</div>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>Branch: feature/token-refresh · Commit: a3f8c91</div>
          </div>
          <Badge variant="running">● RUNNING</Badge>
        </div>
        <Pipeline steps={pipelineSteps} />
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 16 }}>DEPLOYMENT HISTORY</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Service', 'Version', 'Env', 'Status', 'When'].map(h => (
                  <th key={h} style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, padding: '6px 8px', textAlign: 'left', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deployments.map((d, i) => (
                <tr key={i}>
                  <td style={{ padding: '8px', fontFamily: 'var(--font-mono)', fontSize: 11, borderBottom: '1px solid rgba(30,45,69,0.5)' }}>{d.service}</td>
                  <td style={{ padding: '8px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', borderBottom: '1px solid rgba(30,45,69,0.5)' }}>{d.version}</td>
                  <td style={{ padding: '8px', fontSize: 11, borderBottom: '1px solid rgba(30,45,69,0.5)' }}>{d.env}</td>
                  <td style={{ padding: '8px', borderBottom: '1px solid rgba(30,45,69,0.5)' }}><Badge variant={d.status}>{d.status.toUpperCase()}</Badge></td>
                  <td style={{ padding: '8px', fontSize: 11, color: 'var(--muted)', borderBottom: '1px solid rgba(30,45,69,0.5)' }}>{d.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 16 }}>KUBERNETES POD HEALTH</div>
          {k8sPods.map(p => (
            <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, flex: 1 }}>{p.name}</div>
              <div style={{ display: 'flex', gap: 3 }}>
                {Array.from({ length: p.replicas }, (_, i) => (
                  <div key={i} style={{ width: 8, height: 8, borderRadius: 2, background: i < p.running ? 'var(--green)' : 'var(--red)' }} />
                ))}
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', minWidth: 65 }}>CPU {p.cpu}%</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--muted)', minWidth: 65 }}>MEM {p.mem}%</span>
            </div>
          ))}
        </Card>
      </div>

      <SectionTitle>SECURITY & COMPLIANCE</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>VAULT SECRETS</div>
          {[
            { label: 'Secrets rotated (30d)', val: '✓ 100%', color: 'var(--green)' },
            { label: 'TLS cert expiry', val: '87 days', color: 'var(--green)' },
          ].map(m => (
            <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 12 }}>
              <span style={{ color: 'var(--muted)' }}>{m.label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: m.color }}>{m.val}</span>
            </div>
          ))}
          <div style={{ fontSize: 12, marginBottom: 6, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--muted)' }}>MFA coverage</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>98%</span>
          </div>
          <ProgressBar value={98} color="var(--accent)" />
        </Card>

        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>NETWORK SECURITY</div>
          {[
            { label: 'WAF blocks (24h)', val: '1,204', color: 'var(--yellow)' },
            { label: 'DDoS mitigation', val: 'ACTIVE', color: 'var(--green)' },
            { label: 'Zero-trust policy', val: 'ENABLED', color: 'var(--green)' },
            { label: 'Encrypted traffic', val: '100%', color: 'var(--green)' },
          ].map(m => (
            <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 10 }}>
              <span style={{ color: 'var(--muted)' }}>{m.label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: m.color }}>{m.val}</span>
            </div>
          ))}
        </Card>

        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--muted)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 14 }}>COMPLIANCE POSTURE</div>
          {[
            { label: 'DoD STIG score', val: 94, color: 'var(--green)' },
            { label: 'NIST SP 800-171', val: 99, color: 'var(--accent)' },
            { label: 'FedRAMP Moderate', val: 97, color: 'var(--green)' },
          ].map(m => (
            <div key={m.label} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                <span style={{ color: 'var(--muted)' }}>{m.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: m.color }}>{m.val}/100</span>
              </div>
              <ProgressBar value={m.val} color={m.color} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
