
import { useRef, useState } from 'react'
import { supabase } from './lib/supabase'
import './Generator.css'

type MessageType = 'success' | 'error' | 'warning' | 'info'

type Certificate = {
  certificate_number: string
  business_name: string
  business_address: string
  business_type: string
  status: string
  issued_at: string | null
  expires_at: string | null
}

const LOGO_URL = '/images/logo-slhs-2.svg'
const CANVAS_SIZE = 1000

function formatDate(date: string | null) {
  if (!date) return '-'

  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Menggambar nomor sertifikat mengikuti lengkungan bawah logo

function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  certificateNumber: string,
) {
  const text = `PB UMKU :  ${certificateNumber}`
  const characters = text.split('')

  const centerX = CANVAS_SIZE / 2
  const centerY = CANVAS_SIZE / 2

  // Lebih dekat ke lingkaran utama logo
  const radius = 220

  ctx.save()

  ctx.fillStyle = 'rgb(255, 255, 255)'
  ctx.font = '500 20px Arial'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const widths = characters.map((character) =>
    ctx.measureText(character).width,
  )

  const spacing = 0
  const totalWidth =
    widths.reduce((sum, width) => sum + width, 0) +
    spacing * (characters.length - 1)

  let position = -totalWidth / 2

  characters.forEach((character, index) => {
    const width = widths[index]
    const characterCenter = position + width / 2

    const angle =
      Math.PI / 2 - characterCenter / radius

    const x = centerX + radius * Math.cos(angle)
    const y = centerY + radius * Math.sin(angle)

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle - Math.PI / 2)
    ctx.fillText(character, 0, 0)
    ctx.restore()

    position += width + spacing
  })

  ctx.restore()
}


async function renderLogo(
  canvas: HTMLCanvasElement,
  certificateNumber: string,
) {
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    throw new Error('Browser tidak mendukung Canvas.')
  }

  canvas.width = CANVAS_SIZE
  canvas.height = CANVAS_SIZE

  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE)

  const image = new Image()
  image.src = LOGO_URL

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = () =>
      reject(new Error('Logo template gagal dimuat.'))
  })

  // Mempertahankan ukuran dan posisi template logo
  ctx.drawImage(image, 150, 150, 700, 700)

  // Tambahkan nomor sertifikat pada lengkungan bawah
  drawCurvedText(ctx, certificateNumber)
}

export default function Generator() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [certificateNumber, setCertificateNumber] = useState('')
  const [certificate, setCertificate] =
    useState<Certificate | null>(null)

  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [generated, setGenerated] = useState(false)

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] =
    useState<MessageType>('info')

  const isActive =
    certificate?.status?.toLowerCase() === 'active'

  async function handleLookup() {
    const number = certificateNumber.trim()

    if (!number) {
      setMessageType('error')
      setMessage('Masukkan nomor sertifikat/PB UMKU terlebih dahulu.')
      setCertificate(null)
      return
    }

    setLoading(true)
    setCertificate(null)
    setGenerated(false)
    setMessage('')
    setMessageType('info')

    try {
      const { data, error } = await supabase
        .from('certificates')
        .select(
          'certificate_number, business_name, business_address, business_type, status, issued_at, expires_at',
        )
        .eq('certificate_number', number)
        .maybeSingle()

      if (error) throw error

      if (!data) {
        setMessageType('error')
        setMessage(
          'Nomor sertifikat/PB UMKU tidak ditemukan. Periksa kembali nomor yang dimasukkan.',
        )
        return
      }

      setCertificate(data as Certificate)

      if (data.status?.toLowerCase() === 'active') {
        setMessageType('success')
        setMessage('Data berhasil ditemukan.')
      } else {
        setMessageType('warning')
        setMessage(
          `Data ditemukan, tetapi status sertifikat adalah "${data.status}". Logo tidak dapat dibuat.`,
        )
      }
    } catch (error) {
      console.error('Supabase lookup error:', error)
      setMessageType('error')
      setMessage(
        'Terjadi kesalahan saat memeriksa sertifikat. Silakan coba kembali.',
      )
    } finally {
      setLoading(false)
    }
  }

  async function handleGenerate() {
    if (!certificate || !isActive || !canvasRef.current) {
      setMessageType('warning')
      setMessage('Sertifikat tidak aktif atau data belum tersedia.')
      return
    }

    setGenerating(true)
    setMessage('')

    try {
      await renderLogo(
        canvasRef.current,
        certificate.certificate_number,
      )

      setGenerated(true)
      setMessageType('success')
      setMessage('Logo berhasil dibuat dan siap diunduh.')
    } catch (error) {
      console.error('Logo generation error:', error)
      setMessageType('error')
      setMessage(
        error instanceof Error
          ? error.message
          : 'Gagal membuat logo.',
      )
    } finally {
      setGenerating(false)
    }
  }

  function handleDownload() {
    const canvas = canvasRef.current

    if (!canvas || !generated) return

    const link = document.createElement('a')

    link.download = `logo-slhs-2${certificate?.certificate_number}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  function handleReset() {
    setCertificateNumber('')
    setCertificate(null)
    setGenerated(false)
    setMessage('')
    setMessageType('info')

    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')

    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    }
  }

  return (
    <main className="generator-page">
      <header className="generator-heading">
        <a href="/" className="back-home">
          ← Kembali ke Beranda
        </a>

        <span className="eyebrow">GENERATOR LOGO SLHS</span>

        <h1>Generator Logo SLHS</h1>

        <p>
          Buat logo Sertifikat Laik Higiene Sanitasi (SLHS)
          berdasarkan nomor sertifikat yang terdaftar.
        </p>
      </header>

      <div className="generator-layout">
        {/* PANEL KIRI */}
        <section className="generator-panel">
          <div className="generator-step">
            <span className="step-number">01</span>

            <div>
              <h2>Verifikasi Sertifikat</h2>
              <p>
                Masukkan nomor sertifikat untuk memeriksa
                data pada database.
              </p>
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              handleLookup()
            }}
          >
            <label htmlFor="certificate-number">
              Nomor Sertifikat
            </label>

            <input
              id="certificate-number"
              type="text"
              value={certificateNumber}
              onChange={(event) => {
                setCertificateNumber(event.target.value)
                setCertificate(null)
                setGenerated(false)
                setMessage('')
                setMessageType('info')
              }}
              placeholder="Contoh: 125000013276400000103"
            />

            <button
              type="submit"
              className="verify-button"
              disabled={loading}
            >
              {loading ? 'Memeriksa...' : 'Periksa Sertifikat'}
            </button>
          </form>

          {message && (
            <div
              className={`verification-message ${messageType}`}
              role={messageType === 'error' ? 'alert' : 'status'}
            >
              {message}
            </div>
          )}

          {certificate && (
            <div className="business-info">
              <h3>Informasi Usaha</h3>

              <dl>
                <div>
                  <dt>Nomor Sertifikat</dt>
                  <dd>{certificate.certificate_number}</dd>
                </div>

                <div>
                  <dt>Nama Usaha</dt>
                  <dd>{certificate.business_name || '-'}</dd>
                </div>

                <div>
                  <dt>Alamat Usaha</dt>
                  <dd>{certificate.business_address || '-'}</dd>
                </div>

                <div>
                  <dt>Jenis Usaha</dt>
                  <dd>{certificate.business_type || '-'}</dd>
                </div>

                <div>
                  <dt>Tanggal Terbit</dt>
                  <dd>{formatDate(certificate.issued_at)}</dd>
                </div>

                <div>
                  <dt>Masa Berlaku</dt>
                  <dd>{formatDate(certificate.expires_at)}</dd>
                </div>

                <div>
                  <dt>Status</dt>
                  <dd>{certificate.status}</dd>
                </div>
              </dl>

              {isActive ? (
                <div className="confirm-question">
                  <h3>Apakah data usaha di atas sudah benar?</h3>

                  <p>
                    Pastikan informasi sertifikat sesuai
                    sebelum membuat logo SLHS.
                  </p>

                  <div className="confirm-actions">
                    <button
                      type="button"
                      className="confirm-yes"
                      onClick={handleGenerate}
                      disabled={generating}
                    >
                      {generating
                        ? 'Membuat Logo...'
                        : 'Ya, Buat Logo'}
                    </button>

                    <button
                      type="button"
                      className="confirm-no"
                      onClick={handleReset}
                    >
                      Bukan Data Saya
                    </button>
                  </div>
                </div>
              ) : (
                <div className="verification-message warning">
                  Sertifikat tidak aktif. Logo tidak dapat dibuat.
                </div>
              )}
            </div>
          )}

          <div className="generator-notice">
            <span className="notice-icon">!</span>

            <p>
              <strong>Perhatian</strong>
              <br />
              Pastikan nomor sertifikat dan informasi usaha
              sudah benar sebelum mengunduh logo.
            </p>
          </div>
        </section>

        {/* PANEL KANAN */}
        <section className="logo-preview-panel">
          <div className="preview-heading">
            <span className="step-number">02</span>

            <div>
              <h2>Pratinjau Logo</h2>
              <p>
                Logo SLHS akan ditampilkan di bagian ini
                setelah sertifikat berhasil diverifikasi.
              </p>
            </div>
          </div>

          {!generated && (
            <div className="preview-empty">
              <div className="preview-empty-icon">SLHS</div>

              <p>
                Belum ada logo yang dibuat.
                Masukkan nomor sertifikat dan ikuti
                proses verifikasi terlebih dahulu.
              </p>
            </div>
          )}

          <div
            className="logo-preview"
            style={{ display: generated ? 'block' : 'none' }}
          >
            <canvas
              ref={canvasRef}
              aria-label="Pratinjau logo SLHS"
            />
          </div>

          <button
            type="button"
            className="download-button"
            onClick={handleDownload}
            disabled={!generated}
            style={{
              opacity: generated ? 1 : 0.5,
              cursor: generated ? 'pointer' : 'not-allowed',
            }}
          >
            Unduh Logo PNG
          </button>
        </section>
      </div>
    </main>
  )
}
