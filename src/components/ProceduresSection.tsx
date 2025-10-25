const ProceduresSection = () => {
  return (
    <section className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Conheça os Procedimentos
            </h2>
            <p className="text-lg text-muted-foreground">
              Experiências únicas de cuidado e bem-estar
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-neon)] ring-1 ring-primary/20">
              <div className="aspect-[9/16] bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5">
                <video 
                  controls 
                  className="w-full h-full object-cover"
                  poster="/videos/drenagem-linfatica-premium.mp4"
                >
                  <source src="/videos/drenagem-linfatica-premium.mp4" type="video/mp4" />
                  Seu navegador não suporta vídeo.
                </video>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Drenagem Linfática Premium
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Uma experiência completa de relaxamento e renovação. Nossa drenagem linfática 
                  ajuda a reduzir inchaços, eliminar toxinas e proporcionar uma sensação 
                  incrível de bem-estar.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-neon)] ring-1 ring-primary/20">
              <div className="aspect-[9/16] bg-gradient-to-br from-accent/10 via-primary/5 to-accent/5">
                <video 
                  controls 
                  className="w-full h-full object-cover"
                  poster="/videos/depilacao-a-laser.mp4"
                >
                  <source src="/videos/depilacao-a-laser.mp4" type="video/mp4" />
                  Seu navegador não suporta vídeo.
                </video>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Depilação a Laser
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  Depilação a laser com conforto, segurança e resultado!
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Tecnologia de ponta para uma depilação eficaz e duradoura, 
                  com máximo conforto e segurança em cada sessão.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProceduresSection;
