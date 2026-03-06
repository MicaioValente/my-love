"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";

const letterContent = `Amor,

eu sei que ainda é recente…
mas tem coisas que não precisam de muito tempo pra ser verdade.

Em 3 meses, você me deu risadas, calma, vontade de futuro…
e um sentimento que eu não quero deixar escapar.

Se isso é só o começo…
eu quero ver o resto da história com você.`;

export default function LetterSection() {
    const [displayedText, setDisplayedText] = useState("");
    const [isInView, setIsInView] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !isInView) {
                    setIsInView(true);
                }
            },
            { threshold: 0.3 },
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [isInView]);

    useEffect(() => {
        if (!isInView) return;

        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex < letterContent.length) {
                setDisplayedText(letterContent.slice(0, currentIndex + 1));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 40);

        return () => clearInterval(interval);
    }, [isInView]);

    return (
        <section
            ref={sectionRef}
            className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-950 to-black py-20 px-6 flex flex-col items-center justify-center"
        >
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-2xl mx-auto"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    {/* Paper effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-50/5 to-orange-50/5 rounded-3xl transform rotate-1" />
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-50/3 to-orange-50/3 rounded-3xl transform -rotate-1" />

                    <div className="relative bg-neutral-900/80 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12">
                        {/* Decorative elements */}
                        <div className="absolute top-4 left-4 text-blue-400/20 text-6xl">
                            ❤
                        </div>
                        <div className="absolute bottom-4 right-4 text-blue-400/20 text-4xl">
                            ✦
                        </div>

                        <h2
                            className="text-2xl md:text-3xl text-blue-300/80 text-center mb-8 font-light"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                            }}
                        >
                            Uma Carta Pra Você
                        </h2>

                        <div className="min-h-[300px] md:min-h-[350px]">
                            <p
                                className="text-white/80 text-lg md:text-xl font-light leading-relaxed whitespace-pre-line"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                }}
                            >
                                {displayedText}
                                {displayedText.length <
                                    letterContent.length && (
                                    <span className="animate-pulse text-blue-400">
                                        |
                                    </span>
                                )}
                            </p>
                        </div>

                        {/* Signature */}
                        {displayedText.length === letterContent.length && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="mt-8 text-right"
                            >
                                <p
                                    className="text-blue-300/60 text-lg italic"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    Com amor,
                                </p>
                                <p
                                    className="text-blue-300/60 text-lg italic"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    Seu ❤️
                                </p>
                            </motion.div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
