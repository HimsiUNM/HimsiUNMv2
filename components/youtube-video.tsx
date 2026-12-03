export default function YoutubeVideo() {
  return (
    <section id="video" className="py-16 md:py-24 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Video HIMSI
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Saksikan dokumentasi dan cerita terbaru dari HIMSI UNM.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg fade-in">
          <div className="relative aspect-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/o-oRT9PpZ3E"
              title="Video HIMSI"
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
