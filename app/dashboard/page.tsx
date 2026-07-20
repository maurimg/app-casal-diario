'use client';
export default function Dashboard() {
  return (
    <div className="min-h-screen p-8 bg-zinc-50">
      <h1 className="text-4xl font-bold mb-8">Bem-vindo ao CasalDiario</h1>
      <p className="text-xl">Aqui virão as seções: Finanças, Chat, Tarefas, etc.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
        <div className="p-8 bg-white rounded-3xl shadow">Chat Privado</div>
        <div className="p-8 bg-white rounded-3xl shadow">Finanças</div>
        <div className="p-8 bg-white rounded-3xl shadow">Tarefas</div>
      </div>
    </div>
  );
}
