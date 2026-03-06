"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

export default function FutureCapsuleSection() {
    return (
        <section className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-neutral-900 py-20 px-6 flex flex-col items-center justify-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-2xl mx-auto text-center"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-5xl mb-8"
                >
                    💫
                </motion.div>

                <h2
                    className="text-3xl md:text-4xl text-blue-300/80 mb-4 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    Cápsula do Futuro
                </h2>

                <p
                    className="text-white/50 text-lg mb-12 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    Coisas que eu ainda quero viver com você
                </p>

                <div className="space-y-4">
                    {siteConfig.futureCapsule.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            viewport={{ once: true }}
                            whileHover={{ x: 10 }}
                            className="relative group"
                        >
                            <div className="flex items-center gap-4 bg-neutral-900/50 backdrop-blur-sm border border-white/5 hover:border-blue-500/20 rounded-xl p-6 transition-all duration-300">
                                <div className="w-3 h-3 rounded-full bg-blue-500/50 group-hover:bg-blue-400 transition-colors flex-shrink-0" />
                                <p
                                    className="text-white/70 text-lg font-light text-left"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {item}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="text-white/40 text-base mt-12 font-light italic"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    ...e muito mais que a gente ainda vai descobrir juntos.
                </motion.p>
            </motion.div>
        </section>
    );
}
