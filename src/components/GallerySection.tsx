import Image from "next/image";
import { siteConfig } from "@/config/site";

const galleryItems = [
  {
    src: "/images/about-drilling-site.jpg",
    title: "Heavy-Duty Truck Mounted Rig",
    caption: "Deep hard-rock drilling for farms, layouts, and industries",
  },
  {
    src: "/images/gallery-crawler-rig.jpg",
    title: "Compact Residential Rig",
    caption: "Safe, clean operation inside tight residential compounds",
  },
  {
    src: "/images/gallery-flushing.jpg",
    title: "High-Pressure Borewell Flushing",
    caption: "Air-compressor cleaning to restore strong water flow",
  },
];

export function GallerySection() {
  return (
    <section id="gallery" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-[#54a418] uppercase">
              Work Gallery
            </p>
            <h2 className="mt-1.5 text-2xl font-bold text-[#164e78] sm:text-3xl">
              Our Drilling Fleet &amp; Field Operations
            </h2>
            <div className="mt-3 h-1 w-16 bg-[#54a418]" />
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Equipment deployed across {siteConfig.regionPlaceholder}. Replace
            with your own field photographs anytime.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <figure
              key={item.title}
              className="overflow-hidden rounded border border-slate-200 bg-white"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.src}
                  alt={item.title}
                  width={640}
                  height={480}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-100 p-4">
                <h3 className="text-sm font-bold text-[#164e78]">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-600">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
