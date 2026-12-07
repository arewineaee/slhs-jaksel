
import './PusatDokumen.css'

const dokumen = [
  {
    nomor: '01',
    judul: 'Dasar Hukum SLHS',
    deskripsi: 'Referensi regulasi terkait penyelenggaraan SLHS.',
    url: 'https://drive.google.com/file/d/17qsYaZxboLJ1EmzJ8XMq3RJqWr0jTmaX/view?usp=drive_link',
  },
  {
    nomor: '02',
    judul: 'Persyaratan SLHS',
    deskripsi: 'Dokumen dan ketentuan yang perlu dipersiapkan pelaku usaha.',
    url: 'https://drive.google.com/drive/folders/1nMcm3pL5QO0V1vrNG0DzG3Rw2qwNk0KN?usp=sharing',
  },
  {
    nomor: '03',
    judul: 'Alur Penerbitan SLHS',
    deskripsi: 'Informasi tahapan penerbitan SLHS.',
    url: 'https://drive.google.com/file/d/13cM28X9bUvxWq-btOCkGN81s4wzE1u_7/view?usp=sharing',
  },
  {
    nomor: '04',
    judul: 'Formulir Inspeksi Kesehatan Lingkungan',
    deskripsi: 'Akses formulir IKL untuk pemeriksaan tempat pengelolaan pangan.',
    url: 'https://drive.google.com/drive/folders/1zldwBm6X8XIj7ebmoOy5iU97ZUE3n8Ci?usp=sharing',
  },
  {
    nomor: '05',
    judul: 'Video Tutorial Pengajuan SLHS di OSS',
    deskripsi: 'Panduan video pengajuan SLHS melalui sistem OSS.',
    url: 'https://bit.ly/tutorialpermohonanSLHS',
  },
  {
    nomor: '06',
    judul: 'Buku Saku Pengajuan SLHS',
    deskripsi: 'Panduan pengajuan SLHS melalui sistem OSS.',
    url: 'https://drive.google.com/file/d/1d639xunB_hAP4-sQq3ZAarBR_Ghvo7pY/view',
  },
]

const layanan = [
  {
    judul: 'Narahubung Informasi SLHS',
    deskripsi: 'Dokumen informasi kontak layanan pengajuan SLHS.',
    url: 'https://drive.google.com/file/d/1vWeo5zCFK3j0dC5cV_KKe5xhedrEM8GR/view?usp=sharing',
  },
  {
    judul: 'Buku Tamu',
    deskripsi: 'Formulir buku tamu layanan informasi.',
    url: 'https://docs.google.com/document/d/1HWUdG5k49vmlo9xnJfcUOs301PDtZnK1/edit?usp=sharing',
  },
  {
    judul: 'Layanan Pengaduan',
    deskripsi: 'Akses informasi layanan pengaduan.',
    url: 'https://drive.google.com/file/d/19VYorHO4rrst_wtGJg0ayybu8LY9_l-w/view?usp=sharing',
  },
]

function PusatDokumen() {
  return (
    <main className="documents-page">
      <section className="documents-hero">
        <span className="documents-eyebrow">PUSAT INFORMASI</span>
        <h1>Pusat Dokumen SLHS</h1>
        <p>
          Temukan dokumen, formulir, dan panduan yang berkaitan
          dengan pengajuan Sertifikat Laik Higiene Sanitasi.
        </p>
      </section>

      <section className="documents-section">
        <div className="documents-heading">
          <span>01 — DOKUMEN PENGAJUAN</span>
          <h2>Dokumen dan Panduan</h2>
          <p>
            Referensi untuk membantu pelaku usaha memahami
            persyaratan dan proses pengajuan SLHS.
          </p>
        </div>

        <div className="documents-grid">
          {dokumen.map((item) => (
            <a
              className="document-card"
              href={item.url}
              target="_blank"
              rel="noreferrer"
              key={item.nomor}
            >
              <span className="document-number">{item.nomor}</span>
              <h3>{item.judul}</h3>
              <p>{item.deskripsi}</p>
              <span className="document-link">
                Buka dokumen <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="documents-section education-section">
        <div className="documents-heading">
          <span>02 — MATERI EDUKASI</span>
          <h2>Materi Sosialisasi</h2>
          <p>
            Materi edukasi SLHS, SLS, dan SLHS Depot Air Minum
            yang disediakan oleh Dinas Kesehatan DKI Jakarta.
          </p>
        </div>

        <a
          className="education-link"
          href="https://linktr.ee/infopengajuanslhs"
          target="_blank"
          rel="noreferrer"
        >
          <div>
            <h3>Materi SLHS, SLS, dan Depot Air Minum</h3>
            <p>
              Akses materi sosialisasi melalui kanal informasi resmi.
            </p>
          </div>
          <span aria-hidden="true">↗</span>
        </a>
      </section>
 
      <section className="documents-footer">
        <h2>Butuh informasi lebih lanjut?</h2>
        <p>
          Kunjungi kanal informasi SLHS Dinas Kesehatan DKI Jakarta untuk melihat
          seluruh sumber dan pembaruan dokumen.
        </p>
        <a
          href="https://linktr.ee/infopengajuanslhs"
          target="_blank"
          rel="noreferrer"
        >
          Kunjungi Linktree Informasi SLHS ↗
        </a>
      </section>
    </main>
  )
}

export default PusatDokumen
