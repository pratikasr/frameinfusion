"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const services = [
    {
        id: "wedding",
        title: "Wedding Editing",
        description: "Cinematic wedding films that capture every magical moment with elegance and emotion.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
        color: "from-pink-500/20 to-rose-500/20",
        accentColor: "#ec4899",
    },
    {
        id: "corporate",
        title: "Corporate B2B",
        description: "Professional corporate videos that elevate your brand and drive business results.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
        color: "from-blue-500/20 to-cyan-500/20",
        accentColor: "#3b82f6",
    },
    {
        id: "youtube",
        title: "YouTube Editing",
        description: "High-retention edits designed to hook viewers and maximize watch time on every video.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80",
        color: "from-red-500/20 to-orange-500/20",
        accentColor: "#ef4444",
    },
    {
        id: "reels",
        title: "Reels & Shorts",
        description: "Scroll-stopping short-form content optimized for virality on Instagram and TikTok.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&q=80",
        color: "from-purple-500/20 to-violet-500/20",
        accentColor: "#8b5cf6",
    },
    {
        id: "political",
        title: "Political Campaigns",
        description: "Compelling political ads and campaign videos that resonate and drive action.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
            </svg>
        ),
        image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
        color: "from-amber-500/20 to-yellow-500/20",
        accentColor: "#f59e0b",
    },
    {
        id: "content",
        title: "Content Creation",
        description: "End-to-end content packages for creators who want to scale their production.",
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        ),
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80",
        color: "from-emerald-500/20 to-teal-500/20",
        accentColor: "#10b981",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

export default function Services() {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    return (
        <section id="services" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                        Our Services
                    </span>
                    <h2 className="heading-lg text-white mt-3 mb-4">
                        Crafted for Every <span className="text-gradient-accent">Vision</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        From intimate weddings to viral content, we bring expertise and passion to every project.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {services.map((service) => (
                        <motion.div
                            key={service.id}
                            variants={itemVariants}
                            onMouseEnter={() => setHoveredId(service.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className="relative group cursor-pointer"
                        >
                            <div className="relative h-80 rounded-2xl overflow-hidden bg-[#141414] border border-white/5">
                                {/* Background Image */}
                                <div className="absolute inset-0">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                        style={{ backgroundImage: `url(${service.image})` }}
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-80`} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
                                </div>

                                {/* Content */}
                                <div className="relative h-full p-6 flex flex-col justify-end">
                                    {/* Icon */}
                                    <motion.div
                                        animate={{
                                            y: hoveredId === service.id ? -8 : 0,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className="mb-4"
                                        style={{ color: service.accentColor }}
                                    >
                                        {service.icon}
                                    </motion.div>

                                    {/* Title */}
                                    <h3 className="heading-md text-white mb-2">{service.title}</h3>

                                    {/* Description */}
                                    <motion.p
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{
                                            opacity: hoveredId === service.id ? 1 : 0.7,
                                            height: "auto",
                                        }}
                                        className="text-gray-300 text-sm leading-relaxed"
                                    >
                                        {service.description}
                                    </motion.p>

                                    {/* Learn More Arrow */}
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{
                                            opacity: hoveredId === service.id ? 1 : 0,
                                            x: hoveredId === service.id ? 0 : -10,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className="mt-4 flex items-center gap-2"
                                        style={{ color: service.accentColor }}
                                    >
                                        <span className="text-sm font-medium">Learn More</span>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </motion.div>
                                </div>

                                {/* Hover Border Glow */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl pointer-events-none"
                                    style={{
                                        boxShadow: hoveredId === service.id
                                            ? `inset 0 0 0 1px ${service.accentColor}40, 0 0 30px ${service.accentColor}20`
                                            : "none",
                                    }}
                                    transition={{ duration: 0.3 }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
