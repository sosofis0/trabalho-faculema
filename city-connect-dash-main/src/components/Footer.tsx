interface FooterProps {
  variant?: "default" | "opaque";
}

const Footer = ({ variant = "default" }: FooterProps) => {
  const backgroundClass =
    variant === "opaque"
      ? "bg-white/60 backdrop-blur-sm rounded-t-2xl"
      : "bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5";

  return (
    <footer className={`${backgroundClass} border-t border-border/30 mt-8`}>
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="text-center">
          <p className="text-muted-foreground text-sm leading-relaxed">
            Plataforma desenvolvida por{" "}
            <span className="text-primary font-medium">Sofia Emilly</span> e{" "}
            <span className="text-primary font-medium">Arthur Aurino</span> com
            orientação do{" "}
            <span className="text-secondary font-medium">
              Professor Arthur Silva
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
