import React from 'react';
import { STATUS, ago, waLink, money, when } from '../lib/format.js';
import { go } from '../lib/nav.js';

export const ScoreBadge = ({ score }) => <span className={`badge badge-${score.toLowerCase()}`}>{score}</span>;
export const DealTag = ({ deal }) => <span className={`deal deal-${deal}`}>{deal === 'rent' ? 'Rent' : 'Sale'}</span>;
export const StatusTag = ({ status }) => <span className="tag">{STATUS[status] || status}</span>;
export const Empty = ({ children }) => <p className="empty">{children}</p>;

export function Link({ to, arg, className, children }) {
  return <a href="#" className={className} onClick={(e) => { e.preventDefault(); go(to, arg); }}>{children}</a>;
}

const waText = (lead) => `Hi ${String(lead.name).replace(/\s*\(test\)$/, '').split(' ')[0]}, following up on your property enquiry.`;
export function ContactButtons({ lead, onCall }) {
  if (lead.opted_out) return <p className="warn">Asked not to be contacted.</p>;
  return (
    <div className="contact">
      <a className="btn gold sm" href={`tel:${lead.phone}`} onClick={(e) => { e.stopPropagation(); onCall?.(); }}>Call</a>
      <a className="btn ghost sm" href={`${waLink(lead.phone)}?text=${encodeURIComponent(waText(lead))}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>WhatsApp</a>
      <span className="num">{lead.phone}</span>
    </div>
  );
}

export function LeadRow({ lead, extra, sub }) {
  return (
    <div className="row">
      <div className="row-main">
        <Link to="lead" arg={lead.id} className="row-link">
          <div className="row-title"><ScoreBadge score={lead.score} /> <DealTag deal={lead.deal} /> <span>{lead.name}</span></div>
          <div className="row-sub">{sub || `${money(lead)} · ${lead.location || 'Area not answered'} · ${lead.source} · ${ago(lead.received_at)}`}</div>
        </Link>
        {extra}
      </div>
      <StatusTag status={lead.status} />
    </div>
  );
}

// A phone-style preview of a message that would go out. Nothing is sent.
export function MessagePreview({ msg, to }) {
  const sms = msg.channel === 'sms';
  return (
    <div className={`bubble-wrap ${sms ? 'sms' : ''}`}>
      <div className="bubble-head">{sms ? 'SMS' : 'WhatsApp'} to {to} · {msg.status === 'scheduled' ? `will go ${when(msg.send_at)}` : `at ${when(msg.send_at)}`}</div>
      <div className="bubble">{msg.text}</div>
      <div className="bubble-foot">Test mode: shown here, not sent</div>
    </div>
  );
}
