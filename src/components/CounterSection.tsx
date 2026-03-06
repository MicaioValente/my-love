"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { siteConfig } from "@/config/siteConfig";

interface TimeLeft {
    months: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function CounterSection() {
    const [timeElapsed, setTimeElapsed] = useState<TimeLeft>({
        months: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const calculateTime = () => {
            const now = new Date();
            const start = siteConfig.startDate;

            const diff = now.getTime() - start.getTime();

            const seconds = Math.floor(diff / 1000);
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);

            // Calculate months more accurately
            let months = (now.getFullYear() - start.getFullYear()) * 12;
            months += now.getMonth() - start.getMonth();
            if (now.getDate() < start.getDate()) {
                months--;
            }

            // Calculate remaining days after months
            const lastMonthDate = new Date(
                now.getFullYear(),
                now.getMonth(),
                start.getDate(),
            );
            if (lastMonthDate > now) {
                lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
            }
            const remainingDays = Math.floor(
                (now.getTime() - lastMonthDate.getTime()) /
                    (1000 * 60 * 60 * 24),
            );

            setTimeElapsed({
                months: months,
                days: remainingDays,
                hours: hours % 24,
                minutes: minutes % 60,
                seconds: seconds % 60,
            });
        };

        calculateTime();
        const interval = setInterval(calculateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const timeUnits = [
        {
            value: timeElapsed.months,
            label: timeElapsed.months === 1 ? "mês" : "meses",
        },
        {
            value: timeElapsed.days,
            label: timeElapsed.days === 1 ? "dia" : "dias",
        },
        {
            value: timeElapsed.hours,
            label: timeElapsed.hours === 1 ? "hora" : "horas",
        },
        {
            value: timeElapsed.minutes,
            label: timeElapsed.minutes === 1 ? "minuto" : "minutos",
        },
        {
            value: timeElapsed.seconds,
            label: timeElapsed.seconds === 1 ? "segundo" : "segundos",
        },
    ];

    return (
        <section className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-neutral-900 py-20 px-6 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background hearts */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-blue-500/10 text-6xl"
                        style={{
                            left: `${10 + i * 12}%`,
                            top: `${20 + (i % 3) * 30}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.1, 0.2, 0.1],
                        }}
                        transition={{
                            duration: 4 + i,
                            repeat: Infinity,
                            delay: i * 0.5,
                        }}
                    >
                        ♥
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="text-center relative z-10"
            >
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-blue-400 text-2xl mb-8"
                >
                    ❤️
                </motion.p>

                <h2
                    className="text-2xl md:text-3xl text-white/70 mb-12 font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    Estamos juntos há:
                </h2>

                <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
                    {timeUnits.map((unit, index) => (
                        <motion.div
                            key={unit.label}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center"
                        >
                            <motion.div
                                className="w-20 h-20 md:w-28 md:h-28 bg-neutral-900/80 backdrop-blur-sm border border-blue-500/20 rounded-2xl flex items-center justify-center mb-2"
                                whileHover={{
                                    scale: 1.05,
                                    borderColor: "rgba(96, 165, 250, 0.5)",
                                }}
                            >
                                <span
                                    className="text-3xl md:text-5xl text-blue-300 font-light"
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond', serif",
                                    }}
                                >
                                    {unit.value}
                                </span>
                            </motion.div>
                            <span
                                className="text-white/50 text-sm md:text-base font-light"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                }}
                            >
                                {unit.label}
                            </span>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="text-white/60 text-lg md:text-xl font-light max-w-lg mx-auto"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                    &ldquo;E em 3 meses… você já virou parte da minha
                    vida.&rdquo;
                </motion.p>
            </motion.div>
        </section>
    );
}
