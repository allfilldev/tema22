'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { buildDaftarMessage, buildKontakMessage, buildWaUrl, isValidWaNumber, type DaftarData } from '@/lib/wa'
import { IconArrowRight } from './icons'

type Option = { value: string; label: string; info?: string }

type DaftarProps = {
  variant: 'daftar'
  programs: Option[]
  branches: Option[]
  kelasOptions: string[]
  waktuOptions: string[]
  defaults: { kelas: string; program: string; waktu: string }
  /** Kartu "Setelah kamu kirim" (dirender di server), tampil di atas pratinjau. */
  aside: ReactNode
}

type KontakProps = {
  variant: 'kontak'
  topics: string[]
  className?: string
}

type Errors = Partial<Record<'nama' | 'whatsapp', string>>

const inputCls =
  'w-full rounded-btn border border-line-strong bg-white px-3.5 py-[13px] text-base font-normal text-ink placeholder:text-[#8A94A8] aria-[invalid=true]:border-[#C62828]'

function validate(nama: string, whatsapp: string): Errors {
  const e: Errors = {}
  if (nama.trim().length < 2) e.nama = 'Tulis nama lengkapmu.'
  if (!whatsapp.trim()) e.whatsapp = 'Tulis nomor WhatsApp yang aktif.'
  else if (!isValidWaNumber(whatsapp)) e.whatsapp = 'Nomor diawali 08 atau 62, contoh 0812 3456 7890.'
  return e
}

function openWa(text: string) {
  window.open(buildWaUrl(text), '_blank', 'noopener,noreferrer')
}

/** Label + input + pesan error. Error terhubung lewat aria-describedby. */
function Field({ label, error, className, children }: { label: string; error?: string; className?: string; children: (ids: { id: string; describedBy?: string }) => ReactNode }) {
  const id = useId()
  const errId = `${id}-err`
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children({ id, describedBy: error ? errId : undefined })}
      {error && (
        <p id={errId} className="m-0 text-sm text-[#C62828]">
          {error}
        </p>
      )}
    </div>
  )
}

/** Membaca `?program=` dan `?cabang=` di client, di dalam Suspense, supaya halaman tetap statis. */
function QuerySync({ onProgram, onCabang }: { onProgram: (v: string) => void; onCabang: (v: string) => void }) {
  const params = useSearchParams()
  useEffect(() => {
    const p = params.get('program')
    const c = params.get('cabang')
    if (p) onProgram(p)
    if (c) onCabang(c)
  }, [params, onProgram, onCabang])
  return null
}

function DaftarForm({ programs, branches, kelasOptions, waktuOptions, defaults, aside }: DaftarProps) {
  const [nama, setNama] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [kelas, setKelas] = useState(defaults.kelas)
  const [sekolah, setSekolah] = useState('')
  const [program, setProgram] = useState(defaults.program)
  const [mode, setMode] = useState<DaftarData['mode']>('tatap-muka')
  const [cabang, setCabang] = useState(branches[0]?.value ?? '')
  const [waktu, setWaktu] = useState(defaults.waktu)
  const [catatan, setCatatan] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const namaRef = useRef<HTMLInputElement>(null)
  const waRef = useRef<HTMLInputElement>(null)

  // Setter stabil untuk QuerySync; nilai query yang tidak dikenal diabaikan.
  const [syncProgram] = useState(() => (v: string) => {
    if (programs.some((p) => p.value === v)) setProgram(v)
  })
  const [syncCabang] = useState(() => (v: string) => {
    if (branches.some((b) => b.value === v)) {
      setCabang(v)
      setMode('tatap-muka')
    }
  })

  const data: DaftarData = {
    nama,
    whatsapp,
    kelas,
    sekolah,
    program: programs.find((p) => p.value === program)?.label,
    mode,
    cabang: branches.find((b) => b.value === cabang)?.label,
    waktu,
    catatan,
  }
  const message = buildDaftarMessage(data)

  // Setelah submit pertama, error ikut diperbarui saat mengetik.
  useEffect(() => {
    if (submitted) setErrors(validate(nama, whatsapp))
  }, [submitted, nama, whatsapp])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate(nama, whatsapp)
    setErrors(errs)
    if (errs.nama) return namaRef.current?.focus()
    if (errs.whatsapp) return waRef.current?.focus()
    openWa(message)
  }

  const legend = 'caps mb-4 p-0 text-xs text-primary'

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
      <Suspense fallback={null}>
        <QuerySync onProgram={syncProgram} onCabang={syncCabang} />
      </Suspense>
      <form
        noValidate
        onSubmit={onSubmit}
        aria-label="Formulir pendaftaran kelas percobaan"
        className="flex min-w-0 flex-col gap-7 rounded-block border border-line p-6 shadow-[0_20px_50px_rgba(11,18,32,.06)] md:p-9"
      >
        <fieldset className="m-0 flex flex-col gap-4 border-0 p-0">
          <legend className={legend}>DATA SISWA</legend>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Field label="Nama lengkap" error={errors.nama}>
              {({ id, describedBy }) => (
                <input ref={namaRef} id={id} type="text" name="nama" autoComplete="name" required value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama kamu" aria-invalid={Boolean(errors.nama)} aria-describedby={describedBy} className={inputCls} />
              )}
            </Field>
            <Field label="Nomor WhatsApp" error={errors.whatsapp}>
              {({ id, describedBy }) => (
                <input ref={waRef} id={id} type="tel" name="whatsapp" autoComplete="tel" inputMode="tel" required value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="08xx xxxx xxxx" aria-invalid={Boolean(errors.whatsapp)} aria-describedby={describedBy} className={inputCls} />
              )}
            </Field>
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <Field label="Kelas sekarang">
              {({ id }) => (
                <select id={id} name="kelas" value={kelas} onChange={(e) => setKelas(e.target.value)} className={inputCls}>
                  {kelasOptions.map((k) => (
                    <option key={k}>{k}</option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Asal sekolah">
              {({ id }) => (
                <input id={id} type="text" name="sekolah" value={sekolah} onChange={(e) => setSekolah(e.target.value)} placeholder="Contoh: SMA Negeri di Semarang" className={inputCls} />
              )}
            </Field>
          </div>
        </fieldset>

        <fieldset className="m-0 border-0 p-0">
          <legend className={legend}>PROGRAM</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {programs.map((p) => (
              <label key={p.value} className="relative cursor-pointer">
                <input type="radio" name="program" value={p.value} checked={program === p.value} onChange={() => setProgram(p.value)} className="peer sr-only" />
                <span className="block h-full rounded-input border border-line-strong bg-white px-[18px] py-4 peer-checked:border-2 peer-checked:border-primary peer-checked:bg-primary-tint peer-checked:px-[17px] peer-checked:py-[15px] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                  <span className="block text-base font-semibold text-ink">{p.label}</span>
                  <span className={cn('caps mt-1 block text-xs', program === p.value ? 'text-primary' : 'text-muted')}>{p.info}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="m-0 flex flex-col gap-4 border-0 p-0">
          <legend className={legend}>JADWAL</legend>
          <div role="radiogroup" aria-label="Mode belajar" className="flex gap-1 self-start rounded-xl bg-[#F2F4F7] p-[5px]">
            {(
              [
                ['tatap-muka', 'Tatap muka'],
                ['online', 'Online'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="cursor-pointer">
                <input type="radio" name="mode" value={value} checked={mode === value} onChange={() => setMode(value)} className="peer sr-only" />
                <span className="flex min-h-11 items-center rounded-[9px] px-[18px] py-2.5 text-[15px] font-medium text-body peer-checked:bg-white peer-checked:font-semibold peer-checked:text-ink peer-checked:shadow-[0_2px_6px_rgba(11,18,32,.08)] peer-focus-visible:outline-2 peer-focus-visible:outline-primary">
                  {label}
                </span>
              </label>
            ))}
          </div>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {mode === 'tatap-muka' && (
              <Field label="Cabang">
                {({ id }) => (
                  <select id={id} name="cabang" value={cabang} onChange={(e) => setCabang(e.target.value)} className={inputCls}>
                    {branches.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
            )}
            <Field label="Waktu yang cocok">
              {({ id }) => (
                <select id={id} name="waktu" value={waktu} onChange={(e) => setWaktu(e.target.value)} className={inputCls}>
                  {waktuOptions.map((w) => (
                    <option key={w}>{w}</option>
                  ))}
                </select>
              )}
            </Field>
          </div>
          <Field label="Catatan untuk admin (opsional)">
            {({ id }) => (
              <textarea id={id} name="catatan" rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)} placeholder="Misalnya target jurusan atau mapel yang paling sulit" className={cn(inputCls, 'resize-y')} />
            )}
          </Field>
        </fieldset>

        <div className="flex flex-wrap items-center gap-4 border-t border-dashed border-line-strong pt-6">
          <button type="submit" className="pop inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border-0 bg-primary px-7 py-[17px] text-[17px] font-extrabold text-white">
            Kirim lewat WhatsApp
            <IconArrowRight size={18} strokeWidth={2.2} />
          </button>
          <p className="m-0 text-sm text-muted">Pesan terbuka di WhatsApp, kamu tinggal tekan kirim.</p>
        </div>
      </form>

      <aside aria-label="Informasi pendaftaran" className="flex min-w-0 flex-col gap-4">
        {aside}
        <div className="rounded-[24px] bg-surface p-6">
          <p className="caps m-0 text-xs text-muted">PESAN YANG AKAN TERKIRIM</p>
          <p aria-live="polite" className="caps mt-3.5 mb-0 text-[13px] leading-[1.7] break-words whitespace-pre-line text-ink">
            {message}
          </p>
        </div>
        <p className="m-0 text-[13px] leading-normal text-muted">Data hanya dipakai admin untuk menghubungimu soal jadwal kelas.</p>
      </aside>
    </div>
  )
}

function KontakForm({ topics, className }: KontakProps) {
  const [nama, setNama] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [topik, setTopik] = useState(topics[0] ?? '')
  const [pesan, setPesan] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const namaRef = useRef<HTMLInputElement>(null)
  const waRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (submitted) setErrors(validate(nama, whatsapp))
  }, [submitted, nama, whatsapp])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setSubmitted(true)
    const errs = validate(nama, whatsapp)
    setErrors(errs)
    if (errs.nama) return namaRef.current?.focus()
    if (errs.whatsapp) return waRef.current?.focus()
    openWa(buildKontakMessage({ nama, whatsapp, topik, pesan }))
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="kontak-form-title" className={cn('flex flex-col gap-[18px] rounded-[24px] bg-white p-6 md:p-8', className)}>
      <h3 id="kontak-form-title" className="m-0 text-xl">
        Kirim pertanyaan
      </h3>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Field label="Nama" error={errors.nama}>
          {({ id, describedBy }) => (
            <input ref={namaRef} id={id} type="text" name="nama" autoComplete="name" required value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama kamu" aria-invalid={Boolean(errors.nama)} aria-describedby={describedBy} className={inputCls} />
          )}
        </Field>
        <Field label="Nomor WhatsApp" error={errors.whatsapp}>
          {({ id, describedBy }) => (
            <input ref={waRef} id={id} type="tel" name="whatsapp" autoComplete="tel" inputMode="tel" required value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="08xx xxxx xxxx" aria-invalid={Boolean(errors.whatsapp)} aria-describedby={describedBy} className={inputCls} />
          )}
        </Field>
      </div>
      <Field label="Topik">
        {({ id }) => (
          <select id={id} name="topik" value={topik} onChange={(e) => setTopik(e.target.value)} className={inputCls}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Pesan">
        {({ id }) => (
          <textarea id={id} name="pesan" rows={4} value={pesan} onChange={(e) => setPesan(e.target.value)} placeholder="Tulis pertanyaanmu" className={cn(inputCls, 'resize-y')} />
        )}
      </Field>
      <button type="submit" className="inline-flex min-h-11 cursor-pointer items-center self-start rounded-xl border-0 bg-primary px-[22px] py-[15px] text-base font-semibold text-white hover:bg-primary-hover">
        Kirim lewat WhatsApp
      </button>
      <p className="m-0 text-[13px] text-muted">Pesanmu dibuka di WhatsApp, kamu tinggal tekan kirim.</p>
    </form>
  )
}

/** Formulir yang dirangkai jadi pesan WhatsApp. Tidak ada data yang disimpan. */
export function WaForm(props: DaftarProps | KontakProps) {
  return props.variant === 'daftar' ? <DaftarForm {...props} /> : <KontakForm {...props} />
}
