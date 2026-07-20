"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Briefcase,
    BarChart4,
    LineChart,
    ArrowUpRight,
    Wallet,
    Receipt,
    FileText,
    Settings2,
    Cpu,
    X,
    CheckCircle2,
    Send
} from "lucide-react";

const services = [
    {
        icon: Briefcase,
        title: "BPO Financeiro",
        desc: "Terceirização completa ou parcial da gestão financeira da empresa, permitindo foco total no core business.",
        details: {
            subtitle: "Terceirização da gestão financeira da sua empresa",
            content: "O BPO Financeiro é a terceirização completa ou parcial da gestão financeira da sua empresa. Com esse serviço, nossa equipe assume as rotinas financeiras do negócio, garantindo organização, controle e informações confiáveis para a tomada de decisões.\n\nAssim, você pode focar no crescimento da empresa enquanto cuidamos da gestão financeira.",
            problems: [
                "Falta de controle sobre entradas e saídas",
                "Pagamentos atrasados ou esquecidos",
                "Falta de relatórios financeiros claros",
                "Falta de tempo para administrar o financeiro",
                "Mistura entre finanças pessoais e empresariais"
            ],
            included: [
                "Controle de contas a pagar e receber",
                "Conciliação bancária",
                "Organização do fluxo de caixa",
                "Emissão e controle de boletos",
                "Relatórios financeiros periódicos",
                "Acompanhamento financeiro da empresa",
                "Suporte para tomada de decisões"
            ],
            process: [
                "Diagnóstico da situação financeira da empresa",
                "Organização dos processos financeiros",
                "Implantação dos controles financeiros",
                "Acompanhamento mensal das finanças",
                "Relatórios e análises para tomada de decisões"
            ],
            benefits: [
                "Mais organização financeira",
                "Redução de erros e esquecimentos",
                "Economia de tempo",
                "Informações claras para decisões estratégicas",
                "Maior segurança na gestão do negócio"
            ],
            idealFor: [
                "Pequenas e médias empresas",
                "Empresários sem equipe financeira interna",
                "Empresas em crescimento",
                "Negócios que querem profissionalizar sua gestão financeira"
            ]
        }
    },
    {
        icon: BarChart4,
        title: "Gestão Financeira",
        desc: "Controle, organização e acompanhamento financeiro contínuo para manter a saúde do seu negócio.",
        details: {
            subtitle: "Controle e acompanhamento financeiro do seu negócio",
            content: "A Gestão Financeira é essencial para garantir a saúde financeira de qualquer empresa. Com uma gestão adequada, é possível controlar custos, acompanhar resultados e tomar decisões com base em dados confiáveis.\n\nNosso serviço de gestão financeira ajuda sua empresa a manter organização, previsibilidade e controle total das finanças.",
            included: [
                "Controle das receitas e despesas",
                "Acompanhamento do fluxo de caixa",
                "Organização financeira da empresa",
                "Análise de resultados financeiros",
                "Relatórios gerenciais periódicos",
                "Apoio na tomada de decisões"
            ],
            benefits: [
                "Melhor controle das finanças",
                "Identificação de gastos desnecessários",
                "Maior previsibilidade financeira",
                "Tomada de decisões baseada em dados",
                "Mais segurança para o crescimento da empresa"
            ],
            idealFor: [
                "Querem melhorar a organização financeira",
                "Precisam de acompanhamento financeiro profissional",
                "Querem entender melhor seus resultados financeiros"
            ]
        }
    },
    {
        icon: LineChart,
        title: "Planejamento Financeiro",
        desc: "Criação de projeções e planos estratégicos para garantir um crescimento sustentável e seguro.",
        details: {
            subtitle: "Estratégia financeira para crescimento sustentável",
            content: "O Planejamento Financeiro permite que a empresa organize suas finanças com foco no futuro. Com ele, é possível prever cenários, definir metas financeiras e preparar o negócio para crescer com segurança.\n\nEsse serviço ajuda empresários a tomar decisões estratégicas com base em projeções e análises financeiras.",
            included: [
                "Análise da situação financeira atual",
                "Projeção de receitas e despesas",
                "Planejamento de fluxo de caixa",
                "Definição de metas financeiras",
                "Análise de viabilidade financeira",
                "Planejamento para crescimento da empresa"
            ],
            benefits: [
                "Maior previsibilidade financeira",
                "Planejamento de crescimento do negócio",
                "Redução de riscos financeiros",
                "Melhor controle sobre investimentos",
                "Decisões estratégicas mais seguras"
            ],
            idealFor: [
                "Empresas em fase de crescimento",
                "Empresários que querem organizar o futuro financeiro do negócio",
                "Negócios que querem expandir com segurança"
            ]
        }
    },
    {
        icon: Wallet,
        title: "Contas a Pagar e Receber",
        desc: "Controle rigoroso de todas as obrigações e recebimentos para evitar perdas e multas.",
        details: {
            subtitle: "Organização e controle das obrigações financeiras da empresa",
            content: "O controle de contas a pagar e receber é fundamental para manter o fluxo financeiro saudável e evitar atrasos, multas ou falta de recursos para cumprir compromissos.\n\nNosso serviço garante que todas as obrigações financeiras da empresa sejam controladas e acompanhadas corretamente.",
            included: [
                "Controle das contas a pagar",
                "Controle das contas a receber",
                "Organização dos vencimentos",
                "Emissão e controle de boletos",
                "Acompanhamento de recebimentos",
                "Relatórios financeiros"
            ],
            benefits: [
                "Evita atrasos e multas",
                "Melhor organização financeira",
                "Controle total dos vencimentos",
                "Melhor gestão do fluxo de caixa"
            ],
            idealFor: [
                "Organização das contas",
                "Controle financeiro mais eficiente",
                "Redução de erros e esquecimentos"
            ]
        }
    },
    {
        icon: Receipt,
        title: "Fluxo de Caixa",
        desc: "Gestão e projeção diária do fluxo de caixa, garantindo previsibilidade para as suas operações.",
        details: null
    },
    {
        icon: FileText,
        title: "Relatórios Gerenciais",
        desc: "Relatórios claros, objetivos e visuais para apoiar a tomada de decisão estratégica.",
        details: null
    },
    {
        icon: Settings2,
        title: "Apoio à Decisão",
        desc: "Análises aprofundadas que transformam números em insights para decisões mais seguras.",
        details: null
    },
    {
        icon: Cpu,
        title: "Integração & Sistemas",
        desc: "Uso de ERPs e tecnologia de ponta para automatizar processos e garantir dados confiáveis.",
        details: null
    },
];

export default function Services() {
    const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);

    return (
        <section id="servicos" className="py-24 bg-muted/50 border-y border-border/50">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto mb-20"
                >
                    <span className="text-accent font-bold text-sm tracking-widest uppercase mb-4 inline-block">Nossas Soluções</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 leading-tight">
                        Gestão 360º para a <br /> <span className="text-accent italic">sua tranquilidade financeira.</span>
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Unimos a precisão técnica da contabilidade com a dinâmica estratégica da gestão moderna para entregar resultados reais.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{
                                delay: index * 0.15,
                                duration: 0.8,
                                ease: "easeOut"
                            }}
                            whileHover={{
                                y: -15,
                                transition: { duration: 0.3 }
                            }}
                            className="bg-white p-8 rounded-3xl border border-border/50 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all group flex flex-col h-full cursor-default"
                        >
                            <motion.div
                                whileHover={{ rotate: [0, -10, 10, 0] }}
                                className="w-14 h-14 bg-muted rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors"
                            >
                                <service.icon className="text-primary group-hover:text-white w-7 h-7 transition-colors" />
                            </motion.div>
                            <h4 className="text-xl font-bold text-primary mb-4">{service.title}</h4>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                                {service.desc}
                            </p>
                            <button
                                onClick={() => service.details && setSelectedService(service)}
                                className={`text-accent font-bold text-xs uppercase flex items-center group-hover:translate-x-1 transition-transform ${!service.details ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                Saiba mais
                                <ArrowUpRight className="ml-1 w-4 h-4" />
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Block at the end of services */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-24 p-12 bg-primary rounded-[2.5rem] text-center text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -mt-32 -mr-32"></div>
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">Precisa de ajuda com a gestão financeira da sua empresa?</h3>
                        <p className="text-white/70 text-lg mb-10">
                            Nossa equipe está pronta para ajudar sua empresa a ter mais controle, organização e crescimento financeiro.
                        </p>
                        <a
                            href="https://wa.me/5511983315190"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center bg-accent text-white px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform"
                        >
                            Falar no WhatsApp
                            <Send className="ml-2 w-5 h-5" />
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Modal Detail View */}
            <AnimatePresence>
                {selectedService && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-6 lg:p-10">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="absolute inset-0 bg-primary/60 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col"
                        >
                            {/* Modal Header */}
                            <div className="p-8 border-b border-border/50 flex items-center justify-between sticky top-0 bg-white z-10">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center text-primary">
                                        <selectedService.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-primary">{selectedService.title}</h3>
                                        <p className="text-accent text-sm font-semibold">{selectedService.details?.subtitle}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedService(null)}
                                    className="w-10 h-10 bg-muted hover:bg-muted-foreground/10 rounded-full flex items-center justify-center transition-colors group"
                                >
                                    <X className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar">
                                <div className="space-y-12 max-w-3xl">
                                    {/* Introduction */}
                                    <div className="space-y-6">
                                        <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                                            {selectedService.details?.content}
                                        </p>
                                    </div>

                                    {/* Problems we solve (Conditional) */}
                                    {selectedService.details?.problems && (
                                        <div className="bg-muted/30 p-8 rounded-3xl border border-border/50">
                                            <h4 className="text-xl font-bold text-primary mb-6">Problemas que resolvemos</h4>
                                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {selectedService.details.problems.map((prob, i) => (
                                                    <li key={i} className="flex items-start space-x-3">
                                                        <CheckCircle2 className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                                                        <span className="text-sm text-muted-foreground">{prob}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <p className="mt-8 text-sm font-semibold text-primary/80 italic">
                                                O {selectedService.title} resolve esses problemas trazendo organização e profissionalismo para a gestão financeira da empresa.
                                            </p>
                                        </div>
                                    )}

                                    {/* What's included */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                        <div>
                                            <h4 className="text-xl font-bold text-primary mb-6">O que está incluído</h4>
                                            <ul className="space-y-4">
                                                {selectedService.details?.included.map((item, i) => (
                                                    <li key={i} className="flex items-center space-x-3">
                                                        <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                                                        <span className="text-sm text-muted-foreground">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {selectedService.details?.process && (
                                            <div>
                                                <h4 className="text-xl font-bold text-primary mb-6">Como funciona</h4>
                                                <div className="space-y-6">
                                                    {selectedService.details.process.map((step, i) => (
                                                        <div key={i} className="relative flex items-center space-x-4">
                                                            <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                                                                <span className="text-accent font-bold text-xs">{i + 1}</span>
                                                            </div>
                                                            <span className="text-sm text-muted-foreground">{step}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Benefits & Target */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                        <div className="bg-muted/50 p-8 rounded-3xl">
                                            <h4 className="text-xl font-bold text-primary mb-6">Benefícios</h4>
                                            <ul className="space-y-4">
                                                {selectedService.details?.benefits.map((item, i) => (
                                                    <li key={i} className="flex items-center space-x-3 text-green-600">
                                                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                                                        <span className="text-sm font-bold">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
                                            <h4 className="text-xl font-bold text-primary mb-6">Para quem é ideal</h4>
                                            <ul className="space-y-4">
                                                {selectedService.details?.idealFor.map((item, i) => (
                                                    <li key={i} className="flex items-center space-x-3">
                                                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full shrink-0" />
                                                        <span className="text-sm text-muted-foreground font-medium">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* Footer CTA */}
                                    <div className="pt-8 border-t border-border/50 text-center">
                                        <h4 className="text-xl font-bold text-primary mb-4">Quer organizar o financeiro da sua empresa?</h4>
                                        <p className="text-muted-foreground mb-8">Entre em contato conosco e saiba como implementar o {selectedService.title} no seu negócio.</p>
                                        <a
                                            href="https://wa.me/5511983315190"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center bg-accent text-white px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-accent/20"
                                        >
                                            Solicitar Orçamento
                                            <Send className="ml-2 w-5 h-5" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
