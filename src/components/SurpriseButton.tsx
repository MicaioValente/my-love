"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function SurpriseButton() {
    const [isClicked, setIsClicked] = useState(false);

    return (
        <section className="py-16 px-6 bg-black flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
                {!isClicked ? (
                    <motion.button
                        key="button"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsClicked(true)}
                        className="text-white/30 hover:text-white/60 text-sm font-light transition-colors duration-300"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                        clica aqui se você estiver sorrindo 😳
                    </motion.button>
                ) : (
                    <motion.div
                        key="message"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center"
                    >
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-rose-300 text-xl md:text-2xl font-light"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                            }}
                        >
                            Pronto… agora eu também tô. 😊
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-4 text-rose-400/60 text-3xl"
                        >
                            ❤️
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
