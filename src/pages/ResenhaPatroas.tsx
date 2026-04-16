import { Gift, Sparkles } from "lucide-react";

const ResenhaPatroas = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex items-center justify-center p-6 print:p-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Presente Especial</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            Este é um presente exclusivo pra você, Patroa!
          </h1>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </div>

        {/* Brand */}
        <div className="bg-gradient-to-br from-primary via-primary to-accent rounded-2xl p-6 text-center shadow-[var(--shadow-neon)] relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--gradient-shine)] opacity-50"></div>
          <div className="relative z-10">
            <p className="text-sm tracking-widest uppercase text-primary-foreground/70 mb-1">Estética</p>
            <h2 className="text-3xl font-bold text-primary-foreground">Grazielle Diniz</h2>
            <p className="text-primary-foreground/80 mt-1">Esteticista e Cosmetóloga</p>
          </div>
        </div>

        {/* Gift Options */}
        <div className="bg-card rounded-2xl p-6 shadow-[var(--shadow-soft)] border-2 border-primary/20 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-bold text-foreground">Escolha 1 das opções:</h3>
          </div>

          <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
            <p className="font-semibold text-foreground">✨ 1 Sessão de Drenagem Linfática</p>
          </div>

          <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
            <p className="font-semibold text-foreground">✨ 1 Sessão de Limpeza de Pele</p>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-accent/10 rounded-xl p-5 border border-accent/20 space-y-2 text-center">
          <p className="text-sm text-foreground">
            Validade: até <strong>30/05/2026</strong>
          </p>
          <p className="text-sm text-muted-foreground">
            Agende pelo WhatsApp: <strong className="text-foreground">(12) 98705-6599</strong>
          </p>
          <p className="text-sm text-muted-foreground">
            📍 Rua Paulo Setubal, 179 Sala 11 - Jd. São Dimas, SJC
          </p>
          <p className="text-sm text-primary font-medium">@esteticagraziellediniz</p>
        </div>
      </div>
    </div>
  );
};

export default ResenhaPatroas;
