"use client";

import { useState, useRef } from "react";
import OpeningSection from "@/components/OpeningSection";
import BeginningSection from "@/components/BeginningSection";
import TimelineSection from "@/components/TimelineSection";
import GallerySection from "@/components/GallerySection";
import DiscoverySection from "@/components/DiscoverySection";
import CounterSection from "@/components/CounterSection";
import LetterSection from "@/components/LetterSection";
import FutureCapsuleSection from "@/components/FutureCapsuleSection";
import FinalSection from "@/components/FinalSection";
import SurpriseButton from "@/components/SurpriseButton";
import MusicPlayer from "@/components/MusicPlayer";
import type { MusicPlayerHandle } from "@/components/MusicPlayer";

export default function Home() {
    const [hasStarted, setHasStarted] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const musicRef = useRef<MusicPlayerHandle>(null);

    const handleStart = () => {
        setHasStarted(true);
        // Play music immediately from user click (bypasses browser autoplay block)
        musicRef.current?.play();
        setTimeout(() => setShowContent(true), 500);
    };

    return (
        <main className="bg-black min-h-screen">
            {/* Opening cinematic */}
            {!hasStarted && <OpeningSection onStart={handleStart} />}

            {/* Music player - preloads audio, plays instantly on click */}
            <MusicPlayer ref={musicRef} visible={showContent} />

            {/* Main content */}
            {showContent && (
                <>
                    {/* Section 1 - O Começo de Tudo */}
                    <BeginningSection />

                    {/* Section 2 - Timeline */}
                    <TimelineSection />

                    {/* Section 3 - Gallery */}
                    <GallerySection />

                    {/* Section 4 - Discoveries */}
                    <DiscoverySection />

                    {/* Section 5 - Counter */}
                    <CounterSection />

                    {/* Section 6 - Letter */}
                    <LetterSection />

                    {/* Extra - Future Capsule */}
                    <FutureCapsuleSection />

                    {/* Final Section */}
                    <FinalSection />

                    {/* Surprise Button */}
                    <SurpriseButton />

                    {/* Footer */}
                    <footer className="py-8 bg-black text-center">
                        <p
                            className="text-white/20 text-sm font-light"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                            }}
                        >
                            Feito com ❤️ para você
                        </p>
                    </footer>
                </>
            )}
        </main>
    );
}
