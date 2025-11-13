import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AlertCircle, Star, MessageCircle } from "lucide-react";
import productWhite from "@/assets/product-white.jpg";
import productBlack from "@/assets/product-black.jpg";
import productRed from "@/assets/product-red.jpg";

interface ProductHeroProps {
  whatsappNumber?: string;
}

const ProductHero = ({ whatsappNumber = "5511999999999" }: ProductHeroProps) => {
  const navigate = useNavigate();
  const [selectedColor, setSelectedColor] = useState<"Branco" | "Preto" | "Vermelho">("Branco");
  const [stockCount] = useState(7);

  const colors = [
    { name: "Branco" as const, bgClass: "bg-white border-2 border-border", image: productWhite },
    { name: "Preto" as const, bgClass: "bg-primary", image: productBlack },
    { name: "Vermelho" as const, bgClass: "bg-accent", image: productRed },
  ];

  const currentImage = colors.find(c => c.name === selectedColor)?.image || productWhite;

  const handleBuyNow = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/checkout", { 
      state: { 
        selectedColor, 
        quantity: 1 
      } 
    });
  };

  return (
    <section className="container mx-auto px-4 py-8 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Product Image Section */}
        <div className="animate-fade-in order-1">
          <div className="aspect-square bg-secondary rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={currentImage} 
              alt={`Kit iPhone ${selectedColor}`}
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
        </div>

        {/* Product Details Section */}
        <div className="animate-fade-in space-y-4 md:space-y-6 order-2">
          <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight">
            Kit para Transformar iPhone XR no 13 Pro Max
          </h1>

          {/* Rating Stars - Clickable */}
          <a 
            href="#reviews" 
            className="flex items-center gap-2 group cursor-pointer w-fit"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 md:h-6 md:w-6 fill-accent text-accent transition-transform group-hover:scale-110" />
              ))}
            </div>
            <span className="text-sm md:text-base font-semibold group-hover:text-accent transition-colors">
              4.9/5.0
            </span>
            <span className="text-xs md:text-sm text-muted-foreground group-hover:text-accent/80 transition-colors">
              (500+ avaliações)
            </span>
          </a>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl md:text-5xl font-display font-bold text-accent">R$ 9,90</span>
            <span className="text-muted-foreground text-sm">BRL</span>
          </div>

          {/* Color Selection */}
          <div className="space-y-3">
            <label className="text-sm md:text-base font-semibold">Escolha a Cor:</label>
            <div className="flex gap-2 md:gap-3 flex-wrap">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`px-5 md:px-6 py-2.5 md:py-3 rounded-full font-semibold text-sm md:text-base transition-all ${
                    selectedColor === color.name
                      ? "bg-primary text-primary-foreground scale-105 shadow-lg"
                      : "bg-secondary text-secondary-foreground hover:scale-105"
                  }`}
                >
                  {color.name}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="space-y-3">
            <Button
              onClick={handleBuyNow}
              size="lg"
              className="w-full text-base md:text-xl font-display font-bold py-6 md:py-7 bg-accent hover:bg-accent/90 transition-all hover:scale-[1.02] shadow-xl hover:shadow-2xl flex items-center justify-center gap-3"
            >
              <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
              COMPRAR AGORA
            </Button>
            <p className="text-center text-xs md:text-sm text-muted-foreground flex items-center justify-center gap-2">
              <MessageCircle className="h-4 w-4 text-green-600" />
              Finalize sua compra direto no WhatsApp de forma rápida e segura
            </p>
          </div>

          {/* Stock Alert */}
          <div className="flex items-center gap-2 text-accent animate-pulse-subtle bg-accent/5 p-3 md:p-4 rounded-lg border border-accent/20">
            <AlertCircle className="h-5 w-5 md:h-6 md:w-6 flex-shrink-0" />
            <p className="font-semibold text-sm md:text-base">
              <span className="font-bold">Atenção:</span> Restam apenas{" "}
              <span className="font-bold text-lg">{stockCount}</span> unidades em estoque
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;
