"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const finalPhrases = [
    "3 meses…",
    "e eu já te escolhi.",
    "Não porque foi rápido…",
    "mas porque foi real.",
];

export default function FinalSection() {
    const [currentPhrase, setCurrentPhrase] = useState(0);
    const [showButton, setShowButton] = useState(false);
    const [showFinalMessage, setShowFinalMessage] = useState(false);
    const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);

    useEffect(() => {
        if (currentPhrase < finalPhrases.length) {
            const timer = setTimeout(() => {
                setCurrentPhrase((prev) => prev + 1);
            }, 2000);
            return () => clearTimeout(timer);
        } else {
            const buttonTimer = setTimeout(() => {
                setShowButton(true);
            }, 1000);
            return () => clearTimeout(buttonTimer);
        }
    }, [currentPhrase]);

    useEffect(() => {
        if (showFinalMessage) {
            // Generate floating hearts
            const interval = setInterval(() => {
                setHearts((prev) => [
                    ...prev,
                    { id: Date.now(), x: Math.random() * 100 },
                ]);
            }, 500);

            // Limit hearts
            const cleanup = setInterval(() => {
                setHearts((prev) => prev.slice(-20));
            }, 5000);

            return () => {
                clearInterval(interval);
                clearInterval(cleanup);
            };
        }
    }, [showFinalMessage]);

    return (
        <section className="min-h-screen bg-black py-20 px-6 flex flex-col items-center justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
                {!showFinalMessage ? (
                    <motion.div
                        key="phrases"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center"
                    >
                        <div className="min-h-[200px] flex flex-col items-center justify-center">
                            {finalPhrases
                                .slice(0, currentPhrase)
                                .map((phrase, index) => (
                                    <motion.p
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 1 }}
                                        className="text-white/90 text-xl md:text-3xl font-light mb-4"
                                        style={{
                                            fontFamily:
                                                "'Cormorant Garamond', serif",
                                        }}
                                    >
                                        {phrase}
                                    </motion.p>
                                ))}
                        </div>

                        <AnimatePresence>
                            {showButton && (
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    onClick={() => setShowFinalMessage(true)}
                                    className="mt-12 px-8 py-4 bg-transparent border border-blue-400/50 text-blue-300 rounded-full 
                           hover:bg-blue-500/10 hover:border-blue-400 transition-all duration-300
                           text-lg font-light tracking-wide"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    Abre isso aqui ❤️
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        key="final"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="text-center relative z-10"
                    >
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="text-blue-300 text-2xl md:text-4xl font-light mb-6"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                            }}
                        >
                            &ldquo;Obrigado por esses 3 meses.&rdquo;
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 1.5 }}
                            className="text-white/80 text-xl md:text-3xl font-light"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                            }}
                        >
                            &ldquo;Eu quero muitos outros… com você.&rdquo;
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1, delay: 2.5 }}
                            className="mt-12"
                        >
                            <span className="text-6xl">❤️</span>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating hearts */}
            {showFinalMessage &&
                hearts.map((heart) => (
                    <motion.div
                        key={heart.id}
                        className="absolute text-blue-500/40 text-2xl pointer-events-none"
                        initial={{
                            bottom: -50,
                            left: `${heart.x}%`,
                            opacity: 0.6,
                        }}
                        animate={{
                            bottom: "100%",
                            opacity: 0,
                        }}
                        transition={{
                            duration: 8,
                            ease: "linear",
                        }}
                    >
                        ♥
                    </motion.div>
                ))}

            {/* Glow effect */}
            {showFinalMessage && (
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
                </div>
            )}
        </section>
    );
}
