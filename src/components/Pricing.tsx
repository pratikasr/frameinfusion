"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const plans = [
    {
        name: "Starter",
        description: "Perfect for single projects and one-time needs",
        price: "$499",
        period: "per project",
        features: [
            "Up to 10 minutes final video",
            "2 revision rounds",
            "Color grading",
            "Licensed music",
            "7-day turnaround",
            "1080p delivery",
        ],
        cta: "Get Started",
        popular: false,
    },
    {
        name: "Growth",
        description: "Ideal for YouTubers and content creators",
        price: "$1,999",
        period: "per month",
        features: [
            "Up to 8 videos per month",
            "Unlimited revisions",
            "Advanced color grading",
            "Motion graphics",
            "Thumbnail design",
            "Priority 48hr turnaround",
            "4K delivery",
            "Dedicated editor",
        ],
        cta: "Start Growing",
        popular: true,
    },
    {
        name: "Enterprise",
        description: "Full-service B2B video production",
        price: "Custom",
        period: "tailored pricing",
        features: [
            "Unlimited videos",
            "Complete creative direction",
            "Premium motion graphics",
            "Multi-platform optimization",
            "24hr priority turnaround",
            "8K RAW delivery",
            "Dedicated team",
            "White-label options",
        ],
        cta: "Contact Sales",
        popular: false,
    },
];

export default function Pricing() {
    const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

    return (
        <section id="pricing" className="section-padding bg-[#0d0d0d] relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[200px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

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
                        Pricing
                    </span>
                    <h2 className="heading-lg text-white mt-3 mb-4">
                        Simple, Transparent <span className="text-gradient-accent">Pricing</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Choose the plan that fits your needs. No hidden fees, no surprises.
                    </p>
                </motion.div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            onMouseEnter={() => setHoveredPlan(plan.name)}
                            onMouseLeave={() => setHoveredPlan(null)}
                            className={`relative ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
                        >
                            {/* Popular Badge */}
                            {plan.popular && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="absolute -top-4 left-1/2 -translate-x-1/2 z-20"
                                >
                                    <span className="px-4 py-1.5 bg-accent text-white text-xs font-semibold rounded-full shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                                        Most Popular
                                    </span>
                                </motion.div>
                            )}

                            <motion.div
                                animate={{
                                    y: hoveredPlan === plan.name ? -8 : 0,
                                }}
                                transition={{ duration: 0.3 }}
                                className={`relative h-full rounded-2xl p-8 border transition-all duration-300 ${plan.popular
                                        ? "bg-gradient-to-b from-[#1a1a2e] to-[#141414] border-accent/50 shadow-[0_0_40px_rgba(59,130,246,0.15)]"
                                        : "bg-[#141414] border-white/5 hover:border-white/10"
                                    }`}
                            >
                                {/* Glow Effect for Popular */}
                                {plan.popular && (
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-accent/10 to-transparent pointer-events-none" />
                                )}

                                <div className="relative z-10">
                                    {/* Plan Name */}
                                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                                    <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                                    {/* Price */}
                                    <div className="mb-8">
                                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                                        <span className="text-gray-500 ml-2">/{plan.period}</span>
                                    </div>

                                    {/* Features */}
                                    <ul className="space-y-4 mb-8">
                                        {plan.features.map((feature, i) => (
                                            <motion.li
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: i * 0.05 + 0.3 }}
                                                className="flex items-start gap-3 text-gray-300"
                                            >
                                                <svg
                                                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? "text-accent" : "text-green-500"
                                                        }`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M5 13l4 4L19 7"
                                                    />
                                                </svg>
                                                <span className="text-sm">{feature}</span>
                                            </motion.li>
                                        ))}
                                    </ul>

                                    {/* CTA Button */}
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${plan.popular
                                                ? "bg-accent text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
                                                : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                                            }`}
                                    >
                                        {plan.cta}
                                    </motion.button>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="text-center text-gray-500 text-sm mt-12"
                >
                    All plans include secure file transfer, NDA protection, and satisfaction guarantee.
                    <br />
                    <a href="#contact" className="text-accent hover:underline">
                        Need something custom? Let&apos;s talk.
                    </a>
                </motion.p>
            </div>
        </section>
    );
}
