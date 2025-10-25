import { Star } from "lucide-react";
import { Card } from "./ui/card";

const testimonials = [
  {
    name: "Aline Costa",
    text: "Amo o trabalho da Grazi, ela tem mãos mágicas, meu dia fica mais leve e felizes depois de passar por lá. Espaço super aconchegante e bem cuidado. Uma das melhores profissionais que eu conheço. Não vivo sem minhas drenagens!",
    rating: 5
  },
  {
    name: "Valdirene Matias",
    text: "Grazi é uma esteticista comprometida com seus clientes, super educada, trabalha super bem, amo seu trabalho. Faço depilação a laser com ela e estou amando os resultados. Se quer perder medidas aqui no seu espaço tbm é o lugar certo... Parabéns pelo seu trabalho gata.",
    rating: 5
  },
  {
    name: "Andressa Cristina",
    text: "Simplesmente maravilhosa, muito cuidadosa, muito dedicada, se preocupa com o bem estar das clientes, muito educada e entrega tudo que propõe, e o local é lindo e aconchegante. Não me arrependo de ter conhecido, não largo mais",
    rating: 5
  },
  {
    name: "Priscila Bamondes",
    text: "Acompanho o trabalho da Grazielle desde 2016, quando trabalhávamos juntas em um salão de beleza. Desde então, tive o privilégio de ver de perto toda a sua evolução profissional, suas especializações e o amor que ela coloca em cada atendimento. Sou cliente há muitos anos e já fiz diversos procedimentos com ela: drenagem linfática, depilação a laser, aplicação de enzimas, massagem modeladora, corrente russa, endermo, limpeza de pele, massagem relaxante, ozonioterapia e tratamentos para redução de gordura localizada. Com esses cuidados, aliados à minha dedicação, perdi quase 30kg e percebi o quanto esses tratamentos fizeram diferença no meu corpo, na minha saúde e na minha autoestima. A Grazi é extremamente atenciosa, dedicada e cuidadosa com cada cliente e cada detalhe dos procedimentos. Eu confio de olhos fechados no seu trabalho. Ela está sempre em busca do melhor resultado para nós e nunca mede esforços para isso.",
    rating: 5
  },
  {
    name: "Giovana Melhado",
    text: "Eu nunca fui tão bem tratada, a melhor drenagem da vida 😍💖💖 A Grazi é sensacional não largo mais 💕",
    rating: 5
  },
  {
    name: "Vivian Kellen",
    text: "Grazi é maravilhosa, um atendimento excelente, indico para TODAS !!! Não troco por nada meninas",
    rating: 5
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              O Que Dizem Nossas Clientes
            </h2>
            <p className="text-lg text-muted-foreground">
              Experiências reais de quem já transformou seu autocuidado
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 bg-card hover:shadow-[var(--shadow-elegant)] transition-shadow">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-6">
                  {testimonial.text}
                </p>
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
