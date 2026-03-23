/**
 * Home Page - Guia do Estudante UNAMA
 * 
 * Design: Minimalismo Corporativo
 * - Layout limpo com hierarquia clara
 * - Componentes reutilizáveis
 * - Gerenciamento de estado com useState
 * - Renderização dinâmica baseada em estado
 * 
 * Estruturas JavaScript demonstradas:
 * - useState hook para gerenciar estado da página
 * - useEffect hook para efeitos colaterais
 * - Arrow functions com lógica complexa
 * - Array methods: filter, map, sort
 * - Desestruturação de props e estado
 * - Operador ternário para renderização condicional
 * - Spread operator para imutabilidade
 */

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CourseCard from "@/components/CourseCard";
import CourseFilter, { FilterState } from "@/components/CourseFilter";
import { BookOpen, Users, Award, TrendingUp } from "lucide-react";

// Interface para tipagem dos dados de disciplina
interface Course {
  id: string;
  title: string;
  professor: string;
  students: number;
  status: "active" | "pending" | "completed";
  credits: number;
}

export default function Home() {
  // Estado: lista de disciplinas
  const [courses, setCourses] = useState<Course[]>([
    {
      id: "1",
      title: "Desenvolvimento Web Avançado",
      professor: "Prof. Carlos Silva",
      students: 28,
      status: "active",
      credits: 4,
    },
    {
      id: "2",
      title: "Banco de Dados Relacional",
      professor: "Prof. Maria Santos",
      students: 35,
      status: "active",
      credits: 3,
    },
    {
      id: "3",
      title: "Arquitetura de Software",
      professor: "Prof. João Oliveira",
      students: 22,
      status: "pending",
      credits: 4,
    },
    {
      id: "4",
      title: "Segurança da Informação",
      professor: "Prof. Ana Costa",
      students: 18,
      status: "completed",
      credits: 3,
    },
    {
      id: "5",
      title: "Machine Learning Aplicado",
      professor: "Prof. Roberto Alves",
      students: 15,
      status: "pending",
      credits: 4,
    },
    {
      id: "6",
      title: "DevOps e Cloud Computing",
      professor: "Prof. Lucas Ferreira",
      students: 25,
      status: "active",
      credits: 3,
    },
  ]);

  // Estado: filtros ativos
  const [filters, setFilters] = useState<FilterState>({
    status: "all",
    sortBy: "name",
  });

  // Estado: disciplina selecionada para visualização
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Estado: modo de visualização (grid ou lista)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Efeito: atualizar quando filtros mudam
  useEffect(() => {
    console.log("Filtros atualizados:", filters);
  }, [filters]);

  // Arrow function: filtrar e ordenar disciplinas
  const getFilteredAndSortedCourses = (): Course[] => {
    // Desestruturação: extrair filtros
    const { status, sortBy } = filters;

    // Array method: filter para aplicar filtro de status
    let filtered = courses.filter((course) =>
      status === "all" ? true : course.status === status
    );

    // Array method: sort para ordenar disciplinas
    filtered = filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.title.localeCompare(b.title);
        case "professor":
          return a.professor.localeCompare(b.professor);
        case "students":
          return b.students - a.students;
        default:
          return 0;
      }
    });

    return filtered;
  };

  // Arrow function: calcular estatísticas
  const calculateStats = () => {
    return {
      total: courses.length,
      active: courses.filter((c) => c.status === "active").length,
      completed: courses.filter((c) => c.status === "completed").length,
      totalCredits: courses.reduce((sum, c) => sum + c.credits, 0),
    };
  };

  // Desestruturação: extrair estatísticas
  const { total, active, completed, totalCredits } = calculateStats();

  // Array de disciplinas filtradas e ordenadas
  const filteredCourses = getFilteredAndSortedCourses();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-10">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-primary">
                Guia do Estudante UNAMA
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Gerenciamento de disciplinas e progresso acadêmico
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-chart-1 text-white">
                {active} ativa{active !== 1 ? "s" : ""}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {/* Card de Estatística: Total de Disciplinas */}
          <Card className="card-elevated">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="text-2xl font-bold text-foreground">{total}</p>
                </div>
                <BookOpen className="w-8 h-8 text-primary opacity-50" />
              </div>
            </CardContent>
          </Card>

          {/* Card de Estatística: Disciplinas Ativas */}
          <Card className="card-elevated">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Em Andamento</p>
                  <p className="text-2xl font-bold text-chart-1">{active}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-chart-1 opacity-50" />
              </div>
            </CardContent>
          </Card>

          {/* Card de Estatística: Disciplinas Concluídas */}
          <Card className="card-elevated">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Concluídas</p>
                  <p className="text-2xl font-bold text-chart-2">{completed}</p>
                </div>
                <Award className="w-8 h-8 text-chart-2 opacity-50" />
              </div>
            </CardContent>
          </Card>

          {/* Card de Estatística: Total de Créditos */}
          <Card className="card-elevated">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Créditos</p>
                  <p className="text-2xl font-bold text-foreground">
                    {totalCredits}
                  </p>
                </div>
                <Users className="w-8 h-8 text-primary opacity-50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtros e Controles */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
          {/* Painel de Filtros */}
          <div className="lg:col-span-1">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-base">Filtros</CardTitle>
              </CardHeader>
              <CardContent>
                <CourseFilter
                  onFilterChange={(newFilters) => setFilters(newFilters)}
                />
              </CardContent>
            </Card>
          </div>

          {/* Lista de Disciplinas */}
          <div className="lg:col-span-3">
            <div className="space-y-4">
              {/* Controles de Visualização */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {/* Operador ternário: mensagem dinâmica */}
                  {filteredCourses.length === 0
                    ? "Nenhuma disciplina encontrada"
                    : `${filteredCourses.length} disciplina${
                        filteredCourses.length !== 1 ? "s" : ""
                      } encontrada${filteredCourses.length !== 1 ? "s" : ""}`}
                </p>

                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={viewMode === "grid" ? "bg-chart-1 hover:bg-chart-1 text-white" : ""}
                  >
                    Grade
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={viewMode === "list" ? "bg-chart-1 hover:bg-chart-1 text-white" : ""}
                  >
                    Lista
                  </Button>
                </div>
              </div>

              {/* Grid/Lista de Disciplinas */}
              <div
                className={
                  /* Operador ternário: classe condicional para layout */
                  viewMode === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                    : "space-y-4"
                }
              >
                {/* Array method: map para renderizar cards de disciplina */}
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    title={course.title}
                    professor={course.professor}
                    students={course.students}
                    status={course.status}
                    credits={course.credits}
                    onSelect={() => setSelectedCourse(course)}
                  />
                ))}
              </div>

              {/* Mensagem quando nenhuma disciplina é encontrada */}
              {filteredCourses.length === 0 && (
                <Card className="card-elevated border-2 border-dashed">
                  <CardContent className="pt-12 pb-12 text-center">
                    <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground">
                      Nenhuma disciplina encontrada com os filtros selecionados.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>

        {/* Painel de Detalhes da Disciplina Selecionada */}
        {selectedCourse && (
          <div className="mt-8 p-6 bg-secondary rounded-lg border border-border">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {selectedCourse.title}
                </h2>
                <p className="text-muted-foreground mt-1">
                  {selectedCourse.professor}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedCourse(null)}
              >
                Fechar
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Estudantes</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedCourse.students}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Créditos</p>
                <p className="text-lg font-semibold text-foreground">
                  {selectedCourse.credits}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p
                  className={`text-lg font-semibold ${
                    selectedCourse.status === "active"
                      ? "text-chart-1"
                      : selectedCourse.status === "completed"
                        ? "text-chart-2"
                        : "text-chart-4"
                  }`}
                >
                  {selectedCourse.status === "active"
                    ? "Em Andamento"
                    : selectedCourse.status === "completed"
                      ? "Concluído"
                      : "Pendente"}
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
