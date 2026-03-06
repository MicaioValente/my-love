"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface OpeningSectionProps {
    onStart: () => void;
}

const openingTexts = [
    "Tem gente que demora anos…",
    "pra sentir o que eu senti em pouco tempo.",
    "",
    "E mesmo sendo só 3 meses…",
    "você já mudou meu jeito de ver a vida.",
];

// Fixed heart positions to avoid hydration mismatch
const HEART_POSITIONS = [
    { initialX: 100, duration: 18 },
    { initialX: 300, duration: 22 },
    { initialX: 500, duration: 16 },
    { initialX: 700, duration: 20 },
    { initialX: 200, duration: 24 },
    { initialX: 600, duration: 19 },
];

export default function OpeningSection({ onStart }: OpeningSectionProps) {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [showButton, setShowButton] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (currentTextIndex < openingTexts.length) {
            const timer = setTimeout(() => {
                setCurrentTextIndex((prev) => prev + 1);
            }, 2500);
            return () => clearTimeout(timer);
        } else {
            const buttonTimer = setTimeout(() => {
                setShowButton(true);
            }, 1000);
            return () => clearTimeout(buttonTimer);
        }
    }, [currentTextIndex]);

    const handleStart = () => {
        setIsComplete(true);
        setTimeout(onStart, 1000);
    };

    return (
        <AnimatePresence>
            {!isComplete && (
                <motion.section
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center px-6"
                >
                    <div className="text-center max-w-2xl h-48 flex flex-col justify-center">
                        <AnimatePresence mode="wait">
                            {openingTexts
                                .slice(0, currentTextIndex)
                                .map((text, index) => (
                                    <motion.p
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 1 }}
                                        className={`text-white/90 text-xl md:text-2xl font-light leading-relaxed ${
                                            text === "" ? "h-8" : ""
                                        }`}
                                        style={{
                                            fontFamily:
                                                "'Cormorant Garamond', serif",
                                        }}
                                    >
                                        {text}
                                    </motion.p>
                                ))}
                        </AnimatePresence>
                    </div>

                    <AnimatePresence>
                        {showButton && (
                            <motion.button
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.5 }}
                                onClick={handleStart}
                                className="mt-12 px-8 py-4 bg-transparent border border-blue-400/50 text-blue-300 rounded-full 
                         hover:bg-blue-500/10 hover:border-blue-400 transition-all duration-300
                         text-lg font-light tracking-wide"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                }}
                            >
                                Começar nossa história ❤️
                            </motion.button>
                        )}
                    </AnimatePresence>

                    {/* Floating hearts background */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        {HEART_POSITIONS.map((heart, i) => (
                            <motion.div
                                key={i}
                                className="absolute text-blue-500/20 text-2xl"
                                initial={{
                                    x: heart.initialX,
                                    y: 1000,
                                }}
                                animate={{
                                    y: -50,
                                }}
                                transition={{
                                    duration: heart.duration,
                                    repeat: Infinity,
                                    delay: i * 2,
                                    ease: "linear",
                                }}
                            >
                                ♥
                            </motion.div>
                        ))}
                    </div>
                </motion.section>
            )}
        </AnimatePresence>
    );
}
