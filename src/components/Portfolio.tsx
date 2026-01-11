"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Weddings", "Corporate", "YouTube"];

const portfolioItems = [
    {
        id: 1,
        title: "Sarah & Michael's Wedding",
        category: "Weddings",
        thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
        video: "https://assets.mixkit.co/videos/preview/mixkit-bride-and-groom-at-wedding-4804-large.mp4",
    },
    {
        id: 2,
        title: "TechCorp Brand Film",
        category: "Corporate",
        thumbnail: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80",
        video: "https://assets.mixkit.co/videos/preview/mixkit-team-of-coworkers-working-together-4826-large.mp4",
    },
    {
        id: 3,
        title: "Creator Spotlight: Alex",
        category: "YouTube",
        thumbnail: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&q=80",
        video: "https://assets.mixkit.co/videos/preview/mixkit-young-woman-vlogger-3344-large.mp4",
    },
    {
        id: 4,
        title: "Jessica & David's Day",
        category: "Weddings",
        thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&q=80",
        video: "https://assets.mixkit.co/videos/preview/mixkit-newly-wed-couple-smiling-1073-large.mp4",
    },
    {
        id: 5,
        title: "FinanceHub Annual Report",
        category: "Corporate",
        thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
        video: "https://assets.mixkit.co/videos/preview/mixkit-business-people-in-office-discussion-4808-large.mp4",
    },
    {
        id: 6,
        title: "Gaming Channel Intro",
        category: "YouTube",
        thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80",
        video: "https://assets.mixkit.co/videos/preview/mixkit-gamer-playing-video-games-4817-large.mp4",
    },
];

export default function Portfolio() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    const filteredItems =
        activeCategory === "All"
            ? portfolioItems
            : portfolioItems.filter((item) => item.category === activeCategory);

    return (
        <section id="portfolio" className="section-padding bg-[#0a0a0a] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[200px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <span className="text-accent text-sm font-semibold uppercase tracking-wider">
                        Portfolio
                    </span>
                    <h2 className="heading-lg text-white mt-3 mb-4">
                        Selected <span className="text-gradient-accent">Works</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A showcase of our finest projects across various industries and styles.
                    </p>
                </motion.div>

                {/* Filter Tabs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((category) => (
                        <motion.button
                            key={category}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                                    ? "bg-accent text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            {category}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Portfolio Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.4 }}
                                onMouseEnter={() => setHoveredId(item.id)}
                                onMouseLeave={() => setHoveredId(null)}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-video rounded-xl overflow-hidden bg-[#141414]">
                                    {/* Thumbnail */}
                                    <motion.img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                        animate={{
                                            scale: hoveredId === item.id ? 1.1 : 1,
                                            opacity: hoveredId === item.id ? 0 : 1,
                                        }}
                                        transition={{ duration: 0.4 }}
                                    />

                                    {/* Video Preview on Hover */}
                                    <motion.video
                                        src={item.video}
                                        muted
                                        loop
                                        playsInline
                                        autoPlay={hoveredId === item.id}
                                        className="absolute inset-0 w-full h-full object-cover"
                                        animate={{
                                            opacity: hoveredId === item.id ? 1 : 0,
                                        }}
                                        transition={{ duration: 0.3 }}
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Play Icon */}
                                    <motion.div
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{
                                            scale: hoveredId === item.id ? 1 : 0.5,
                                            opacity: hoveredId === item.id ? 1 : 0,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className="absolute inset-0 flex items-center justify-center"
                                    >
                                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M8 5v14l11-7z" />
                                            </svg>
                                        </div>
                                    </motion.div>

                                    {/* Category Badge */}
                                    <motion.span
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{
                                            y: hoveredId === item.id ? 0 : 10,
                                            opacity: hoveredId === item.id ? 1 : 0,
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent/90 text-white text-xs font-medium"
                                    >
                                        {item.category}
                                    </motion.span>
                                </div>

                                {/* Title */}
                                <motion.h3
                                    className="mt-4 text-white font-medium group-hover:text-accent transition-colors duration-300"
                                >
                                    {item.title}
                                </motion.h3>
                                <p className="text-gray-500 text-sm mt-1">{item.category}</p>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mt-12"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-secondary inline-flex items-center gap-2"
                    >
                        View All Projects
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
}
