import { FileText, MoreHorizontal, Paperclip, Search, Send, Smile, Video } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Avatar } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { messageThreads } from '../data';
import { useMarketplace } from '../context/MarketplaceContext';

const initialMessages = [
  { id: 1, from: 'them', text: 'Hello! Thank you for shortlisting my profile for AI for Business Leaders.', time: '10:58 PM' },
  { id: 2, from: 'me', text: 'Your background in decision science and responsible AI looks strongly aligned. Would the Saturday schedule work for you?', time: '11:04 PM' },
  { id: 3, from: 'them', text: 'Yes, the schedule works. I would like to understand the cohort background and assessment expectations before the teaching demo.', time: '11:16 PM' },
  { id: 4, from: 'me', text: 'Absolutely. I have attached the course brief and evaluation rubric. The cohort has 64 second-year MBA students.', time: '11:30 PM', attachment: 'AI for Business Leaders — Course Brief.pdf' },
  { id: 5, from: 'them', text: 'Yes, I can share the teaching plan by tomorrow afternoon.', time: '11:42 PM' }
];

export function MessagesPage() {
  const { role, notify } = useMarketplace();
  const [activeId, setActiveId] = useState(messageThreads[0].id);
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const active = messageThreads.find((thread) => thread.id === activeId) ?? messageThreads[0];
  const filtered = useMemo(() => messageThreads.filter((thread) => `${thread.name} ${thread.subtitle}`.toLowerCase().includes(search.toLowerCase())), [search]);

  const sendMessage = () => {
    if (!draft.trim()) return;
    setMessages((items) => [...items, { id: Date.now(), from: 'me', text: draft.trim(), time: 'Just now' }]);
    setDraft('');
  };

  return (
    <div className="messages-layout surface-card">
      <aside className="thread-panel">
        <div className="thread-panel-head"><div className="inline-search"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search messages" /></div></div>
        <div className="thread-tabs"><button className="active">All</button><button>Unread <span>3</span></button><button>Archived</button></div>
        <div className="thread-list">
          {filtered.map((thread) => (
            <button className={`thread-row ${thread.id === activeId ? 'active' : ''}`} key={thread.id} onClick={() => setActiveId(thread.id)}>
              <Avatar initials={thread.avatar} size="md" online={thread.online} />
              <span className="thread-copy"><span><strong>{thread.name}</strong><small>{thread.time}</small></span><em>{thread.subtitle}</em><p>{thread.preview}</p></span>
              {thread.unread ? <b>{thread.unread}</b> : null}
            </button>
          ))}
        </div>
      </aside>

      <section className="conversation-panel">
        <header className="conversation-head">
          <div><Avatar initials={active.avatar} size="md" online={active.online} /><span><strong>{active.name}</strong><small>{active.subtitle} · {active.online ? 'Online now' : 'Usually replies within a day'}</small></span></div>
          <div><Button variant="ghost" iconOnly aria-label="Start video call" onClick={() => notify('Meeting link prepared', 'A secure course discussion link is ready.', 'info')}><Video size={19} /></Button><Button variant="ghost" iconOnly aria-label="More options"><MoreHorizontal size={19} /></Button></div>
        </header>

        <div className="context-strip"><FileText size={17} /><span><strong>Course context:</strong> AI for Business Leaders · Interview stage</span><Badge tone="info">94% match</Badge></div>

        <div className="message-stream">
          <div className="date-divider"><span>Today</span></div>
          {messages.map((message) => (
            <div className={`message-row ${message.from === 'me' ? 'mine' : ''}`} key={message.id}>
              {message.from === 'them' ? <Avatar initials={active.avatar} size="sm" /> : null}
              <div className="message-bubble"><p>{message.text}</p>{message.attachment ? <button className="attachment-chip"><FileText size={18} /><span><strong>{message.attachment}</strong><small>PDF · 1.8 MB</small></span></button> : null}<small>{message.time}</small></div>
            </div>
          ))}
        </div>

        <div className="message-composer">
          <textarea value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} placeholder={role === 'college' ? 'Write a message to the professor…' : 'Write a message to the college…'} />
          <div><span><Button variant="ghost" iconOnly aria-label="Attach file"><Paperclip size={19} /></Button><Button variant="ghost" iconOnly aria-label="Add emoji"><Smile size={19} /></Button></span><Button onClick={sendMessage}>Send <Send size={17} /></Button></div>
        </div>
      </section>

      <aside className="conversation-details">
        <div className="detail-profile"><Avatar initials={active.avatar} size="lg" /><strong>{active.name}</strong><p>{active.subtitle}</p><Badge tone="success">Verified</Badge></div>
        <div className="details-section"><h3>Course details</h3><dl><div><dt>Programme</dt><dd>MBA · Year 2</dd></div><div><dt>Schedule</dt><dd>Saturday mornings</dd></div><div><dt>Duration</dt><dd>24 contact hours</dd></div><div><dt>Location</dt><dd>Bengaluru · Hybrid</dd></div></dl></div>
        <div className="details-section"><h3>Shared files</h3><button className="shared-file"><FileText size={18} /><span><strong>Course brief</strong><small>PDF · Today</small></span></button><button className="shared-file"><FileText size={18} /><span><strong>Evaluation rubric</strong><small>PDF · Today</small></span></button></div>
      </aside>
    </div>
  );
}
