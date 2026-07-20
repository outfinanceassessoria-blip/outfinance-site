"use client";

import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, HeartPulse, Zap, Users } from "lucide-react";

const values = [
    { icon: ShieldCheck, title: "Ética e Transparência", desc: "Relações baseadas na confiança mútua e clareza total." },
    { icon: HeartPulse, title: "Compromisso com Resultados", desc: "Foco total na saúde financeira do seu negócio." },
    { icon: Zap, title: "Uso Estratégico da Tecnologia", desc: "Nossos sistemas trabalham para a sua eficiência." },
    { icon: Users, title: "Parceria com o Cliente", desc: "Crescemos juntos com soluções personalizadas." },
];

export default function About() {
    return (
        <section id="sobre" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <h2 className="text-accent font-bold text-sm tracking-widest uppercase mb-4">Sobre a Out Finance</h2>
                        <h3 className="text-4xl md:text-5xl font-extrabold text-primary mb-8 leading-tight">
                            Especialistas em transformar <br /> <span className="text-accent/80 italic">gestão em resultados.</span>
                        </h3>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.3, duration: 1 }}
                            className="text-muted-foreground text-lg leading-relaxed mb-6"
                        >
                            A Out Finance Assessoria nasceu para preencher a lacuna entre a operação financeira e a visão estratégica. Somos especialistas em BPO Financeiro, unindo profundo conhecimento técnico a ferramentas tecnológicas de ponta.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="text-muted-foreground text-lg leading-relaxed mb-8"
                        >
                            Atuamos como braço direito do empresário, profissionalizando a gestão sem a necessidade de aumentar a estrutura interna, reduzindo riscos e garantindo previsibilidade total ao fluxo de caixa.
                        </motion.p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                            <div className="bg-muted p-5 rounded-2xl border border-border/50">
                                <Target className="text-primary w-8 h-8 mb-4" />
                                <h4 className="font-bold text-primary mb-2">Missão</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Ajudar empresas a alcançar controle, organização e melhores resultados por meio do BPO e tecnologia.
                                </p>
                            </div>
                            <div className="bg-muted p-5 rounded-2xl border border-border/50">
                                <Eye className="text-primary w-8 h-8 mb-4" />
                                <h4 className="font-bold text-primary mb-2">Visão</h4>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    Ser referência em Gestão Financeira, unindo finanças, processos e inovação tecnológica.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-square bg-primary rounded-3xl rotate-3 absolute inset-0 -z-10 opacity-5 shadow-2xl"></div>
                        <div className="aspect-square bg-accent rounded-3xl -rotate-2 absolute inset-0 -z-10 opacity-5 shadow-2xl translate-x-4 translate-y-4"></div>
                        <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
                            {values.map((val, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{
                                        y: -8,
                                        boxShadow: "0 25px 50px -12px rgba(15, 23, 42, 0.15)"
                                    }}
                                    className="bg-white p-6 rounded-2xl shadow-xl shadow-primary/5 border border-border/30 flex flex-col items-center text-center transition-all duration-300 pointer-events-auto"
                                >
                                    <motion.div
                                        animate={{ y: [0, -3, 0] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 }}
                                        className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center mb-4"
                                    >
                                        <val.icon className="text-accent w-6 h-6" />
                                    </motion.div>
                                    <h5 className="font-bold text-primary text-base mb-2">{val.title}</h5>
                                    <p className="text-sm text-muted-foreground">{val.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
