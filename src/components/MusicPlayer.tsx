"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    useState,
    useRef,
    useEffect,
    forwardRef,
    useImperativeHandle,
} from "react";
import { siteConfig } from "@/config/siteConfig";

export interface MusicPlayerHandle {
    play: () => void;
}

interface MusicPlayerProps {
    visible?: boolean;
}

const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
    function MusicPlayer({ visible = true }, ref) {
        const [isPlaying, setIsPlaying] = useState(false);
        const [isMuted, setIsMuted] = useState(false);
        const volume = 0.3; // Fixed volume level
        const audioRef = useRef<HTMLAudioElement>(null);

        useImperativeHandle(ref, () => ({
            play: () => {
                if (audioRef.current) {
                    audioRef.current
                        .play()
                        .then(() => setIsPlaying(true))
                        .catch(() => setIsPlaying(false));
                }
            },
        }));

        useEffect(() => {
            if (audioRef.current) {
                audioRef.current.volume = volume;
            }
        }, [volume]);

        const togglePlay = () => {
            if (audioRef.current) {
                if (isPlaying) {
                    audioRef.current.pause();
                } else {
                    audioRef.current.play();
                }
                setIsPlaying(!isPlaying);
            }
        };

        const toggleMute = () => {
            if (audioRef.current) {
                audioRef.current.muted = !isMuted;
                setIsMuted(!isMuted);
            }
        };

        return (
            <>
                <audio
                    ref={audioRef}
                    src={siteConfig.backgroundMusic}
                    loop
                    preload="auto"
                />

                {visible && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 1 }}
                        className="fixed bottom-6 right-6 z-40 flex items-center gap-2"
                    >
                        <AnimatePresence>
                            {isPlaying && (
                                <motion.div
                                    initial={{ opacity: 0, width: 0 }}
                                    animate={{ opacity: 1, width: "auto" }}
                                    exit={{ opacity: 0, width: 0 }}
                                    className="flex items-center gap-1 mr-2"
                                >
                                    {[...Array(4)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="w-1 bg-blue-400/60 rounded-full"
                                            animate={{
                                                height: [8, 16, 8],
                                            }}
                                            transition={{
                                                duration: 0.5,
                                                repeat: Infinity,
                                                delay: i * 0.1,
                                            }}
                                        />
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={toggleMute}
                            className="w-10 h-10 rounded-full bg-neutral-900/80 backdrop-blur-sm border border-white/10 hover:border-blue-500/30 flex items-center justify-center text-white/60 hover:text-white transition-all duration-300"
                        >
                            {isMuted ? "🔇" : "🔊"}
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={togglePlay}
                            className="w-12 h-12 rounded-full bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 hover:bg-blue-500/30 flex items-center justify-center text-white transition-all duration-300"
                        >
                            {isPlaying ? "⏸" : "▶"}
                        </motion.button>
                    </motion.div>
                )}
            </>
        );
    },
);

export default MusicPlayer;
