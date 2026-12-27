'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { SITE_INFO } from '@/data/site';

type FormMode = 'tracer' | 'kepuasan' | 'pmb';

export function StakeholderForm() {
  const [mode, setMode] = useState<FormMode>('tracer');
  const [submitted, setSubmitted] = useState<null | {
    modeLabel: string;
    name: string;
    email: string;
    org: string;
    message: string;
  }>(null);

  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Accessible Error Announcement pattern (Modern Web Guidance accessible-error-announcement)
  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const supportsUserInvalid =
      typeof CSS !== 'undefined' && typeof CSS.supports === 'function'
        ? CSS.supports('selector(:user-invalid)')
        : false;

    const dirtySet = new WeakSet<Element>();
    const flaggedSet = new WeakSet<Element>();
    const announcedSet = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let lastAnnouncedEl: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errId = el.dataset.error;
      if (!errId) return;
      const existing = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errId);
      if (shown) existing.push(errId);
      if (existing.length > 0) el.setAttribute('aria-describedby', existing.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
      const errId = el.dataset.error;
      if (!errId) return;
      const errNode = document.getElementById(errId);
      if (!errNode) return;
      const labelText = el.labels?.[0]?.textContent?.replace(/\*/g, '').trim() ?? '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      lastAnnouncedEl = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = `${labelText ? `${labelText}: ` : ''}${errNode.textContent?.trim() ?? ''}`;
      }, 500);
    };

    const syncAria = (el: EventTarget | null, announce = false, forceDirty = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) {
        return;
      }
      if (!el.dataset.error) return;

      let invalid = false;
      if (supportsUserInvalid) {
        invalid = el.matches(':user-invalid');
      } else {
        if (forceDirty) dirtySet.add(el);
        invalid = dirtySet.has(el) && !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', invalid);
      }

      if (invalid) {
        if (announce && !announcedSet.has(el)) {
          announceError(el);
          announcedSet.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flaggedSet.add(el);
      } else if (flaggedSet.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flaggedSet.delete(el);
        announcedSet.delete(el);
        if (lastAnnouncedEl === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    form.querySelectorAll<HTMLElement>('[data-error]').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e: FocusEvent) => syncAria(e.target, true, true);
    const onInput = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.hasAttribute('aria-invalid')) syncAria(target, false, false);
    };
    const onChange = (e: Event) => syncAria(e.target, true, true);
    const onInvalid = (e: Event) => {
      if (e.target instanceof Element) announcedSet.add(e.target);
      syncAria(e.target, false, true);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onChange, true);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onChange, true);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, [mode]);

  const modeLabels: Record<FormMode, string> = {
    tracer: 'Tracer Study Alumni S1 Sistem Informasi',
    kepuasan: 'Survei Kepuasan Pengguna Lulusan / Mahasiswa',
    pmb: 'Konsultasi PMB (Reguler & Kelas Karyawan)',
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    const fd = new FormData(form);
    const name = String(fd.get('full_name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const org = String(fd.get('organization') || '').trim();
    const message = String(fd.get('feedback') || '').trim();

    setSubmitted({
      modeLabel: modeLabels[mode],
      name,
      email,
      org,
      message,
    });

    if (announcerRef.current) {
      announcerRef.current.textContent = `Data ${modeLabels[mode]} berhasil divalidasi dan disiapkan untuk dikirim ke Program Studi Sistem Informasi ITTS.`;
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const mailtoHref = submitted
    ? `mailto:${SITE_INFO.kaprodiEmail}?subject=${encodeURIComponent(
        `[${submitted.modeLabel}] ${submitted.name}`
      )}&body=${encodeURIComponent(
        `Jenis Formulir: ${submitted.modeLabel}\nNama: ${submitted.name}\nEmail: ${submitted.email}\nInstansi / Angkatan: ${submitted.org}\n\nUraian:\n${submitted.message}`
      )}`
    : '#';

  return (
    <div className="stack-md">
      {/* Centralized polite live region for accessible validation & submit status */}
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="card form-grid"
        aria-labelledby="stakeholder-form-heading"
        noValidate
      >
        <div className="stack-sm">
          <h3 id="stakeholder-form-heading">
            Formulir Daring Tracer Study, Survei Kepuasan &amp; Layanan Prodi
          </h3>
          <p className="text-sm text-secondary">
            Mendukung Kriteria 3 &amp; 9 LAM INFOKOM untuk pelacakan lulusan, umpan balik pengguna lulusan/mahasiswa,
            serta layanan informasi calon mahasiswa baru.
          </p>
        </div>

        <fieldset className="radio-group">
          <legend>Pilih Jenis Formulir</legend>
          {(Object.keys(modeLabels) as FormMode[]).map((k) => (
            <label key={k} className="radio-option">
              <input
                type="radio"
                name="form_mode"
                value={k}
                checked={mode === k}
                onChange={() => {
                  setMode(k);
                  setSubmitted(null);
                }}
              />
              <span className="text-sm" style={{ fontWeight: 600 }}>
                {modeLabels[k]}
              </span>
            </label>
          ))}
        </fieldset>

        <div className="form-field">
          <label htmlFor="full-name" className="form-label">
            Nama Lengkap <span aria-hidden="true">*</span>
          </label>
          <input
            id="full-name"
            name="full_name"
            type="text"
            className="form-control"
            autoComplete="name"
            enterKeyHint="next"
            required
            minLength={3}
            data-error="err-full-name"
          />
          <span id="err-full-name" className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Mohon masukkan nama lengkap minimal 3 karakter.</span>
          </span>
        </div>

        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Alamat Email Aktif <span aria-hidden="true">*</span>
          </label>
          <span id="email-hint" className="form-hint">
            Digunakan untuk korespondensi resmi atau konfirmasi umpan balik dari Prodi SI ITTS.
          </span>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            className="form-control"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-describedby="email-hint"
            required
            data-error="err-email"
          />
          <span id="err-email" className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Format email belum valid (contoh: nama@domain.ac.id).</span>
          </span>
        </div>

        <div className="form-field">
          <label htmlFor="organization" className="form-label">
            {mode === 'tracer'
              ? 'Angkatan & Instansi / Tempat Kerja Saat Ini'
              : mode === 'kepuasan'
                ? 'Peran (Mahasiswa / Pengguna Lulusan) & Instansi'
                : 'Asal Sekolah / Instansi & Jalur Minat (Reguler / Karyawan)'}{' '}
            <span aria-hidden="true">*</span>
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            className="form-control"
            autoComplete="organization"
            enterKeyHint="next"
            required
            minLength={3}
            data-error="err-org"
          />
          <span id="err-org" className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Mohon lengkapi informasi angkatan, instansi, atau jalur minat.</span>
          </span>
        </div>

        <div className="form-field">
          <label htmlFor="feedback" className="form-label">
            {mode === 'tracer'
              ? 'Status Kerja, Posisi, Masa Tunggu & Masukan Kurikulum'
              : mode === 'kepuasan'
                ? 'Penilaian Layanan Akademik / Kompetensi Lulusan & Saran Peningkatan'
                : 'Pertanyaan seputar PMB, Biaya Kuliah, atau Kurikulum S1 SI'}{' '}
            <span aria-hidden="true">*</span>
          </label>
          <span id="feedback-hint" className="form-hint">
            Minimal 15 karakter agar tim Program Studi dapat menindaklanjuti secara akurat.
          </span>
          <textarea
            id="feedback"
            name="feedback"
            className="form-control"
            aria-describedby="feedback-hint"
            required
            minLength={15}
            data-error="err-feedback"
          />
          <span id="err-feedback" className="error-msg">
            <AlertCircle size={15} aria-hidden="true" />
            <span>Mohon tuliskan uraian minimal 15 karakter.</span>
          </span>
        </div>

        <div className="flex-wrap-gap">
          <button type="submit" className="btn btn-primary">
            <Send size={16} aria-hidden="true" />
            <span>Validasi &amp; Siapkan Pengiriman</span>
          </button>
          <button
            type="reset"
            className="btn btn-secondary"
            onClick={() => setSubmitted(null)}
          >
            Atur Ulang
          </button>
        </div>
      </form>

      {submitted && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          className="card stack-sm"
          style={{
            borderColor: 'var(--color-success)',
            backgroundColor: 'color-mix(in oklab, var(--color-success) 8%, var(--color-surface))',
          }}
        >
          <div className="flex-wrap-gap">
            <CheckCircle2 size={20} aria-hidden="true" style={{ color: 'var(--color-success)' }} />
            <strong>Data Berhasil Divalidasi — {submitted.modeLabel}</strong>
          </div>
          <p className="text-sm text-secondary">
            Terima kasih, <strong>{submitted.name}</strong> ({submitted.org}). Klik tombol di bawah untuk meneruskan
            ringkasan terformat langsung ke email resmi Ketua Program Studi Sistem Informasi ITTS ({SITE_INFO.kaprodiEmail}).
          </p>
          <div className="flex-wrap-gap">
            <a href={mailtoHref} className="btn btn-primary btn-sm">
              <Mail size={15} aria-hidden="true" />
              <span>Kirim via Email ke Prodi SI ITTS</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
