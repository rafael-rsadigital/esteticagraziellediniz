import { Gift, Sparkles } from "lucide-react";

const ResenhaPatroas = () => {
  return (
    <div className="h-screen bg-gradient-to-b from-background to-muted/30 flex items-center justify-center p-4 print:p-2">
      <div className="max-w-sm w-full space-y-4">
        {/* Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 bg-primary/10 px-3 py-1 rounded-full">
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-xs font-medium text-primary">Presente Especial</span>
          </div>
          <h1 className="text-xl font-bold text-foreground leading-tight">
            Este é um presente exclusivo pra você, Patroa!
          </h1>
          <div className="w-14 h-0.5 bg-primary rounded-full mx-auto"></div>
        </div>

        {/* Brand */}
        <div className="bg-gradient-to-br from-primary via-primary to-accent rounded-xl p-4 text-center shadow-[var(--shadow-neon)] relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--gradient-shine)] opacity-50"></div>
          <div className="relative z-10">
            <p className="text-[10px] tracking-widest uppercase text-primary-foreground/70">Estética</p>
            <h2 className="text-xl font-bold text-primary-foreground">Grazielle Diniz</h2>
            <p className="text-xs text-primary-foreground/80">Esteticista e Cosmetóloga</p>
          </div>
        </div>

        {/* Gift Options */}
        <div className="bg-card rounded-xl p-4 shadow-[var(--shadow-soft)] border border-primary/20 space-y-2.5">
          <div className="flex items-center gap-1.5">
            <Gift className="w-4 h-4 text-accent" />
            <h3 className="text-sm font-bold text-foreground">Escolha 1 das opções:</h3>
          </div>

          <div className="p-2.5 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-sm font-semibold text-foreground">✨ 1 Sessão de Drenagem Linfática</p>
          </div>

          <div className="p-2.5 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-sm font-semibold text-foreground">✨ 1 Sessão de Limpeza de Pele</p>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-accent/10 rounded-lg p-3 border border-accent/20 space-y-1 text-center">
          <p className="text-xs text-foreground">
            Validade: até <strong>15/06/2026</strong>
          </p>
          <p className="text-xs text-muted-foreground">
            Agende pelo WhatsApp: <strong className="text-foreground">(12) 98705-6599</strong>
          </p>
          <p className="text-xs text-muted-foreground">
            📍 Rua Paulo Setubal, 179 Sala 11 - Jd. São Dimas, SJC
          </p>
          <p className="text-xs text-primary font-medium">@esteticagraziellediniz</p>
        </div>
      </div>
    </div>
  );
};

export default ResenhaPatroas;
