"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

const typingText = `Três meses atrás eu não imaginava…
que alguém ia virar tão importante pra mim tão rápido.`;

export default function BeginningSection() {
    const [displayedText, setDisplayedText] = useState("");
    const [isTypingComplete, setIsTypingComplete] = useState(false);

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex < typingText.length) {
                setDisplayedText(typingText.slice(0, currentIndex + 1));
                currentIndex++;
            } else {
                setIsTypingComplete(true);
                clearInterval(interval);
            }
        }, 50);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-neutral-900 py-20 px-6 flex flex-col items-center justify-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-3xl text-center mb-16"
            >
                <h2
                    className="text-3xl md:text-4xl text-blue-300/80 mb-8 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    O Começo de Tudo
                </h2>

                <p
                    className="text-white/80 text-xl md:text-2xl font-light leading-relaxed whitespace-pre-line min-h-[100px]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    {displayedText}
                    <span className="animate-pulse">|</span>
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                viewport={{ once: true }}
                className="relative w-full max-w-lg aspect-[4/3] rounded-lg overflow-hidden shadow-2xl shadow-blue-500/10"
            >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                <motion.div
                    animate={isTypingComplete ? { scale: [1, 1.05, 1] } : {}}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="w-full h-full"
                >
                    <Image
                        src="/photos/20260208_154953.jpg"
                        alt="Nosso começo"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
                <p
                    className="absolute bottom-4 left-4 right-4 text-white/70 text-sm italic z-20"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    Onde tudo começou...
                </p>
            </motion.div>
        </section>
    );
}
