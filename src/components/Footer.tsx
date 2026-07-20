"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
    const whatsappNumber = "5511983315190";
    const whatsappLink = `https://wa.me/${whatsappNumber}`;

    return (
        <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group"
            aria-label="Contato pelo WhatsApp"
        >
            <MessageCircle size={32} />
            <span className="absolute right-full mr-4 bg-white text-primary px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Fale conosco agora!
            </span>
        </a>
    );
}

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-primary pt-24 pb-12 text-white/60">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center mb-8">
                            <Image
                                src="/logo.png"
                                alt="Out Finance Logo"
                                width={260}
                                height={65}
                                className="h-auto w-auto opacity-90 mb-4"
                            />
                        </div>
                        <p className="max-w-md text-lg leading-relaxed mb-8">
                            Especialistas em transformar a gestão financeira de pequenas e médias empresas através do BPO Financeiro e tecnologia.
                        </p>
                        <div className="flex flex-col space-y-2 text-sm">
                            <p><strong>E-mail:</strong> outfinanceassessoria@gmail.com</p>
                            <p><strong>WhatsApp:</strong> <a href="https://wa.me/5511983315190" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">+55 11 98331-5190</a></p>
                        </div>
                    </div>

                    <div>
                        <h5 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-xs">Menu</h5>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="#home" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link href="#sobre" className="hover:text-accent transition-colors">Sobre Nós</Link></li>
                            <li><Link href="#servicos" className="hover:text-accent transition-colors">Nossos Serviços</Link></li>
                            <li><Link href="#contato" className="hover:text-accent transition-colors">Contato</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h5 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-xs">Legal</h5>
                        <ul className="space-y-4 text-sm">
                            <li><Link href="#" className="hover:text-accent transition-colors">Termos de Uso</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Privacidade</Link></li>
                            <li><Link href="#" className="hover:text-accent transition-colors">Cookies</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs sm:text-sm">
                    <p>© {currentYear} Out Finance Assessoria. Todos os direitos reservados.</p>
                    <p className="mt-4 md:mt-0">Desenvolvido com excelência estratégica.</p>
                </div>
            </div>
        </footer>
    );
}
