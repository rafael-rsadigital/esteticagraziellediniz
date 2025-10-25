import { Button } from "./ui/button";
import { MessageCircle, Instagram, Calendar } from "lucide-react";

const CTASection = () => {
  const whatsappNumber = "5512987056599";
  const whatsappMessage = encodeURIComponent("Olá! Gostaria de agendar meu presente de inauguração 🎁");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  const instagramUrl = "https://instagram.com/esteticagraziellediniz";

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-primary rounded-3xl p-8 md:p-12 shadow-[var(--shadow-elegant)] text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full mb-6">
              <Calendar className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">Agende Agora</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-4">
              Pronta para sua experiência especial?
            </h2>
            
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Entre em contato e agende seu presente. Estamos ansiosas para cuidar de você!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button 
                size="lg"
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                onClick={() => window.open(whatsappUrl, '_blank')}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Agendar no WhatsApp
              </Button>

              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-8 py-6 rounded-full transition-all"
                onClick={() => window.open(instagramUrl, '_blank')}
              >
                <Instagram className="w-5 h-5 mr-2" />
                Siga no Instagram
              </Button>
            </div>

            <div className="space-y-2 text-primary-foreground/80">
              <p className="flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                <span>(12) 98705-6599</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <Instagram className="w-4 h-4" />
                <span>@esteticagraziellediniz</span>
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              📍 Jardim São Dimas - São José dos Campos, SP
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
