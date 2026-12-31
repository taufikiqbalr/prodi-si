'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Copy, Mail } from 'lucide-react';
import { SITE_INFO } from '@/data/site';

const topics = {
  tracer: {
    label: 'Tracer study alumni',
    recipient: SITE_INFO.kaprodiEmail,
    hint: 'Apa kegiatan Anda setelah lulus? Ceritakan masa tunggu kerja atau keterampilan yang berguna di tempat kerja.',
  },
  kepuasan: {
    label: 'Survei kepuasan',
    recipient: SITE_INFO.kaprodiEmail,
    hint: 'Sebagai mahasiswa atau pengguna lulusan, apa yang sudah baik dan apa yang perlu kami perbaiki?',
  },
  pmb: {
    label: 'Konsultasi pendaftaran',
    recipient: SITE_INFO.pmbEmail,
    hint: 'Sebutkan kelas yang Anda minati dan pertanyaan tentang jadwal, biaya, beasiswa, atau alih jenjang.',
  },
};

type Topic = keyof typeof topics;
const MAX_LENGTH = 600;

export function StakeholderForm() {
  const [topic, setTopic] = useState<Topic>('tracer');
  const [drafts, setDrafts] = useState({ tracer: '', kepuasan: '', pmb: '' });
  const [status, setStatus] = useState('');
  const [error, setError] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const { label, recipient, hint } = topics[topic];
  const message = drafts[topic];

  async function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = message.trim();
    if (!body) {
      setError(true);
      messageRef.current?.focus();
      return;
    }

    const action = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value');
    if (action === 'copy') {
      try {
        await navigator.clipboard.writeText(body);
        setStatus('Pesan disalin. Tempelkan di aplikasi email Anda.');
      } catch {
        messageRef.current?.select();
        setStatus('Salin teks yang dipilih secara manual, lalu tempelkan di aplikasi email Anda.');
      }
      return;
    }

    const params = new URLSearchParams({
      subject: `${label} — S1 Sistem Informasi ITTS`,
      body: body.replace(/\n/g, '\r\n'),
    });
    window.location.href = `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
    setStatus('Jika aplikasi email tidak terbuka, pilih “Salin pesan” dan gunakan email Anda sendiri.');
  }

  return (
    <form
      className="dossier-panel form-grid"
      onSubmit={prepareMessage}
      aria-labelledby="stakeholder-form-heading"
      noValidate
    >
      <div className="stack-xs">
        <span className="kicker">Konsultasi dan survei</span>
        <h2 id="stakeholder-form-heading">Tulis pesan</h2>
        <p className="text-sm text-secondary">
          Pesan ini hanya berupa draf di perangkat Anda. Untuk mengirimnya, buka aplikasi email
          dan tekan Kirim di sana.
        </p>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="topic">Topik</label>
        <select
          id="topic"
          className="form-control"
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value as Topic);
            setStatus('');
            setError(false);
          }}
        >
          {Object.entries(topics).map(([id, item]) => (
            <option key={id} value={id}>{item.label}</option>
          ))}
        </select>
        <p className="form-hint">
          Tujuan email <a href={`mailto:${recipient}`}>{recipient}</a>
        </p>
      </div>

      <div className="form-field">
        <label className="form-label" htmlFor="feedback">Pesan (wajib)</label>
        <p id="feedback-hint" className="text-sm text-secondary">{hint}</p>
        <textarea
          ref={messageRef}
          id="feedback"
          className={`form-control${error ? ' user-invalid-fallback' : ''}`}
          value={message}
          rows={5}
          maxLength={MAX_LENGTH}
          required
          aria-invalid={error}
          aria-describedby={`feedback-hint feedback-limit${error ? ' feedback-error' : ''}`}
          onChange={(event) => {
            setDrafts({ ...drafts, [topic]: event.target.value });
            setStatus('');
            setError(false);
          }}
        />
        {error && (
          <span id="feedback-error" className="error-msg" role="alert">
            Tulis pesan sebelum melanjutkan.
          </span>
        )}
        <span id="feedback-limit" className="form-hint">
          {message.length}/{MAX_LENGTH} karakter. Hindari nomor identitas dan data pribadi lainnya.
        </span>
      </div>

      <div className="flex-wrap-gap">
        <button className="btn btn-primary" type="submit" value="email">
          <Mail size={16} aria-hidden="true" /> Buka aplikasi email
        </button>
        <button className="btn btn-outline" type="submit" value="copy">
          <Copy size={16} aria-hidden="true" /> Salin pesan
        </button>
      </div>
      <div role="status" className="text-sm text-secondary" hidden={!status}>{status}</div>
    </form>
  );
}
