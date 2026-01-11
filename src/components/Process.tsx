"use client";

import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Upload Footage",
        description: "Securely upload your raw footage through our encrypted portal. We support all major formats.",
        icon: (
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "Creative Brief",
        description: "Share your vision with us. We discuss style preferences, music, pacing, and desired outcomes.",
        icon: (
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "The Magic",
        description: "Our expert editors work their magic—color grading, transitions, effects, and audio mixing.",
        icon: (
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
        ),
    },
    {
        number: "04",
        title: "Revision & Polish",
        description: "Review the first cut and request revisions. We refine until it's absolutely perfect.",
        icon: (
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
        ),
    },
    {
        number: "05",
        title: "Final Delivery",
        description: "Receive your polished video in multiple formats, ready to publish across all platforms.",
        icon: (
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    },
];

export default function Process() {
    return (
        <section id="process" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
            {/* Background Grid Pattern */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                    backgroundSize: "50px 50px",
                }}
            />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                        Our Process
                    </span>
                    <h2 className="heading-lg text-white mt-3 mb-4">
                        From Raw to <span className="text-gradient-accent">Remarkable</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A streamlined workflow designed to deliver exceptional results, every single time.
                    </p>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent/50 to-accent/10 md:-translate-x-px" />

                    {/* Steps */}
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`relative flex items-center gap-8 mb-16 last:mb-0 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                }`}
                        >
                            {/* Timeline Node */}
                            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                                <motion.div
                                    whileInView={{ scale: [0, 1.2, 1] }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                                    className="w-4 h-4 rounded-full bg-accent shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                                />
                            </div>

                            {/* Content Card */}
                            <div className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="bg-[#141414] rounded-2xl p-8 border border-white/5 hover:border-accent/30 transition-all duration-300 group"
                                >
                                    <div className="flex items-start gap-6">
                                        {/* Icon */}
                                        <motion.div
                                            whileHover={{ rotate: 5 }}
                                            className="flex-shrink-0 w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors"
                                        >
                                            {step.icon}
                                        </motion.div>

                                        <div className="flex-1">
                                            {/* Step Number */}
                                            <span className="text-accent/60 text-sm font-mono">
                                                Step {step.number}
                                            </span>

                                            {/* Title */}
                                            <h3 className="heading-md text-white mt-1 mb-3">
                                                {step.title}
                                            </h3>

                                            {/* Description */}
                                            <p className="text-gray-400 leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Spacer for alternating layout */}
                            <div className="hidden md:block flex-1" />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mt-20"
                >
                    <a href="#contact" className="btn-primary inline-flex items-center gap-2">
                        Start Your Project
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
