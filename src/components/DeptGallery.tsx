import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

interface DeptGalleryProps {
  images: { src: string; caption?: string }[];
  title?: string;
}

const DeptGallery = ({ images, title = "Department Gallery" }: DeptGalleryProps) => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!images.length) return null;

  const prev = () => setLightbox((i) => (i! > 0 ? i! - 1 : images.length - 1));
  const next = () => setLightbox((i) => (i! < images.length - 1 ? i! + 1 : 0));

  return (
    <section className="mt-12">
      <div className="flex items-center gap-3 mb-6">
        <Images className="w-7 h-7 text-accent" />
        <h2 className="text-2xl font-bold text-foreground font-heading">{title}</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className="group relative aspect-video overflow-hidden rounded-lg border border-border hover:border-accent/40 transition-colors"
          >
            <img
              src={img.src}
              alt={img.caption || `Photo ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {img.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-xs font-sans px-2 py-1 translate-y-full group-hover:translate-y-0 transition-transform">
                {img.caption}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-accent transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X className="w-7 h-7" />
          </button>
          <button
            className="absolute left-4 text-white hover:text-accent transition-colors"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft className="w-9 h-9" />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].caption || `Photo ${lightbox + 1}`}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-4 text-white hover:text-accent transition-colors"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight className="w-9 h-9" />
          </button>
          {images[lightbox].caption && (
            <p className="absolute bottom-4 text-white/80 text-sm font-sans">
              {images[lightbox].caption}
            </p>
          )}
          <p className="absolute top-4 left-4 text-white/50 text-xs font-sans">
            {lightbox + 1} / {images.length}
          </p>
        </div>
      )}
    </section>
  );
};

export default DeptGallery;
