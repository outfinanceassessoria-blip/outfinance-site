"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Mail, Send, Instagram, Linkedin, Facebook } from "lucide-react";
import { sendEmail } from "@/app/actions/sendEmail";

export default function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const whatsappNumber = "+5511983315190";
    const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "").replace(" ", "")}`;

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setIsSubmitting(true);
        setError("");

        const formData = new FormData(event.currentTarget);
        const result = await sendEmail(formData);

        setIsSubmitting(false);

        if (result.success) {
            setSubmitted(true);
            (event.target as HTMLFormElement).reset();
        } else {
            setError(result.error || "Ocorreu um erro ao enviar sua mensagem.");
        }
    }

    return (
        <section id="contato" className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="bg-primary rounded-[2.5rem] p-8 md:p-10 text-white flex flex-col justify-between"
                    >
                        <div>
                            <span className="text-accent font-bold text-sm tracking-widest uppercase mb-4 inline-block">Fale Conosco</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 leading-tight">
                                Vamos conversar sobre o <span className="text-accent">futuro da sua gestão.</span>
                            </h2>
                            <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8">
                                Nossa equipe de especialistas está pronta para analisar seus processos e apresentar a melhor solução estratégica para a sua empresa.
                            </p>

                            <div className="space-y-6">
                                <a href={whatsappLink} target="_blank" className="flex items-center space-x-6 group">
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-accent transition-colors">
                                        <MessageSquare className="text-accent group-hover:text-white w-6 h-6" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-sm text-white/40 uppercase tracking-widest">WhatsApp</h5>
                                        <p className="text-xl font-bold">Clique aqui para conversar</p>
                                    </div>
                                </a>
                                <a href="mailto:outfinanceassessoria@gmail.com" className="flex items-center space-x-6 group">
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-accent transition-colors">
                                        <Mail className="text-accent group-hover:text-white w-6 h-6" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-sm text-white/40 uppercase tracking-widest">E-mail</h5>
                                        <p className="text-xl font-bold">outfinanceassessoria@gmail.com</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        <div className="mt-10 pt-8 border-t border-white/10 flex items-center space-x-6">
                            <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-colors duration-300">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-colors duration-300">
                                <Linkedin size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-primary transition-colors duration-300">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Card */}
                    <div className="flex flex-col h-full bg-muted/30 border border-border/50 rounded-[2.5rem] p-8 md:p-10 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mt-32 -mr-32"></div>

                        <div className="relative z-10 flex flex-col h-full">
                            <h3 className="text-3xl font-bold text-primary mb-6">Solicite um Diagnóstico</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed mb-10">
                                Preencha os campos abaixo e entraremos em contato em menos de 24 horas úteis.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-6 flex-grow">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary/50 uppercase tracking-widest ml-1">Nome Completo</label>
                                    <input
                                        required
                                        name="name"
                                        type="text"
                                        placeholder="Seu nome"
                                        className="w-full bg-white border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-primary/50 uppercase tracking-widest ml-1">Telefone</label>
                                        <input
                                            required
                                            name="phone"
                                            type="text"
                                            placeholder="(00) 00000-0000"
                                            className="w-full bg-white border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-primary/50 uppercase tracking-widest ml-1">Empresa</label>
                                        <input
                                            required
                                            name="company"
                                            type="text"
                                            placeholder="Nome da empresa"
                                            className="w-full bg-white border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-primary/50 uppercase tracking-widest ml-1">Assunto</label>
                                    <select name="subject" className="w-full bg-white border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all">
                                        <option>BPO Financeiro</option>
                                        <option>Gestão Estratégica</option>
                                        <option>Planejamento</option>
                                        <option>Outros</option>
                                    </select>
                                </div>

                                {submitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 bg-green-50 text-green-700 rounded-2xl border border-green-200 text-center font-bold"
                                    >
                                        Mensagem enviada com sucesso!
                                    </motion.div>
                                ) : (
                                    <>
                                        {error && (
                                            <p className="text-red-500 text-sm font-bold ml-1">{error}</p>
                                        )}
                                        <motion.button
                                            type="submit"
                                            disabled={isSubmitting}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full bg-accent text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-accent/20 hover:bg-accent/90 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                                            {!isSubmitting && <Send className="ml-2 w-5 h-5" />}
                                        </motion.button>
                                    </>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
