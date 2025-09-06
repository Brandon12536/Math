import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Download, RotateCcw, Timer } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import jsPDF from 'jspdf';

interface Question {
  id: number;
  expression: string;
  correctAnswer: number;
  operation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface UserAnswer {
  questionId: number;
  userAnswer: string;
  isCorrect: boolean;
  timeSpent: number;
}

export const SignExam = () => {
  const [questions] = useState<Question[]>([
    // Easy questions
    { id: 1, expression: "3 × 4", correctAnswer: 12, operation: "multiplication", difficulty: "easy" },
    { id: 2, expression: "(-5) × (-2)", correctAnswer: 10, operation: "multiplication", difficulty: "easy" },
    { id: 3, expression: "6 × (-3)", correctAnswer: -18, operation: "multiplication", difficulty: "easy" },
    { id: 4, expression: "(-8) ÷ 4", correctAnswer: -2, operation: "division", difficulty: "easy" },
    { id: 5, expression: "(-12) ÷ (-3)", correctAnswer: 4, operation: "division", difficulty: "easy" },
    
    // Medium questions
    { id: 6, expression: "(-7) + (-3)", correctAnswer: -10, operation: "addition", difficulty: "medium" },
    { id: 7, expression: "5 + (-8)", correctAnswer: -3, operation: "addition", difficulty: "medium" },
    { id: 8, expression: "(-9) - (-4)", correctAnswer: -5, operation: "subtraction", difficulty: "medium" },
    { id: 9, expression: "6 - (-2)", correctAnswer: 8, operation: "subtraction", difficulty: "medium" },
    { id: 10, expression: "(-15) × 3", correctAnswer: -45, operation: "multiplication", difficulty: "medium" },
    
    // Hard questions
    { id: 11, expression: "(-4) × (-7) × (-2)", correctAnswer: -56, operation: "multiplication", difficulty: "hard" },
    { id: 12, expression: "(-24) ÷ (-6) × 2", correctAnswer: 8, operation: "mixed", difficulty: "hard" },
    { id: 13, expression: "(-8) + 5 × (-2)", correctAnswer: -18, operation: "mixed", difficulty: "hard" },
    { id: 14, expression: "12 ÷ (-3) - (-5)", correctAnswer: 1, operation: "mixed", difficulty: "hard" },
    { id: 15, expression: "(-3)² × (-2)", correctAnswer: -18, operation: "power", difficulty: "hard" },
  ]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [examStartTime, setExamStartTime] = useState<number>(Date.now());
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [examFinished, setExamFinished] = useState(false);
  const [studentName, setStudentName] = useState("");
  const [showNameInput, setShowNameInput] = useState(true);

  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex]);

  const startExam = () => {
    if (studentName.trim()) {
      setShowNameInput(false);
      setExamStartTime(Date.now());
      setQuestionStartTime(Date.now());
    } else {
      toast({
        title: "Nombre requerido",
        description: "Por favor ingresa tu nombre para continuar",
        variant: "destructive"
      });
    }
  };

  const handleAnswerSubmit = () => {
    if (!currentAnswer.trim()) {
      toast({
        title: "Respuesta requerida",
        description: "Por favor ingresa una respuesta",
        variant: "destructive"
      });
      return;
    }

    const currentQuestion = questions[currentQuestionIndex];
    const userNumericAnswer = parseFloat(currentAnswer);
    const isCorrect = userNumericAnswer === currentQuestion.correctAnswer;
    const timeSpent = Date.now() - questionStartTime;

    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      userAnswer: currentAnswer,
      isCorrect,
      timeSpent
    };

    setUserAnswers([...userAnswers, newAnswer]);
    setShowResult(true);

    toast({
      title: isCorrect ? "¡Correcto!" : "Incorrecto",
      description: isCorrect 
        ? "Excelente trabajo" 
        : `La respuesta correcta es ${currentQuestion.correctAnswer}`,
      variant: isCorrect ? "default" : "destructive"
    });
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer("");
      setShowResult(false);
    } else {
      setExamFinished(true);
    }
  };

  const resetExam = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setCurrentAnswer("");
    setShowResult(false);
    setExamFinished(false);
    setExamStartTime(Date.now());
    setQuestionStartTime(Date.now());
    setShowNameInput(true);
    setStudentName("");
  };

  const calculateScore = () => {
    const correctAnswers = userAnswers.filter(answer => answer.isCorrect).length;
    return {
      correct: correctAnswers,
      total: questions.length,
      percentage: Math.round((correctAnswers / questions.length) * 100)
    };
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const score = calculateScore();
    const totalTime = Math.round((Date.now() - examStartTime) / 1000 / 60);

    // Header
    doc.setFontSize(20);
    doc.text('Reporte de Examen - Ley de Signos', 20, 30);
    
    doc.setFontSize(12);
    doc.text(`Estudiante: ${studentName}`, 20, 50);
    doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 20, 60);
    doc.text(`Tiempo total: ${totalTime} minutos`, 20, 70);
    doc.text(`Puntuación: ${score.correct}/${score.total} (${score.percentage}%)`, 20, 80);

    // Results
    doc.setFontSize(14);
    doc.text('Resultados por pregunta:', 20, 100);
    
    let yPosition = 120;
    questions.forEach((question, index) => {
      const userAnswer = userAnswers.find(answer => answer.questionId === question.id);
      if (userAnswer) {
        const status = userAnswer.isCorrect ? '✓' : '✗';
        const timeSpent = Math.round(userAnswer.timeSpent / 1000);
        
        doc.setFontSize(10);
        doc.text(`${index + 1}. ${question.expression} = ${userAnswer.userAnswer} ${status}`, 20, yPosition);
        doc.text(`Respuesta correcta: ${question.correctAnswer}`, 40, yPosition + 10);
        doc.text(`Tiempo: ${timeSpent}s`, 40, yPosition + 20);
        
        yPosition += 35;
        
        if (yPosition > 250) {
          doc.addPage();
          yPosition = 30;
        }
      }
    });

    // Performance analysis
    doc.addPage();
    doc.setFontSize(14);
    doc.text('Análisis de Rendimiento:', 20, 30);
    
    const easyQuestions = userAnswers.filter(answer => {
      const question = questions.find(q => q.id === answer.questionId);
      return question?.difficulty === 'easy';
    });
    const mediumQuestions = userAnswers.filter(answer => {
      const question = questions.find(q => q.id === answer.questionId);
      return question?.difficulty === 'medium';
    });
    const hardQuestions = userAnswers.filter(answer => {
      const question = questions.find(q => q.id === answer.questionId);
      return question?.difficulty === 'hard';
    });

    const easyCorrect = easyQuestions.filter(a => a.isCorrect).length;
    const mediumCorrect = mediumQuestions.filter(a => a.isCorrect).length;
    const hardCorrect = hardQuestions.filter(a => a.isCorrect).length;

    doc.setFontSize(10);
    doc.text(`Preguntas fáciles: ${easyCorrect}/${easyQuestions.length}`, 20, 50);
    doc.text(`Preguntas medias: ${mediumCorrect}/${mediumQuestions.length}`, 20, 60);
    doc.text(`Preguntas difíciles: ${hardCorrect}/${hardQuestions.length}`, 20, 70);

    // Recommendations
    doc.setFontSize(12);
    doc.text('Recomendaciones:', 20, 90);
    doc.setFontSize(10);
    
    if (score.percentage >= 90) {
      doc.text('¡Excelente! Dominas muy bien la ley de signos.', 20, 105);
    } else if (score.percentage >= 70) {
      doc.text('Buen trabajo. Repasa las operaciones donde tuviste errores.', 20, 105);
    } else {
      doc.text('Necesitas más práctica. Revisa la teoría y practica más ejercicios.', 20, 105);
    }

    doc.save(`Examen-Ley-Signos-${studentName.replace(/\s+/g, '-')}.pdf`);
    
    toast({
      title: "PDF generado",
      description: "Tu reporte ha sido descargado exitosamente"
    });
  };

  if (showNameInput) {
    return (
      <div className="max-w-md mx-auto space-y-6 animate-fade-in">
        <Card className="bg-gradient-card border-0 shadow-medium">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-primary">Comenzar Examen</CardTitle>
            <CardDescription>
              Ingresa tu nombre para comenzar el examen de la ley de signos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Tu nombre completo"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && startExam()}
            />
            <Button 
              onClick={startExam} 
              className="w-full" 
              variant="hero"
              size="lg"
            >
              Comenzar Examen
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (examFinished) {
    const score = calculateScore();
    const totalTime = Math.round((Date.now() - examStartTime) / 1000 / 60);

    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <Card className="bg-gradient-card border-0 shadow-medium">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-primary">¡Examen Completado!</CardTitle>
            <CardDescription className="text-lg">
              Aquí están tus resultados, {studentName}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Score Display */}
            <div className="text-center p-6 bg-primary/10 rounded-lg">
              <div className="text-4xl font-bold text-primary mb-2">
                {score.percentage}%
              </div>
              <div className="text-lg">
                {score.correct} de {score.total} respuestas correctas
              </div>
              <div className="text-sm text-muted-foreground mt-2">
                Tiempo total: {totalTime} minutos
              </div>
            </div>

            {/* Performance by Difficulty */}
            <div className="grid grid-cols-3 gap-4">
              {['easy', 'medium', 'hard'].map((difficulty) => {
                const questionsOfDifficulty = userAnswers.filter(answer => {
                  const question = questions.find(q => q.id === answer.questionId);
                  return question?.difficulty === difficulty;
                });
                const correctOfDifficulty = questionsOfDifficulty.filter(a => a.isCorrect).length;
                
                return (
                  <div key={difficulty} className="text-center p-4 bg-secondary/50 rounded-lg">
                    <div className="font-semibold capitalize">{difficulty === 'easy' ? 'Fácil' : difficulty === 'medium' ? 'Medio' : 'Difícil'}</div>
                    <div className="text-2xl font-bold text-primary">
                      {correctOfDifficulty}/{questionsOfDifficulty.length}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Feedback */}
            <div className="p-4 bg-accent/20 rounded-lg">
              <h4 className="font-semibold mb-2">Retroalimentación:</h4>
              {score.percentage >= 90 && (
                <p className="text-correct">¡Excelente! Dominas muy bien la ley de signos. Tu comprensión es sobresaliente.</p>
              )}
              {score.percentage >= 70 && score.percentage < 90 && (
                <p className="text-primary">Buen trabajo. Tienes una comprensión sólida. Repasa las áreas donde tuviste errores para mejorar aún más.</p>
              )}
              {score.percentage >= 50 && score.percentage < 70 && (
                <p className="text-orange-600">Comprensión básica alcanzada. Necesitas más práctica para dominar completamente el tema.</p>
              )}
              {score.percentage < 50 && (
                <p className="text-incorrect">Necesitas repasar la teoría y practicar más ejercicios. Te recomiendo revisar los conceptos básicos.</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              <Button onClick={generatePDF} variant="hero" size="lg">
                <Download className="mr-2" />
                Descargar PDF
              </Button>
              <Button onClick={resetExam} variant="outline" size="lg">
                <RotateCcw className="mr-2" />
                Nuevo Examen
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-white">
          <span>Pregunta {currentQuestionIndex + 1} de {questions.length}</span>
          <span className="flex items-center gap-1">
            <Timer className="h-4 w-4" />
            {studentName}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="bg-gradient-card border-0 shadow-medium">
        <CardHeader>
          <CardTitle className="text-2xl text-center">
            Resuelve la siguiente operación:
          </CardTitle>
          <div className="text-center">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
              currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {currentQuestion.difficulty === 'easy' ? 'Fácil' : 
               currentQuestion.difficulty === 'medium' ? 'Medio' : 'Difícil'}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Expression */}
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-4 font-mono">
              {currentQuestion.expression} = ?
            </div>
          </div>

          {/* Answer Input */}
          <div className="space-y-4">
            <Input
              type="number"
              placeholder="Tu respuesta"
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !showResult && handleAnswerSubmit()}
              disabled={showResult}
              className="text-center text-xl"
            />

            {!showResult ? (
              <Button 
                onClick={handleAnswerSubmit} 
                className="w-full" 
                variant="hero"
                size="lg"
              >
                Enviar Respuesta
              </Button>
            ) : (
              <div className="space-y-4">
                {/* Result Display */}
                <div className={`p-4 rounded-lg text-center ${
                  userAnswers[userAnswers.length - 1]?.isCorrect 
                    ? 'bg-correct/10 border border-correct/30' 
                    : 'bg-incorrect/10 border border-incorrect/30'
                }`}>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    {userAnswers[userAnswers.length - 1]?.isCorrect ? (
                      <CheckCircle className="h-6 w-6 text-correct" />
                    ) : (
                      <XCircle className="h-6 w-6 text-incorrect" />
                    )}
                    <span className="font-semibold">
                      {userAnswers[userAnswers.length - 1]?.isCorrect ? '¡Correcto!' : 'Incorrecto'}
                    </span>
                  </div>
                  {!userAnswers[userAnswers.length - 1]?.isCorrect && (
                    <p>La respuesta correcta es: <strong>{currentQuestion.correctAnswer}</strong></p>
                  )}
                </div>

                <Button 
                  onClick={nextQuestion} 
                  className="w-full" 
                  variant="default"
                  size="lg"
                >
                  {currentQuestionIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Examen'}
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};