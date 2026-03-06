"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

export default function DiscoverySection() {
    return (
        <section className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-950 to-black py-20 px-6 flex flex-col items-center justify-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto text-center"
            >
                <h2
                    className="text-3xl md:text-4xl text-blue-300/80 mb-16 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    O Que Eu Descobri Em 3 Meses
                </h2>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    {siteConfig.discoveries.map((discovery, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02, y: -5 }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-400/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative bg-neutral-900/50 backdrop-blur-sm border border-white/5 hover:border-blue-500/30 rounded-2xl p-8 transition-all duration-300">
                                <div className="absolute top-4 left-4 text-blue-400/30 text-4xl">
                                    ♥
                                </div>
                                <p
                                    className="text-white/80 text-lg md:text-xl font-light leading-relaxed pt-4"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {discovery}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
