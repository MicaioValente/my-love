"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/siteConfig";

const floatingTexts = [
    "A parte mais linda é que isso aqui é só o começo.",
    "3 meses… e eu já tenho memórias que eu não quero perder nunca.",
];

export default function GallerySection() {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const handlePrevious = () => {
        if (selectedImage !== null) {
            setSelectedImage(
                selectedImage === 0
                    ? siteConfig.galleryPhotos.length - 1
                    : selectedImage - 1,
            );
        }
    };

    const handleNext = () => {
        if (selectedImage !== null) {
            setSelectedImage(
                selectedImage === siteConfig.galleryPhotos.length - 1
                    ? 0
                    : selectedImage + 1,
            );
        }
    };

    return (
        <section className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-neutral-900 py-20 px-6">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-6xl mx-auto"
            >
                <h2
                    className="text-3xl md:text-4xl text-rose-300/80 text-center mb-8 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    Memórias em Construção
                </h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="text-center text-white/60 text-lg md:text-xl mb-12 font-light italic"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    {floatingTexts[0]}
                </motion.p>

                {/* Gallery Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {siteConfig.galleryPhotos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.03, zIndex: 10 }}
                            onClick={() => setSelectedImage(index)}
                            className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                        >
                            <Image
                                src={photo.src}
                                alt={photo.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-white text-3xl">♥</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="text-center text-white/60 text-lg md:text-xl mt-12 font-light italic"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    {floatingTexts[1]}
                </motion.p>
            </motion.div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative w-full max-w-4xl aspect-square mx-4"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={
                                    siteConfig.galleryPhotos[selectedImage].src
                                }
                                alt={
                                    siteConfig.galleryPhotos[selectedImage].alt
                                }
                                fill
                                className="object-contain"
                            />
                        </motion.div>

                        {/* Navigation */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handlePrevious();
                            }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl p-4 transition-colors"
                        >
                            ←
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                handleNext();
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl p-4 transition-colors"
                        >
                            →
                        </button>

                        {/* Close button */}
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 text-white/70 hover:text-white text-2xl p-4 transition-colors"
                        >
                            ✕
                        </button>

                        {/* Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-sm">
                            {selectedImage + 1} /{" "}
                            {siteConfig.galleryPhotos.length}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
