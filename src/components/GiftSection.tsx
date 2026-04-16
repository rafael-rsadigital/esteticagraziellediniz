import { Gift, Clock, AlertCircle } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

const GiftSection = () => {
  const scrollToForm = () => {
    document.getElementById("redeem-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-4">
              <Gift className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-accent">Seu Presente</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              SEU PRESENTE
            </h2>
            <p className="text-lg text-muted-foreground">
              Você foi presenteada com um procedimento estético
            </p>
          </div>

          <Card className="bg-card p-8 md:p-10 rounded-2xl shadow-[var(--shadow-soft)] border-2 border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Escolha 1 das opções abaixo:
            </h3>
            
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-start p-6 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors">
                <div className="flex-1">
                  <div className="flex gap-3 items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <h4 className="text-xl font-semibold text-foreground">
                      1 Sessão de Drenagem Linfática
                    </h4>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="rounded-full shadow-md hover:shadow-[var(--shadow-neon)] transition-all"
                  onClick={scrollToForm}
                >
                  Quero Este
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start p-6 bg-primary/5 rounded-xl hover:bg-primary/10 transition-colors">
                <div className="flex-1">
                  <div className="flex gap-3 items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <h4 className="text-xl font-semibold text-foreground">
                      1 Sessão de Limpeza de Pele
                    </h4>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="rounded-full shadow-md hover:shadow-[var(--shadow-neon)] transition-all"
                  onClick={scrollToForm}
                >
                  Quero Este
                </Button>
              </div>
            </div>

            <div className="mt-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
              <div className="flex items-start gap-3">
                <Clock className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Validade do Presente</h4>
                  <p className="text-muted-foreground mb-2">
                    Até <strong>30/05/2026</strong>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-destructive/10 rounded-lg border border-destructive/20">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">
                  <strong>Atenção:</strong> Não deixe para a última hora! O agendamento será mediante disponibilidade.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GiftSection;
