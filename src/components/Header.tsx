const Header = () => {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b border-border/40">
      {/* Faixa de Frete Grátis - Minimalista */}
      <div className="bg-primary/90 text-primary-foreground text-center py-2 px-4">
        <p className="text-xs md:text-sm font-medium flex items-center justify-center gap-2">
          <span>🚚</span>
          Frete Grátis para todo Brasil
        </p>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4 md:py-5">
        <div className="flex items-center justify-center">
          <h1 className="text-lg md:text-2xl font-display font-semibold tracking-tight text-foreground">ZK Imports</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
