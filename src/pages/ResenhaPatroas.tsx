const ResenhaPatroas = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="max-w-md w-full text-center space-y-8 print:space-y-6">
        <div className="space-y-2">
          <p className="text-sm tracking-widest uppercase text-gray-500">Estética</p>
          <h1 className="text-3xl font-bold text-gray-900">Grazielle Diniz</h1>
          <div className="w-16 h-0.5 bg-[hsl(var(--primary))] mx-auto mt-2"></div>
        </div>

        <div className="space-y-4">
          <p className="text-lg text-gray-700 leading-relaxed">
            Este é um <strong>presente exclusivo</strong> pra você, Patroa!
          </p>
        </div>

        <div className="border border-gray-200 rounded-xl p-6 space-y-4">
          <p className="font-semibold text-gray-800 text-lg">Escolha 1 das opções:</p>
          <div className="space-y-3 text-left">
            <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
              <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
              <span className="text-gray-700 font-medium">1 Sessão de Drenagem Linfática</span>
            </div>
            <div className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg">
              <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
              <span className="text-gray-700 font-medium">1 Sessão de Limpeza de Pele</span>
            </div>
          </div>
        </div>

        <div className="text-sm text-gray-500 space-y-1">
          <p>Validade: até <strong>30/05/2026</strong></p>
          <p>Agende pelo WhatsApp: <strong>(12) 98705-6599</strong></p>
          <p>@esteticagraziellediniz</p>
        </div>
      </div>
    </div>
  );
};

export default ResenhaPatroas;
