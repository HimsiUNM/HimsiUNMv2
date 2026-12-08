import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function YoutubeVideo() {
  return (
    <section id="video" className="py-16 md:py-24 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Profil Himpunan Mahasiswa Sistem Informasi
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Kenali visi, misi, divisi, serta berbagai aktivitas HIMSI Universitas Nusa Mandiri.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg fade-in">
          <div className="relative aspect-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/Js8oJGAUOy0"
              title="Video HIMSI"
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8 fade-in">
          <Link
            href="/kepengurusan/struktur-organisasi"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition"
          >
            Kenali Struktur Organisasi
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/pendaftaran"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition"
          >
            Gabung Menjadi Anggota
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
