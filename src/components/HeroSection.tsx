import { Sparkles } from "lucide-react";
import professionalPhoto from "@/assets/grazielle-profissional.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Presente Especial</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 max-w-3xl leading-tight">
            Este é um presente exclusivo pra você, Patroa!
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            Transforme seu momento de autocuidado em uma experiência inesquecível
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary via-primary to-accent rounded-3xl p-8 md:p-12 shadow-[var(--shadow-neon)] relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--gradient-shine)] opacity-50 animate-pulse"></div>
          <div className="absolute inset-0 shadow-[var(--glow-neon)] opacity-30 rounded-3xl"></div>
          <div className="relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <img 
                src={professionalPhoto} 
                alt="Grazielle Diniz - Esteticista e Cosmetóloga" 
                className="w-48 h-48 md:w-56 md:h-56 rounded-2xl object-cover shadow-lg"
              />
            </div>
            
            <div className="text-primary-foreground">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Grazielle Diniz</h2>
              <p className="text-xl mb-4 opacity-90">Esteticista e Cosmetóloga</p>
              <p className="text-base leading-relaxed opacity-90">
                Sou a Grazielle, estive por mais de 7 anos atendendo no litoral 
                e agora estou em São José dos Campos, minha estética está localizada no bairro 
                Jardim São Dimas.
              </p>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
