"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const testimonials = [
    {
        id: 1,
        name: "Emily Rodriguez",
        role: "Wedding Filmmaker, NY",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        quote: "FRAMEINFUSION transformed our raw wedding footage into a cinematic masterpiece. Our clients were in tears watching the final edit. Absolutely phenomenal work.",
        rating: 5,
    },
    {
        id: 2,
        name: "Marcus Chen",
        role: "Tech YouTuber, 2M+ Subscribers",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        quote: "My retention rates jumped 40% after switching to FRAMEINFUSION. Their understanding of pacing and viewer psychology is unmatched. Worth every penny.",
        rating: 5,
    },
    {
        id: 3,
        name: "Sarah Thompson",
        role: "VP Marketing, TechCorp",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        quote: "We've worked with many agencies, but none deliver the quality and turnaround time of FRAMEINFUSION. They're now our exclusive video partner.",
        rating: 5,
    },
    {
        id: 4,
        name: "David Park",
        role: "Political Campaign Manager",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
        quote: "The campaign videos they produced were powerful, emotional, and effective. They understand the nuances of political messaging perfectly.",
        rating: 5,
    },
];

const clientLogos = [
    { name: "Microsoft", logo: "M" },
    { name: "Apple", logo: "A" },
    { name: "Google", logo: "G" },
    { name: "Netflix", logo: "N" },
    { name: "Amazon", logo: "Z" },
    { name: "Tesla", logo: "T" },
    { name: "Meta", logo: "M" },
    { name: "Adobe", logo: "A" },
];

export default function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="section-padding bg-[#0a0a0a] relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-accent/3 rounded-full blur-[200px] pointer-events-none" />
            </div>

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
                        Testimonials
                    </span>
                    <h2 className="heading-lg text-white mt-3 mb-4">
                        Trusted by <span className="text-gradient-accent">Industry Leaders</span>
                    </h2>
                </motion.div>

                {/* Client Logo Marquee */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-20 overflow-hidden"
                >
                    <div className="flex animate-marquee">
                        {[...clientLogos, ...clientLogos].map((client, index) => (
                            <div
                                key={index}
                                className="flex-shrink-0 mx-8 w-24 h-24 rounded-2xl bg-white/5 flex items-center justify-center text-3xl font-bold text-gray-600 hover:text-white hover:bg-white/10 transition-all duration-300 cursor-pointer group"
                            >
                                <span className="group-hover:scale-110 transition-transform duration-300">
                                    {client.logo}
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Testimonial Slider */}
                <div className="max-w-4xl mx-auto">
                    <div className="relative">
                        {/* Quote Icon */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="absolute -top-6 left-0 text-accent/20"
                        >
                            <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                        </motion.div>

                        {/* Testimonial Content */}
                        <div className="relative bg-[#141414] rounded-3xl p-8 md:p-12 border border-white/5">
                            {testimonials.map((testimonial, index) => (
                                <motion.div
                                    key={testimonial.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{
                                        opacity: currentIndex === index ? 1 : 0,
                                        y: currentIndex === index ? 0 : 20,
                                        position: currentIndex === index ? "relative" : "absolute",
                                    }}
                                    transition={{ duration: 0.5 }}
                                    className={`${currentIndex === index ? "block" : "hidden"}`}
                                >
                                    {/* Stars */}
                                    <div className="flex gap-1 mb-6">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>

                                    {/* Quote */}
                                    <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8">
                                        &ldquo;{testimonial.quote}&rdquo;
                                    </blockquote>

                                    {/* Author */}
                                    <div className="flex items-center gap-4">
                                        <img
                                            src={testimonial.avatar}
                                            alt={testimonial.name}
                                            className="w-14 h-14 rounded-full object-cover border-2 border-accent/30"
                                        />
                                        <div>
                                            <div className="font-semibold text-white">{testimonial.name}</div>
                                            <div className="text-gray-400 text-sm">{testimonial.role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Navigation Dots */}
                        <div className="flex justify-center gap-3 mt-8">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${currentIndex === index
                                            ? "bg-accent w-8"
                                            : "bg-white/20 hover:bg-white/40"
                                        }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
