import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, BookOpen, Download, Star, Target, Brain, Zap } from "lucide-react";
import { SignRulesExplanation } from "@/components/SignRulesExplanation";
import { SignExam } from "@/components/SignExam";
import { PracticeMode } from "@/components/PracticeMode";

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'theory' | 'practice' | 'exam'>('home');

  return (
    <div className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/10 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-white/8 rounded-full blur-xl animate-ping"></div>
      </div>

      {/* Header */}
      <header className="container mx-auto px-4 py-6 relative z-10">
        <nav className="flex items-center justify-between backdrop-blur-sm bg-white/10 rounded-2xl p-4 border border-white/20">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Calculator className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">MathSigns</h1>
              <p className="text-sm text-white/70">Aprende matemáticas</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button 
              variant={currentView === 'home' ? 'hero' : 'ghost'}
              className={currentView === 'home' ? '' : 'text-white hover:bg-white/20 border-white/30'}
              onClick={() => setCurrentView('home')}
            >
              Inicio
            </Button>
            <Button 
              variant={currentView === 'theory' ? 'theory' : 'ghost'}
              className={currentView === 'theory' ? '' : 'text-white hover:bg-white/20 border-white/30'}
              onClick={() => setCurrentView('theory')}
            >
              Teoría
            </Button>
            <Button 
              variant={currentView === 'practice' ? 'practice' : 'ghost'}
              className={currentView === 'practice' ? '' : 'text-white hover:bg-white/20 border-white/30'}
              onClick={() => setCurrentView('practice')}
            >
              Práctica
            </Button>
            <Button 
              variant={currentView === 'exam' ? 'warning' : 'ghost'}
              className={currentView === 'exam' ? '' : 'text-white hover:bg-white/20 border-white/30'}
              onClick={() => setCurrentView('exam')}
            >
              Examen
            </Button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-12 relative z-10">
        {currentView === 'home' && (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="text-center py-20">
              <div className="animate-fade-in">
                <div className="mb-8">
                  <span className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                    ✨ Plataforma de aprendizaje matemático
                  </span>
                </div>
                <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
                  Domina la
                  <span className="block bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                    Ley de Signos
                  </span>
                </h2>
                <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
                  Aprende, practica y domina las reglas fundamentales de los signos en matemáticas 
                  con nuestra plataforma interactiva diseñada para estudiantes de todos los niveles.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Button 
                    variant="hero" 
                    size="lg"
                    onClick={() => setCurrentView('theory')}
                    className="text-lg px-8 py-4 h-14 min-w-48"
                  >
                    <BookOpen className="mr-2 h-5 w-5" />
                    Comenzar con Teoría
                  </Button>
                  <Button 
                    variant="practice" 
                    size="lg"
                    onClick={() => setCurrentView('practice')}
                    className="text-lg px-8 py-4 h-14 min-w-48"
                  >
                    <Target className="mr-2 h-5 w-5" />
                    Modo Práctica
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-lg px-8 py-4 h-14 min-w-48"
                    onClick={() => setCurrentView('exam')}
                  >
                    <Star className="mr-2 h-5 w-5" />
                    Hacer Examen
                  </Button>
                </div>
              </div>
            </section>

            {/* Features */}
            <section className="grid md:grid-cols-4 gap-8">
              {[
                {
                  icon: BookOpen,
                  title: "Teoría Completa",
                  description: "Explicación detallada de todas las reglas de signos con ejemplos prácticos y visuales.",
                  color: "text-green-400",
                  gradient: "from-green-400 to-emerald-500"
                },
                {
                  icon: Target,
                  title: "Modo Práctica",
                  description: "Ejercicios guiados con pistas, explicaciones detalladas y aprendizaje paso a paso.",
                  color: "text-purple-400",
                  gradient: "from-purple-400 to-pink-500"
                },
                {
                  icon: Brain,
                  title: "Ejercicios Adaptativos",
                  description: "Preguntas de diferentes niveles que se adaptan a tu progreso de aprendizaje.",
                  color: "text-blue-400",
                  gradient: "from-blue-400 to-cyan-500"
                },
                {
                  icon: Download,
                  title: "Reporte Detallado",
                  description: "Descarga un análisis completo de tu rendimiento con recomendaciones personalizadas.",
                  color: "text-orange-400",
                  gradient: "from-orange-400 to-red-500"
                }
              ].map((feature, index) => (
                <Card key={index} className="bg-gradient-card border-0 shadow-strong hover:shadow-glow transition-all duration-500 hover:scale-105 group">
                  <CardHeader className="text-center pb-4">
                    <div className={`mx-auto mb-4 p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-medium`}>
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </section>
            {/* Stats Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">15</div>
                <div className="text-white/80">Tipos de Ejercicios</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">3</div>
                <div className="text-white/80">Niveles de Dificultad</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20">
                <div className="text-4xl font-bold text-white mb-2">100%</div>
                <div className="text-white/80">Explicaciones Detalladas</div>
              </div>
            </section>
          </div>
        )}

        {currentView === 'theory' && <SignRulesExplanation />}
        {currentView === 'practice' && <PracticeMode />}
        {currentView === 'exam' && <SignExam />}
      </main>
    </div>
  );
};

export default Index;