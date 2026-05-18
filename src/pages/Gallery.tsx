import { useState } from "react";
import PageLayout from "@/components/PageLayout";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import gen1 from "@/assets/general/image1.png";
import gen2 from "@/assets/general/image2.png";
import gen3 from "@/assets/general/image3.png";
import gen4 from "@/assets/general/image4.png";
import gen5 from "@/assets/general/image5.png";
import gen6 from "@/assets/general/image6.png";
import gen7 from "@/assets/general/pic8.jpeg";
import gen8 from "@/assets/general/pic9.jpeg";
import gen9 from "@/assets/general/pic10.jpeg";
import gen10 from "@/assets/general/pic11.jpeg";
import gen11 from "@/assets/general/WhatsApp Image 2026-04-06 at 5.10.40 PM.jpeg";
import gen12 from "@/assets/general/WhatsApp Image 2026-04-06 at 5.10.41 PM.jpeg";
import gen13 from "@/assets/general/WhatsApp Image 2026-04-06 at 5.10.42 PM.jpeg";
import gen14 from "@/assets/general/WhatsApp Image 2026-04-06 at 5.10.43 PM (1).jpeg";
import gen15 from "@/assets/general/WhatsApp Image 2026-04-06 at 5.10.43 PM.jpeg";
import gen16 from "@/assets/general/WhatsApp Image 2026-04-06 at 5.10.45 PM.jpeg";

const photos = [
  { src: gen1, caption: "Campus" },
  { src: gen2, caption: "Campus" },
  { src: gen3, caption: "Campus" },
  { src: gen4, caption: "Campus" },
  { src: gen5, caption: "Campus" },
  { src: gen6, caption: "Campus" },
  { src: gen7, caption: "College Event" },
  { src: gen8, caption: "College Event" },
  { src: gen9, caption: "College Event" },
  { src: gen10, caption: "College Event" },
  { src: gen11, caption: "College" },
  { src: gen12, caption: "College" },
  { src: gen13, caption: "College" },
  { src: gen14, caption: "College" },
  { src: gen15, caption: "College" },
  { src: gen16, caption: "College" },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = () => setLightbox((i) => (i! > 0 ? i! - 1 : photos.length - 1));
  const next = () => setLightbox((i) => (i! < photos.length - 1 ? i! + 1 : 0));

  return (
    <PageLayout title="Gallery" subtitle="Photos from Shreenivasa Polytechnic College">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {photos.map((photo, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className="group relative aspect-video overflow-hidden rounded-lg border border-border hover:border-accent/40 transition-colors"
          >
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-xs font-sans px-2 py-1 translate-y-full group-hover:translate-y-0 transition-transform">
              {photo.caption}
            </div>
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-4 right-4 text-white hover:text-accent transition-colors" onClick={() => setLightbox(null)}>
            <X className="w-7 h-7" />
          </button>
          <button className="absolute left-4 text-white hover:text-accent transition-colors" onClick={(e) => { e.stopPropagation(); prev(); }}>
            <ChevronLeft className="w-9 h-9" />
          </button>
          <img
            src={photos[lightbox].src}
            alt={photos[lightbox].caption}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button className="absolute right-4 text-white hover:text-accent transition-colors" onClick={(e) => { e.stopPropagation(); next(); }}>
            <ChevronRight className="w-9 h-9" />
          </button>
          <p className="absolute bottom-4 text-white/80 text-sm font-sans">{photos[lightbox].caption}</p>
          <p className="absolute top-4 left-4 text-white/50 text-xs font-sans">{lightbox + 1} / {photos.length}</p>
        </div>
      )}
    </PageLayout>
  );
};

export default Gallery;
