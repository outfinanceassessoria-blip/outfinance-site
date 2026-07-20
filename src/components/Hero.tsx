"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
    return (
        <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden pt-12 md:pt-16">
            {/* Background Overlay */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        rotate: [0, 1, 0]
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute inset-0"
                >
                    <Image
                        src="/hero_background.png"
                        alt="Out Finance Corporate Office"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
                <motion.div
                    animate={{ opacity: [0.05, 0.15, 0.05] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.2),transparent)]"
                ></motion.div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <span className="inline-flex items-center space-x-2 bg-accent/20 border border-accent/30 text-accent px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
                            <span className="relative flex h-2 w-2 mr-1">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            Especialistas em BPO Financeiro
                        </span>

                        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-[1.15] mb-8 tracking-tight">
                            Transformamos o Financeiro da sua Empresa em Base para <span className="text-accent">Decisões Seguras</span>.
                        </h1>

                        <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mb-12 leading-relaxed">
                            Gestão inteligente para empresas que buscam organização,
                            previsibilidade e apoio estratégico na tomada de decisão.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center space-y-5 sm:space-y-0 sm:space-x-8">
                            <motion.a
                                href="https://wa.me/5511983315190"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto bg-accent text-white px-10 py-5 rounded-xl font-bold flex items-center justify-center text-lg shadow-2xl transition-all group"
                            >
                                Solicite um Diagnóstico
                                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </motion.a>

                            <motion.a
                                href="#servicos"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="text-white/80 hover:text-white flex items-center font-semibold text-lg transition-colors group cursor-pointer"
                            >
                                Conheça nossos serviços
                                <ArrowUpRight className="ml-2 w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Hero Animation Elements */}
            <div className="absolute right-[-10%] bottom-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
        </section>
    );
}
