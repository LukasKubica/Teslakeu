import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { X } from "lucide-react";

// Sample gallery images - these can be updated with actual Tesla images
const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1561580125-028ee3bd62eb?q=80&w=1000&auto=format&fit=crop",
    alt: "Tesla Model 3 Front View",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1563720223185-11069f344591?q=80&w=1000&auto=format&fit=crop",
    alt: "Tesla Model 3 Side View",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1554744512-d6c603f27c54?q=80&w=1000&auto=format&fit=crop",
    alt: "Tesla Model 3 Interior",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1620891549220-62f0a1a6ca8b?q=80&w=1000&auto=format&fit=crop",
    alt: "Tesla Model 3 Performance",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1580274437636-1c384e969919?q=80&w=1000&auto=format&fit=crop",
    alt: "Tesla Model 3 Rear View",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1000&auto=format&fit=crop",
    alt: "Tesla Model 3 Driving",
  },
];

export default function GallerySection() {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (id: number) => {
    setSelectedImage(id);
    document.body.style.overflow = "hidden"; // Prevent scrolling when lightbox is open
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = ""; // Restore scrolling
  };

  // Close lightbox when clicking outside the image
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeLightbox();
    }
  };

  return (
    <section id="gallery" className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t("Naša flotila", "Our Fleet")}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t(
              "Prehliadka nášho čierneho Tesla Model 3 Performance v rôznych uhloch a pohľadoch.",
              "Browse our Black Tesla Model 3 Performance from various angles and views."
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              onClick={() => openLightbox(image.id)}
            >
              <div className="aspect-w-16 aspect-h-9 relative">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={handleBackdropClick}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-70 transition-colors"
              aria-label="Close"
            >
              <X size={24} />
            </button>
            <div className="max-w-screen-xl max-h-screen">
              <img
                src={galleryImages.find((img) => img.id === selectedImage)?.src}
                alt={galleryImages.find((img) => img.id === selectedImage)?.alt}
                className="max-w-full max-h-[90vh] object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}