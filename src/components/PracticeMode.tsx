import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Lightbulb, RefreshCw, TrendingUp, Target } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface PracticeQuestion {
  id: number;
  expression: string;
  correctAnswer: number;
  operation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
  hint: string;
}

export const PracticeMode = () => {
  const [practiceQuestions] = useState<PracticeQuestion[]>([
    // Easy questions
    { 
      id: 1, 
      expression: "5 × 3", 
      correctAnswer: 15, 
      operation: "multiplication", 
      difficulty: "easy",
      explanation: "Positivo × Positivo = Positivo. Simplemente multiplicamos: 5 × 3 = 15",
      hint: "Ambos números son positivos, el resultado será positivo"
    },
    { 
      id: 2, 
      expression: "(-4) × (-2)", 
      correctAnswer: 8, 
      operation: "multiplication", 
      difficulty: "easy",
      explanation: "Negativo × Negativo = Positivo. Los signos iguales dan resultado positivo: 4 × 2 = 8",
      hint: "Recuerda: menos por menos = más"
    },
    { 
      id: 3, 
      expression: "7 × (-3)", 
      correctAnswer: -21, 
      operation: "multiplication", 
      difficulty: "easy",
      explanation: "Positivo × Negativo = Negativo. Signos diferentes dan resultado negativo: 7 × 3 = 21, pero con signo negativo",
      hint: "Signos diferentes = resultado negativo"
    },
    { 
      id: 4, 
      expression: "(-12) ÷ 4", 
      correctAnswer: -3, 
      operation: "division", 
      difficulty: "easy",
      explanation: "Negativo ÷ Positivo = Negativo. 12 ÷ 4 = 3, pero conservamos el signo negativo",
      hint: "El dividendo es negativo, el resultado será negativo"
    },
    { 
      id: 5, 
      expression: "15 ÷ (-5)", 
      correctAnswer: -3, 
      operation: "division", 
      difficulty: "easy",
      explanation: "Positivo ÷ Negativo = Negativo. 15 ÷ 5 = 3, pero el divisor negativo hace el resultado negativo",
      hint: "El divisor es negativo, cambia el signo del resultado"
    },
    
    // Medium questions
    { 
      id: 6, 
      expression: "(-8) + (-5)", 
      correctAnswer: -13, 
      operation: "addition", 
      difficulty: "medium",
      explanation: "Negativo + Negativo = Negativo. Sumamos los valores: 8 + 5 = 13, y conservamos el signo negativo",
      hint: "Suma de negativos: suma los números y mantén el signo negativo"
    },
    { 
      id: 7, 
      expression: "12 + (-7)", 
      correctAnswer: 5, 
      operation: "addition", 
      difficulty: "medium",
      explanation: "Positivo + Negativo: restamos el menor del mayor. 12 - 7 = 5. Como 12 > 7, el resultado es positivo",
      hint: "Toma el signo del número con mayor valor absoluto"
    },
    { 
      id: 8, 
      expression: "(-15) - (-8)", 
      correctAnswer: -7, 
      operation: "subtraction", 
      difficulty: "medium",
      explanation: "Restar un negativo = sumar un positivo. (-15) + 8 = -7",
      hint: "Menos menos = más. Convierte la resta en suma"
    },
    { 
      id: 9, 
      expression: "9 - (-4)", 
      correctAnswer: 13, 
      operation: "subtraction", 
      difficulty: "medium",
      explanation: "Restar un negativo = sumar un positivo. 9 + 4 = 13",
      hint: "Restar un negativo es lo mismo que sumar un positivo"
    },
    { 
      id: 10, 
      expression: "(-20) ÷ (-4)", 
      correctAnswer: 5, 
      operation: "division", 
      difficulty: "medium",
      explanation: "Negativo ÷ Negativo = Positivo. 20 ÷ 4 = 5, y signos iguales dan resultado positivo",
      hint: "Mismos signos en división = resultado positivo"
    },
    
    // Hard questions
    { 
      id: 11, 
      expression: "(-3) × (-4) × (-2)", 
      correctAnswer: -24, 
      operation: "multiplication", 
      difficulty: "hard",
      explanation: "Tres negativos: (-3) × (-4) = 12, luego 12 × (-2) = -24. Número impar de negativos = resultado negativo",
      hint: "Cuenta los signos negativos: impar = negativo, par = positivo"
    },
    { 
      id: 12, 
      expression: "18 ÷ (-3) × 2", 
      correctAnswer: -12, 
      operation: "mixed", 
      difficulty: "hard",
      explanation: "De izquierda a derecha: 18 ÷ (-3) = -6, luego (-6) × 2 = -12",
      hint: "Resuelve paso a paso de izquierda a derecha"
    },
    { 
      id: 13, 
      expression: "(-5) + 3 × (-2)", 
      correctAnswer: -11, 
      operation: "mixed", 
      difficulty: "hard",
      explanation: "Primero multiplicación: 3 × (-2) = -6. Luego suma: (-5) + (-6) = -11",
      hint: "Recuerda el orden de operaciones: primero multiplicación"
    },
    { 
      id: 14, 
      expression: "(-16) ÷ 8 - (-3)", 
      correctAnswer: 1, 
      operation: "mixed", 
      difficulty: "hard",
      explanation: "Paso a paso: (-16) ÷ 8 = -2, luego (-2) - (-3) = (-2) + 3 = 1",
      hint: "División primero, luego convierte la resta de negativo en suma"
    },
    { 
      id: 15, 
      expression: "(-2)³ + 5", 
      correctAnswer: -3, 
      operation: "power", 
      difficulty: "hard",
      explanation: "(-2)³ = (-2) × (-2) × (-2) = -8. Luego (-8) + 5 = -3",
      hint: "Potencia impar de número negativo = resultado negativo"
    }
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [streak, setStreak] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);

  const currentQuestion = practiceQuestions[currentQuestionIndex];

  const handleSubmit = () => {
    if (!userAnswer.trim()) {
      toast({
        title: "Respuesta requerida",
        description: "Por favor ingresa una respuesta",
        variant: "destructive"
      });
      return;
    }

    const userNumericAnswer = parseFloat(userAnswer);
    const isCorrect = userNumericAnswer === currentQuestion.correctAnswer;
    
    setShowResult(true);
    setAnsweredQuestions([...answeredQuestions, currentQuestion.id]);
    
    if (isCorrect) {
      setStreak(streak + 1);
      setTotalCorrect(totalCorrect + 1);
      toast({
        title: "¡Excelente! 🎉",
        description: `Respuesta correcta. Racha: ${streak + 1}`,
      });
    } else {
      setStreak(0);
      toast({
        title: "Incorrecto",
        description: "Revisa la explicación para entender mejor",
        variant: "destructive"
      });
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < practiceQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setCurrentQuestionIndex(0);
    }
    setUserAnswer("");
    setShowResult(false);
    setShowHint(false);
  };

  const resetPractice = () => {
    setCurrentQuestionIndex(0);
    setUserAnswer("");
    setShowResult(false);
    setShowHint(false);
    setAnsweredQuestions([]);
    setStreak(0);
    setTotalCorrect(0);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'hard': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getDifficultyText = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Fácil';
      case 'medium': return 'Medio';
      case 'hard': return 'Difícil';
      default: return difficulty;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header with Stats */}
      <div className="text-center">
        <h2 className="text-4xl font-bold text-white mb-4">🎯 Modo Práctica</h2>
        <p className="text-xl text-white/90 mb-6">
          Aprende paso a paso con explicaciones detalladas
        </p>
        
        {/* Stats */}
        <div className="flex justify-center gap-6 mb-6">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-white">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <span className="font-medium">Racha: {streak}</span>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-white">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              <span className="font-medium">Correctas: {totalCorrect}</span>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 text-white">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Progreso: {answeredQuestions.length}/{practiceQuestions.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Practice Question */}
      <Card className="bg-gradient-card border-0 shadow-strong">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl text-primary mb-2">
                Pregunta {currentQuestionIndex + 1} de {practiceQuestions.length}
              </CardTitle>
              <CardDescription className="text-base">
                Resuelve paso a paso y aprende con cada ejercicio
              </CardDescription>
            </div>
            <Badge className={`${getDifficultyColor(currentQuestion.difficulty)} border`}>
              {getDifficultyText(currentQuestion.difficulty)}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Expression */}
          <div className="text-center bg-primary/5 p-8 rounded-xl border border-primary/20">
            <div className="text-5xl font-bold text-primary mb-4 font-mono">
              {currentQuestion.expression} = ?
            </div>
            <div className="text-sm text-muted-foreground">
              Operación: {currentQuestion.operation === 'multiplication' ? 'Multiplicación' :
                         currentQuestion.operation === 'division' ? 'División' :
                         currentQuestion.operation === 'addition' ? 'Suma' :
                         currentQuestion.operation === 'subtraction' ? 'Resta' :
                         currentQuestion.operation === 'mixed' ? 'Operaciones mixtas' :
                         'Potencias'}
            </div>
          </div>

          {/* Hint Section */}
          {!showResult && (
            <div className="space-y-4">
              {!showHint ? (
                <Button 
                  variant="outline" 
                  onClick={() => setShowHint(true)}
                  className="w-full border-dashed border-2 hover:bg-accent/50"
                >
                  <Lightbulb className="mr-2 h-4 w-4" />
                  ¿Necesitas una pista?
                </Button>
              ) : (
                <div className="bg-warning/10 border border-warning/30 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 text-warning mt-0.5" />
                    <div>
                      <h4 className="font-medium text-warning mb-1">💡 Pista:</h4>
                      <p className="text-sm">{currentQuestion.hint}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Answer Input */}
          <div className="space-y-4">
            <Input
              type="number"
              placeholder="Ingresa tu respuesta"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !showResult && handleSubmit()}
              disabled={showResult}
              className="text-center text-xl h-14 text-primary font-semibold border-2 focus:border-primary"
            />

            {!showResult ? (
              <Button 
                onClick={handleSubmit} 
                variant="practice" 
                size="lg"
                className="w-full h-12"
              >
                Verificar Respuesta
              </Button>
            ) : (
              <div className="space-y-4">
                {/* Result */}
                <div className={`p-6 rounded-xl border-2 ${
                  parseFloat(userAnswer) === currentQuestion.correctAnswer
                    ? 'bg-correct/10 border-correct/30' 
                    : 'bg-incorrect/10 border-incorrect/30'
                }`}>
                  <div className="flex items-center gap-3 mb-4">
                    {parseFloat(userAnswer) === currentQuestion.correctAnswer ? (
                      <CheckCircle className="h-8 w-8 text-correct" />
                    ) : (
                      <XCircle className="h-8 w-8 text-incorrect" />
                    )}
                    <div>
                      <h4 className="text-xl font-bold">
                        {parseFloat(userAnswer) === currentQuestion.correctAnswer ? '¡Correcto!' : 'Incorrecto'}
                      </h4>
                      {parseFloat(userAnswer) !== currentQuestion.correctAnswer && (
                        <p className="text-lg">La respuesta correcta es: <strong>{currentQuestion.correctAnswer}</strong></p>
                      )}
                    </div>
                  </div>

                  {/* Explanation */}
                  <div className="bg-white/50 p-4 rounded-lg">
                    <h5 className="font-semibold mb-2">📚 Explicación:</h5>
                    <p className="text-sm leading-relaxed">{currentQuestion.explanation}</p>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex gap-3">
                  <Button 
                    onClick={nextQuestion} 
                    variant="practice" 
                    size="lg"
                    className="flex-1"
                  >
                    {currentQuestionIndex < practiceQuestions.length - 1 ? 'Siguiente Pregunta' : 'Reiniciar Práctica'}
                  </Button>
                  <Button 
                    onClick={resetPractice} 
                    variant="outline" 
                    size="lg"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Progress Bar */}
      <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
        <div className="flex justify-between text-white mb-2">
          <span className="text-sm">Progreso de práctica</span>
          <span className="text-sm">{answeredQuestions.length}/{practiceQuestions.length}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-gradient-practice h-2 rounded-full transition-all duration-500"
            style={{ width: `${(answeredQuestions.length / practiceQuestions.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};