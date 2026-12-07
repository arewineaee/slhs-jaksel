import { Link } from "react-router-dom";
import "./PersyaratanProsedur.css";

const jenisTPP = [
  {
    kbli: "56101",
    nama: "Restoran",
    mikro: "Menengah Rendah — SLHS",
    kecil: "Menengah Tinggi — SLHS",
    menengah: "Menengah Tinggi — SLHS",
    besar: "Menengah Tinggi — SLHS",
  },
  {
    kbli: "56103",
    nama: "Kedai Makanan",
    mikro: "Menengah Rendah — Label HSP",
    kecil: "Menengah Rendah — SLHS",
    menengah: "—",
    besar: "—",
  },
  {
    kbli: "56210",
    nama: "Jasa Boga untuk Suatu Event Tertentu",
    mikro: "Menengah Rendah — Label HSP",
    kecil: "Menengah Rendah — Label HSP",
    menengah: "Menengah Tinggi — SLHS",
    besar: "Menengah Tinggi — SLHS",
  },
  {
    kbli: "56290",
    nama: "Penyediaan Jasa Boga Periode Tertentu",
    mikro: "Menengah Rendah — Label HSP",
    kecil: "Menengah Rendah — Label HSP",
    menengah: "Menengah Tinggi — SLHS",
    besar: "Menengah Tinggi — SLHS",
  },
  {
    kbli: "56303",
    nama: "Rumah Minum/Kafe",
    mikro: "Menengah Rendah — Label HSP",
    kecil: "Menengah Rendah — SLHS",
    menengah: "Menengah Rendah — SLHS",
    besar: "Menengah Rendah — SLHS",
  },
  {
    kbli: "68120",
    nama: "Kawasan Pariwisata",
    mikro: "—",
    kecil: "—",
    menengah: "Tinggi — SLHS",
    besar: "Tinggi — SLHS",
  },
  {
    kbli: "11052",
    nama: "Industri Air Minum Isi Ulang (Depot Air Minum)",
    mikro: "—",
    kecil: "Menengah Tinggi — SLHS",
    menengah: "Menengah Tinggi — SLHS",
    besar: "Menengah Tinggi — SLHS",
  },
];

const persyaratan = [
  {
    nomor: "01",
    judul: "Dokumen perizinan berusaha",
    deskripsi:
      "Siapkan dokumen perizinan berusaha sesuai ketentuan, seperti Nomor Induk Berusaha (NIB), Sertifikat Standar, dan/atau izin yang dipersyaratkan.",
  },
  {
    nomor: "02",
    judul: "Pemeriksaan mandiri melalui IKL",
    deskripsi:
      "Lengkapi formulir Inspeksi Kesehatan Lingkungan (IKL) sesuai jenis TPP. Artikel Dinkes DKI Jakarta mencantumkan nilai hasil IKL minimal 80.",
  },
  {
    nomor: "03",
    judul: "Pelatihan keamanan pangan",
    deskripsi:
      "Siapkan sertifikat pelatihan Keamanan Pangan Siap Saji (KPSS) atau sertifikat kompetensi yang sesuai bagi pengelola, penanggung jawab, dan penjamah pangan.",
  },
  {
    nomor: "04",
    judul: "Hasil pemeriksaan laboratorium",
    deskripsi:
      "Siapkan hasil pemeriksaan laboratorium sesuai persyaratan dan jenis TPP. Untuk Depot Air Minum (DAM), terdapat persyaratan khusus terkait air baku dan kualitas air minum.",
  },
];

const prosedur = [
  {
    nomor: "01",
    judul: "Periksa kategori dan persyaratan usaha",
    deskripsi:
      "Pastikan KBLI, skala usaha, tingkat risiko, dan jenis sertifikasi yang dibutuhkan sesuai ketentuan yang berlaku.",
  },
  {
    nomor: "02",
    judul: "Lengkapi dokumen dan persyaratan teknis",
    deskripsi:
      "Siapkan dokumen perizinan, hasil IKL, sertifikat pelatihan, serta hasil laboratorium apabila dipersyaratkan.",
  },
  {
    nomor: "03",
    judul: "Ajukan melalui OSS",
    deskripsi:
      "Ajukan permohonan pada sistem Online Single Submission (OSS) melalui menu Perizinan Berusaha untuk Menunjang Kegiatan Usaha (PB UMKU), sesuai prosedur yang tersedia.",
  },
  {
    nomor: "04",
    judul: "Jalani proses verifikasi",
    deskripsi:
      "Petugas berwenang melakukan verifikasi administrasi dan verifikasi lapangan sesuai ketentuan. Pelaku usaha perlu menindaklanjuti apabila ada dokumen atau kondisi yang harus diperbaiki.",
  },
  {
    nomor: "05",
    judul: "Penerbitan sertifikat",
    deskripsi:
      "Setelah persyaratan terpenuhi dan proses verifikasi selesai, rekomendasi diterbitkan oleh instansi berwenang sebagai dasar penerbitan SLHS sesuai prosedur yang berlaku.",
  },
];

function getStatusClass(value: string) {
  if (value.includes("SLHS")) return "status-slhs";
  if (value.includes("Label HSP")) return "status-hsp";
  return "status-none";
}

function AlurPenerbitanBagan() {
  return (
    <div className="flow-chart-card">
      <div className="flow-chart-header">
        <span className="flow-chart-badge">DIAGRAM ALUR</span>
        <h3>Alur Penerbitan SLHS</h3>
      </div>

      <div className="flow-chart-scroll">
        <svg
          viewBox="0 0 960 470"
          className="flow-chart-svg"
          role="img"
          aria-label="Diagram Alur Penerbitan SLHS"
        >
          <defs>
            <marker
              id="arrow-dark"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
            </marker>
          </defs>

          {/* ================= GARIS & PANAH ================= */}
          <line x1="120" y1="65" x2="215" y2="65" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />
          <line x1="510" y1="65" x2="625" y2="65" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />

          <path
            d="M 735 110 L 735 148 L 80 148 L 80 215"
            fill="none"
            stroke="#475569"
            strokeWidth="2.5"
            markerEnd="url(#arrow-dark)"
          />

          <path
            d="M 845 65 L 915 65 L 915 175 L 610 175 L 610 215"
            fill="none"
            stroke="#475569"
            strokeWidth="2.5"
            markerEnd="url(#arrow-dark)"
          />

          <line x1="530" y1="250" x2="435" y2="250" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />
          <line x1="690" y1="250" x2="765" y2="250" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />
          <line x1="610" y1="285" x2="610" y2="325" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />
          <line x1="270" y1="250" x2="155" y2="250" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />

          <path
            d="M 530 355 L 350 355 L 350 290"
            fill="none"
            stroke="#475569"
            strokeWidth="2.5"
            markerEnd="url(#arrow-dark)"
          />

          <path
            d="M 690 355 L 845 355 L 845 290"
            fill="none"
            stroke="#475569"
            strokeWidth="2.5"
            markerEnd="url(#arrow-dark)"
          />

          <path
            d="M 925 250 L 948 250 L 948 430 L 915 430"
            fill="none"
            stroke="#475569"
            strokeWidth="2.5"
            markerEnd="url(#arrow-dark)"
          />

          <line x1="720" y1="430" x2="575" y2="430" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />
          <line x1="390" y1="430" x2="135" y2="430" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />
          <line x1="80" y1="285" x2="80" y2="400" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow-dark)" />

          {/* ================= LABEL KEPUTUSAN ================= */}
          <rect x="595" y="136" width="90" height="22" rx="6" fill="#dc2626" />
          <text x="640" y="151" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Tidak Sesuai</text>

          <rect x="855" y="75" width="52" height="22" rx="6" fill="#176b50" />
          <text x="881" y="90" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">Sesuai</text>

          <rect x="365" y="344" width="150" height="22" rx="6" fill="#dc2626" />
          <text x="440" y="359" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">Perbaikan Tidak Dilakukan</text>

          <rect x="705" y="344" width="125" height="22" rx="6" fill="#176b50" />
          <text x="767" y="359" textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="700">Dilakukan Perbaikan</text>

          {/* ================= NODE / KOTAK TAHAPAN ================= */}
          <rect x="30" y="43" width="90" height="44" rx="22" fill="#104c3b" />
          <text x="75" y="70" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Mulai</text>

          <rect x="220" y="25" width="290" height="80" rx="14" fill="#176b50" />
          <text x="365" y="48" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Pelaku Usaha Mengajukan</text>
          <text x="365" y="66" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">SLHS melalui OSS PB-UMKU</text>
          <text x="365" y="84" textAnchor="middle" fill="#e2f1ec" fontSize="12">dengan Mengunggah Persyaratan</text>

          <rect x="630" y="25" width="215" height="80" rx="14" fill="#176b50" />
          <text x="737" y="52" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Verifikasi Persyaratan</text>
          <text x="737" y="70" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">yang Diunggah</text>

          <rect x="15" y="220" width="135" height="62" rx="12" fill="#dc2626" />
          <text x="82" y="247" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Permohonan</text>
          <text x="82" y="264" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Ditolak</text>

          <rect x="275" y="220" width="155" height="62" rx="12" fill="#facc15" />
          <text x="352" y="247" textAnchor="middle" fill="#1e293b" fontSize="12.5" fontWeight="700">Tidak Memenuhi</text>
          <text x="352" y="264" textAnchor="middle" fill="#1e293b" fontSize="12.5" fontWeight="700">Syarat</text>

          <rect x="535" y="220" width="150" height="62" rx="12" fill="#176b50" />
          <text x="610" y="247" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Verifikasi</text>
          <text x="610" y="264" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="700">Lapangan</text>

          <rect x="770" y="220" width="150" height="62" rx="12" fill="#facc15" />
          <text x="845" y="247" textAnchor="middle" fill="#1e293b" fontSize="12.5" fontWeight="700">Memenuhi</text>
          <text x="845" y="264" textAnchor="middle" fill="#1e293b" fontSize="12.5" fontWeight="700">Syarat (MS)</text>

          <rect x="535" y="330" width="150" height="54" rx="12" fill="#facc15" />
          <text x="610" y="353" textAnchor="middle" fill="#1e293b" fontSize="12.5" fontWeight="700">MS dengan</text>
          <text x="610" y="370" textAnchor="middle" fill="#1e293b" fontSize="12.5" fontWeight="700">Perbaikan</text>

          <rect x="725" y="398" width="185" height="64" rx="12" fill="#176b50" />
          <text x="817" y="420" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Pembuatan</text>
          <text x="817" y="436" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">Rekomendasi Teknis</text>

          <rect x="395" y="405" width="175" height="50" rx="12" fill="#16a34a" />
          <text x="482" y="435" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">SLHS Diterbitkan</text>

          <rect x="30" y="408" width="100" height="44" rx="22" fill="#104c3b" />
          <text x="80" y="435" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">Selesai</text>
        </svg>
      </div>
    </div>
  );
}

function PersyaratanProsedur() {
  return (
    <main className="slhs-guide">
      <header className="guide-hero">
        <Link to="/" className="guide-back">
          <span aria-hidden="true">←</span> Kembali ke Beranda
        </Link>

        <span className="guide-eyebrow">PANDUAN PELAKU USAHA</span>

        <h1>Persyaratan dan Prosedur SLHS</h1>

        <p>
          Kenali jenis usaha, persyaratan, dan tahapan pengajuan
          Sertifikat Laik Higiene Sanitasi untuk mendukung keamanan pangan.
        </p>
      </header>

      <section className="guide-section">
        <div className="guide-section-heading">
          <span className="guide-section-number">01</span>
          <div>
            <h2>Jenis TPP dan Kewajiban Sertifikasi</h2>
            <p>
              Kebutuhan sertifikasi ditentukan berdasarkan KBLI, skala
              usaha, dan tingkat risiko usaha.
            </p>
          </div>
        </div>

        <div className="guide-table-wrap">
          <table className="guide-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>KBLI</th>
                <th>Jenis Usaha</th>
                <th>Mikro</th>
                <th>Kecil</th>
                <th>Menengah</th>
                <th>Besar</th>
              </tr>
            </thead>

            <tbody>
              {jenisTPP.map((item, index) => (
                <tr key={item.kbli}>
                  <td className="guide-row-number">{index + 1}</td>
                  <td className="guide-kbli">{item.kbli}</td>
                  <td className="guide-business-name">{item.nama}</td>
                  <td className={getStatusClass(item.mikro)}>{item.mikro}</td>
                  <td className={getStatusClass(item.kecil)}>{item.kecil}</td>
                  <td className={getStatusClass(item.menengah)}>
                    {item.menengah}
                  </td>
                  <td className={getStatusClass(item.besar)}>{item.besar}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="guide-section">
        <div className="guide-section-heading">
          <span className="guide-section-number">02</span>
          <div>
            <h2>Persyaratan Pengajuan</h2>
            <p>
              Persiapkan dokumen berikut dengan menyesuaikannya pada
              kategori usaha dan ketentuan yang berlaku.
            </p>
          </div>
        </div>

        <div className="guide-requirements">
          {persyaratan.map((item) => (
            <article className="guide-requirement" key={item.nomor}>
              <span className="guide-card-number">{item.nomor}</span>
              <div>
                <h3>{item.judul}</h3>
                <p>{item.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="guide-section">
        <div className="guide-section-heading">
          <span className="guide-section-number">03</span>
          <div>
            <h2>Prosedur Pengajuan</h2>
            <p>
              Berikut gambaran umum tahapan pengajuan SLHS melalui sistem
              perizinan berusaha.
            </p>
          </div>
        </div>

        <div className="guide-timeline">
          {prosedur.map((item) => (
            <article className="guide-step" key={item.nomor}>
              <span className="guide-step-number">{item.nomor}</span>
              <div>
                <h3>{item.judul}</h3>
                <p>{item.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>

        <a
          className="guide-primary-button"
          href="https://oss.go.id/"
          target="_blank"
          rel="noreferrer"
        >
          Buka Portal OSS <span aria-hidden="true">↗</span>
        </a>

        <AlurPenerbitanBagan />

        <div className="video-container">
          <iframe
            src="https://drive.google.com/file/d/19LOU-ZBl6TxVsxvb6qoiD_t_JJNy2duE/preview"
            title="Video Panduan Pengajuan SLHS"
            allow="autoplay"
            allowFullScreen
          />
        </div>
      </section>

      <section className="guide-section">
        <div className="guide-section-heading">
          <span className="guide-section-number">04</span>
          <div>
            <h2>Masa Berlaku SLHS</h2>
            <p>
              SLHS berlaku
              selama 5 tahun sejak diterbitkan. Pengajuan perpanjangan
              disebutkan paling lambat 3 bulan sebelum masa berlaku
              berakhir.
            </p>
          </div>
        </div>
      </section>

      <section className="guide-legal">
        <span className="guide-eyebrow">REFERENSI REGULASI</span>
        <h2>Dasar Hukum</h2>
        <p>
          Informasi pada halaman ini merujuk pada publikasi Dinkes DKI
          Jakarta dan regulasi perizinan subsektor kesehatan.
        </p>

        <a
          href="https://peraturan.bpk.go.id/Details/319773/pp-no-28-tahun-2025"
          target="_blank"
          rel="noreferrer"
          className="guide-legal-link"
        >
          PP Nomor 28 Tahun 2025
          <span aria-hidden="true">↗</span>
        </a>

        <a
          href="https://jdih.kemkes.go.id/documents/peraturan-menteri-kesehatan-nomor-11-tahun-2025"
          target="_blank"
          rel="noreferrer"
          className="guide-legal-link"
        >
          Permenkes Nomor 11 Tahun 2025
          <span aria-hidden="true">↗</span>
        </a>

        <a
          href="https://dinkes.jakarta.go.id/index.php/berita/read/sertifikat-laik-higiene-sanitasi-slhs-bukti-tertulis-keamanan-pangan"
          target="_blank"
          rel="noreferrer"
          className="guide-legal-link"
        >
          Artikel SLHS — Dinkes DKI Jakarta
          <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="guide-footer">
        <h2>Masih memiliki pertanyaan?</h2>
        <p>
          Untuk informasi dan pendampingan, pelaku usaha dapat berkonsultasi
          dengan Puskesmas setempat atau Suku Dinas Kesehatan sesuai wilayah
          usaha.
        </p>

        <Link to="/" className="guide-secondary-button">
          Kembali ke Beranda
        </Link>
      </footer>
    </main>
  );
}

export default PersyaratanProsedur;