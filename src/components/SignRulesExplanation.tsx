import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, X, Plus, Minus, Zap, ArrowRight, BookOpen } from "lucide-react";

export const SignRulesExplanation = () => {
  const [selectedRule, setSelectedRule] = useState<number>(0);

  const rules = [
    {
      operation: "Multiplicación",
      examples: [
        { expr: "(+) × (+)", result: "+", explanation: "Positivo por positivo = Positivo" },
        { expr: "(-) × (-)", result: "+", explanation: "Negativo por negativo = Positivo" },
        { expr: "(+) × (-)", result: "-", explanation: "Positivo por negativo = Negativo" },
        { expr: "(-) × (+)", result: "-", explanation: "Negativo por positivo = Negativo" }
      ]
    },
    {
      operation: "División",
      examples: [
        { expr: "(+) ÷ (+)", result: "+", explanation: "Positivo entre positivo = Positivo" },
        { expr: "(-) ÷ (-)", result: "+", explanation: "Negativo entre negativo = Positivo" },
        { expr: "(+) ÷ (-)", result: "-", explanation: "Positivo entre negativo = Negativo" },
        { expr: "(-) ÷ (+)", result: "-", explanation: "Negativo entre positivo = Negativo" }
      ]
    },
    {
      operation: "Suma",
      examples: [
        { expr: "(+) + (+)", result: "+", explanation: "Positivo más positivo = Positivo" },
        { expr: "(-) + (-)", result: "-", explanation: "Negativo más negativo = Negativo" },
        { expr: "(+) + (-)", result: "±", explanation: "El signo del número mayor" },
        { expr: "(-) + (+)", result: "±", explanation: "El signo del número mayor" }
      ]
    },
    {
      operation: "Resta",
      examples: [
        { expr: "(+) - (+)", result: "±", explanation: "Restar positivo del positivo" },
        { expr: "(-) - (-)", result: "±", explanation: "Restar negativo del negativo = sumar positivo" },
        { expr: "(+) - (-)", result: "+", explanation: "Restar negativo = sumar positivo" },
        { expr: "(-) - (+)", result: "-", explanation: "Restar positivo del negativo = más negativo" }
      ]
    }
  ];

  const practicalExamples = [
    { problem: "3 × 4", solution: "12", explanation: "(+) × (+) = +" },
    { problem: "(-5) × (-2)", solution: "10", explanation: "(-) × (-) = +" },
    { problem: "6 × (-3)", solution: "-18", explanation: "(+) × (-) = -" },
    { problem: "(-8) ÷ 4", solution: "-2", explanation: "(-) ÷ (+) = -" },
    { problem: "(-12) ÷ (-3)", solution: "4", explanation: "(-) ÷ (-) = +" },
    { problem: "5 + (-3)", solution: "2", explanation: "5 > 3, entonces positivo" }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center text-white">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="bg-white/20 p-3 rounded-xl">
            <BookOpen className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-5xl font-bold">Ley de Signos</h2>
        </div>
        <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
          Descubre las reglas fundamentales que rigen las operaciones con números positivos y negativos.
          Cada concepto está explicado de manera clara y visual para facilitar tu comprensión.
        </p>
      </div>

      {/* Interactive Rules Selector */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {rules.map((rule, index) => (
          <Button
            key={index}
            variant={selectedRule === index ? "hero" : "outline"}
            className={selectedRule === index ? "" : "bg-white/10 border-white/30 text-white hover:bg-white/20"}
            onClick={() => setSelectedRule(index)}
          >
            {rule.operation === "Multiplicación" && <X className="h-4 w-4 mr-2" />}
            {rule.operation === "División" && <div className="h-4 w-4 mr-2 flex items-center justify-center text-sm">÷</div>}
            {rule.operation === "Suma" && <Plus className="h-4 w-4 mr-2" />}
            {rule.operation === "Resta" && <Minus className="h-4 w-4 mr-2" />}
            {rule.operation}
          </Button>
        ))}
      </div>

      {/* Selected Rule Details */}
      <Card className="bg-gradient-card border-0 shadow-strong">
        <CardHeader>
          <CardTitle className="text-3xl text-primary flex items-center gap-3">
            {rules[selectedRule].operation === "Multiplicación" && <X className="h-8 w-8" />}
            {rules[selectedRule].operation === "División" && <div className="h-8 w-8 flex items-center justify-center text-2xl">÷</div>}
            {rules[selectedRule].operation === "Suma" && <Plus className="h-8 w-8" />}
            {rules[selectedRule].operation === "Resta" && <Minus className="h-8 w-8" />}
            {rules[selectedRule].operation}
            <Zap className="h-6 w-6 text-warning" />
          </CardTitle>
          <CardDescription className="text-lg">
            Reglas fundamentales para la {rules[selectedRule].operation.toLowerCase()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rules[selectedRule].examples.map((example, exIndex) => (
              <div key={exIndex} className="relative">
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-6 rounded-xl border border-primary/20 hover:shadow-medium transition-all duration-300 group">
                  <div className="text-center">
                    <div className="text-xl font-mono font-bold mb-3 group-hover:scale-110 transition-transform">
                      {example.expr}
                    </div>
                    <ArrowRight className="h-5 w-5 mx-auto mb-3 text-muted-foreground" />
                    <div className="text-3xl font-bold mb-3">
                      <span className={
                        example.result === "+" ? "text-correct" : 
                        example.result === "-" ? "text-incorrect" : 
                        "text-primary"
                      }>
                        {example.result}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{example.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Practical Examples */}
      <Card className="bg-gradient-card border-0 shadow-strong">
        <CardHeader>
          <CardTitle className="text-3xl text-primary flex items-center gap-3">
            <CheckCircle className="h-8 w-8" />
            Ejemplos Prácticos
            <span className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full">¡Aprende haciendo!</span>
          </CardTitle>
          <CardDescription className="text-lg">
            Observa cómo se aplican las reglas en problemas reales del día a día
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practicalExamples.map((example, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-white to-primary/5 p-6 rounded-xl border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-medium">
                  <div className="text-center">
                    <div className="bg-primary/10 rounded-lg p-4 mb-4">
                      <div className="text-xl font-bold text-primary mb-2">{example.problem}</div>
                      <ArrowRight className="h-5 w-5 mx-auto text-muted-foreground" />
                    </div>
                    <div className="text-4xl font-bold text-primary mb-3 group-hover:scale-110 transition-transform">
                      {example.solution}
                    </div>
                    <div className="bg-secondary/30 rounded-lg p-3">
                      <div className="text-sm font-medium text-muted-foreground">{example.explanation}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Points */}
      <Card className="bg-gradient-card border-0 shadow-strong">
        <CardHeader>
          <CardTitle className="text-3xl text-primary flex items-center gap-3">
            <Zap className="h-8 w-8 text-warning" />
            Puntos Clave para Recordar
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-correct/10 to-correct/5 p-6 rounded-xl border border-correct/20">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-correct mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-lg block mb-2">Multiplicación y División:</strong>
                    <p className="text-muted-foreground leading-relaxed">
                      Mismos signos = resultado positivo, signos diferentes = resultado negativo. 
                      Esta es la regla más importante que debes memorizar.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-6 rounded-xl border border-primary/20">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-lg block mb-2">Suma:</strong>
                    <p className="text-muted-foreground leading-relaxed">
                      Mismos signos = se suman y se conserva el signo. Signos diferentes = se restan y se toma el signo del número con mayor valor absoluto.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-warning/10 to-warning/5 p-6 rounded-xl border border-warning/20">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-warning mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-lg block mb-2">Resta:</strong>
                    <p className="text-muted-foreground leading-relaxed">
                      Restar un número negativo equivale a sumar un número positivo. 
                      Ejemplo: 5 - (-3) = 5 + 3 = 8
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-accent/10 to-accent/5 p-6 rounded-xl border border-accent/20">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-lg block mb-2">Regla de Oro:</strong>
                    <p className="text-muted-foreground leading-relaxed">
                      (-) × (-) = (+) es la regla más importante. Dos negativos siempre dan positivo en multiplicación y división.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};