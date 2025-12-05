import { Button } from "@/components/ui/button";
import { ArrowRight, Code2, Sparkles } from "lucide-react";

const Index = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden font-[Poppins]">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <section className="relative z-10 container mx-auto px-6 py-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border shadow-sm mb-8 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Bienvenue sur mon portfolio
            </span>
          </div>

          <h1 
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Oussayed{" "}
            <span className="text-gradient">Tlili</span>
          </h1>

          <div 
            className="flex items-center gap-3 mb-8 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Code2 className="w-5 h-5 text-primary" />
            <p className="text-xl sm:text-2xl font-medium text-muted-foreground">
              Développeur Frontend en devenir
            </p>
          </div>

          <p 
            className="text-base sm:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed opacity-0 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            Passionné par la création d'interfaces web modernes et intuitives. 
            Je transforme des idées en expériences digitales élégantes.
          </p>

          <div 
            className="opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.7s" }}
          >
            <Button variant="hero" size="xl">
              Voir mes projets
              <ArrowRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <div 
            className="mt-16 flex items-center gap-8 text-muted-foreground/50 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.9s" }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-medium">React</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.2s" }} />
              <span className="text-sm font-medium">TypeScript</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0.4s" }} />
              <span className="text-sm font-medium">Tailwind</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Index;
