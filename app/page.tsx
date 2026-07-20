'use client';

import { useState } from 'react';
import { Heart, Users, MessageCircle, List, Calendar, Wallet } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [isLogged, setIsLogged] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 dark:from-zinc-950 dark:to-zinc-900">
      <nav className="border-b bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-500" />
            <span className="font-bold text-2xl">CasalDiario</span>
          </div>
          <div className="flex gap-4">
            {isLogged ? (
              <Link href="/dashboard" className="px-6 py-2.5 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition">Entrar no App</Link>
            ) : (
              <button onClick={() => setIsLogged(true)} className="px-6 py-2.5 bg-pink-600 text-white rounded-full font-medium hover:bg-pink-700 transition">Começar Agora</button>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-bold tracking-tight mb-6">O app que fortalece<br />seu relacionamento todo dia</h1>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">Finanças, chat íntimo, tarefas, viagens e memórias — tudo em um lugar seguro só para vocês dois.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          <Feature icon={Wallet} title="Finanças Juntas" desc="Orçamentos, despesas e metas compartilhadas." />
          <Feature icon={MessageCircle} title="Chat Privado" desc="Envie fotos, vídeos e mensagens com segurança." />
          <Feature icon={List} title="Listas & Tarefas" desc="Compras, afazeres e lembretes em tempo real." />
          <Feature icon={Calendar} title="Viagens & Planos" desc="Planeje o próximo destino juntos." />
          <Feature icon={Users} title="Notas & Memórias" desc="Guarde momentos e ideias do casal." />
          <Feature icon={Heart} title="Modo Casal" desc="Insights, gamificação e equilíbrio." />
        </div>

        <div className="text-center">
          <Link href="/dashboard" className="inline-block px-10 py-4 text-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-2xl font-semibold hover:scale-105 transition">Abrir o App →</Link>
        </div>
      </main>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800">
      <Icon className="w-12 h-12 text-pink-500 mb-6" />
      <h3 className="text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400">{desc}</p>
    </div>
  );
}
