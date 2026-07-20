"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Shield, BarChart3, Database, Globe, Users } from "lucide-react";

const advantages = [
    "Redução substancial de custos com equipe interna",
    "Acesso direto a profissionais altamente qualificados",
    "Controle financeiro rigoroso e processos padronizados",
    "Informações 100% confiáveis para apoio à tomada de decisão",
    "Uso intensivo de tecnologia e sistemas de ponta",
    "Foco total do empresário no core business da empresa",
];

export default function Advantages() {
    return (
        <section className="py-24 bg-primary relative overflow-hidden">
            {/* Decorative Circles */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] -mr-64 -mt-64"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-sky-400/5 rounded-full blur-[150px] -ml-64 -mb-64"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-accent font-bold text-sm tracking-widest uppercase mb-4 inline-block">Vantagens do BPO Financeiro</span>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8 leading-tight">
                            Eficiência que impulsiona o <br /> <span className="text-accent/80 italic">crescimento do negócio.</span>
                        </h2>
                        <p className="text-white/60 text-lg leading-relaxed mb-10">
                            Terceirizar seu financeiro com a Out Finance não é apenas delegar tarefas operacionais. É profissionalizar toda a sua gestão financeira, ganhando a previsibilidade e a segurança necessárias para escalar sua empresa.
                        </p>

                        <div className="space-y-4 mb-10">
                            {advantages.map((adv, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center space-x-3 group"
                                >
                                    <div className="w-6 h-6 bg-accent/20 rounded-full flex items-center justify-center p-1 group-hover:bg-accent transition-colors">
                                        <CheckCircle2 className="text-accent group-hover:text-white w-full h-full transition-colors" />
                                    </div>
                                    <span className="text-white/80 font-medium group-hover:text-white transition-colors">{adv}</span>
                                </motion.div>
                            ))}
                        </div>

                        <button className="bg-white text-primary px-8 py-4 rounded-xl font-bold flex items-center shadow-2xl hover:scale-105 transition-all text-sm group">
                            Quero Profissionalizar Meu Financeiro
                            <TrendingUp className="ml-2 w-4 h-4 text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </button>
                    </motion.div>

                    {/* Graphical Representation of Authority */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl relative z-10 overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"></div>

                            <Image
                                src="/tech_dashboard.png"
                                alt="Finanças e Tecnologia"
                                width={600}
                                height={400}
                                className="rounded-2xl shadow-2xl mb-8 group-hover:scale-[1.02] transition-transform duration-700"
                            />

                            <div className="grid grid-cols-2 gap-6 relative z-20">
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                                        <Database className="text-accent w-5 h-5" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-white text-sm mb-1">Processos Padronizados</h5>
                                        <p className="text-[10px] text-white/40">Dados integrados e consistentes.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
                                        <Globe className="text-accent w-5 h-5" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-white text-sm mb-1">Visão Estratégica</h5>
                                        <p className="text-[10px] text-white/40">Foco no futuro e expansão.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 bg-accent px-6 py-4 rounded-2xl shadow-2xl z-20"
                        >
                            <div className="flex items-center space-x-2">
                                <Shield className="text-white w-5 h-5" />
                                <span className="text-white font-bold text-sm">Segurança Total</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
