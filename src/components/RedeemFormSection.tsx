import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { MessageCircle, Gift } from "lucide-react";

const RedeemFormSection = () => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [procedure, setProcedure] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !procedure) return;

    const procedureName = procedure === "drenagem" 
      ? "Drenagem Linfática" 
      : "Limpeza de Pele";

    const message = `Olá! Gostaria de resgatar meu presente 🎁\n\n*Nome:* ${name}\n*Telefone:* ${phone}\n*Procedimento escolhido:* ${procedureName}`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/5512987056599?text=${encoded}`, "_blank");
  };

  return (
    <section id="redeem-form" className="py-16 md:py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
              <Gift className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">Resgate</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Resgatar meu Presente
            </h2>
            <p className="text-lg text-muted-foreground">
              Preencha os dados abaixo e envie sua escolha pelo WhatsApp
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-[var(--shadow-neon)] ring-1 ring-primary/20 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Nome e Sobrenome</Label>
              <Input
                id="name"
                placeholder="Seu nome completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(12) 99999-9999"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="space-y-3">
              <Label>Escolha seu procedimento</Label>
              <RadioGroup value={procedure} onValueChange={setProcedure} className="space-y-3">
                <label className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl cursor-pointer hover:bg-primary/10 transition-colors">
                  <RadioGroupItem value="drenagem" id="drenagem" />
                  <span className="font-medium text-foreground">Drenagem Linfática</span>
                </label>
                <label className="flex items-center gap-3 p-4 bg-primary/5 rounded-xl cursor-pointer hover:bg-primary/10 transition-colors">
                  <RadioGroupItem value="limpeza" id="limpeza" />
                  <span className="font-medium text-foreground">Limpeza de Pele</span>
                </label>
              </RadioGroup>
            </div>

            <Button
              type="submit"
              className="w-full rounded-full shadow-lg hover:shadow-[var(--glow-neon)] transition-all"
              disabled={!name || !phone || !procedure}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Enviar pelo WhatsApp
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RedeemFormSection;
