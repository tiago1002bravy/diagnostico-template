export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-4xl font-light text-gray-900 mb-4">
          Diagnóstico de Marketing
        </h1>
        <p className="text-gray-600 mb-8">
          Sistema de questionários com análise por IA
        </p>
        <a
          href="/briefing-trafego"
          className="inline-block px-6 py-3 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors"
        >
          Iniciar Briefing de Tráfego
        </a>
      </div>
    </main>
  )
}

