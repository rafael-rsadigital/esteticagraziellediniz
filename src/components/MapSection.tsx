import { MapPin } from "lucide-react";
import { Button } from "./ui/button";

const MapSection = () => {
  const mapsUrl = "https://maps.app.goo.gl/Rf5VHtE4SvArqSpy7";
  const address = "Rua Paulo Setubal, 179 Sala 11 - Jardim São Dimas, São José dos Campos, SP";

  return (
    <section className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Venha nos Visitar
            </h2>
            <p className="text-lg text-muted-foreground flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              {address}
            </p>
          </div>

          <div className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-glow)]">
            <div className="aspect-[16/10] w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3667.310844856283!2d-45.88657062379819!3d-23.201588379049404!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cc4a7e1c8e9f3b%3A0x9e8c8e8e8e8e8e8e!2sR.%20Paulo%20Set%C3%BAbal%2C%20179%20-%20Jardim%20S%C3%A3o%20Dimas%2C%20S%C3%A3o%20Jos%C3%A9%20dos%20Campos%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Estética Grazielle Diniz"
              />
            </div>
            <div className="p-6 text-center bg-gradient-to-br from-primary/5 to-accent/5">
              <Button 
                size="lg"
                className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                onClick={() => window.open(mapsUrl, '_blank')}
              >
                <MapPin className="w-5 h-5 mr-2" />
                Abrir no Google Maps
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
