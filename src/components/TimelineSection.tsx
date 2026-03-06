"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";

export default function TimelineSection() {
    return (
        <section className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-950 to-black py-20 px-6">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto"
            >
                <h2
                    className="text-3xl md:text-4xl text-blue-300/80 text-center mb-16 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    3 Meses, Vários Mundos
                </h2>

                <div className="relative">
                    {/* Linha central */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-blue-500/50 via-blue-400/30 to-transparent hidden md:block" />

                    {siteConfig.timelineMoments.map((moment, index) => (
                        <motion.div
                            key={moment.id}
                            initial={{
                                opacity: 0,
                                x: index % 2 === 0 ? -50 : 50,
                            }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className={`relative mb-16 md:mb-24 ${
                                index % 2 === 0 ? "md:pr-[55%]" : "md:pl-[55%]"
                            }`}
                        >
                            {/* Ponto na timeline */}
                            <motion.div
                                className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full z-10"
                                whileInView={{ scale: [0, 1.2, 1] }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                            >
                                <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-30" />
                            </motion.div>

                            <div
                                className={`bg-neutral-900/50 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-blue-500/20 transition-colors duration-300 ${
                                    index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                                }`}
                            >
                                <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-4">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        transition={{ duration: 0.5 }}
                                        className="w-full h-full"
                                    >
                                        <Image
                                            src={moment.image}
                                            alt={moment.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </motion.div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                </div>

                                <h3
                                    className="text-xl md:text-2xl text-blue-300 mb-3 font-light"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {moment.title}
                                </h3>

                                <p
                                    className="text-white/70 text-base md:text-lg font-light leading-relaxed whitespace-pre-line"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {moment.text}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
