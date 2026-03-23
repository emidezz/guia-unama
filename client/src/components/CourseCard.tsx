/**
 * CourseCard Component
 * 
 * Design: Minimalismo Corporativo
 * - Card elevado com sombra suave
 * - Hover effect: sombra aumenta (scale 1.02)
 * - Badge de status colorida (Sucesso/Atenção/Crítico)
 * - Tipografia: Poppins para título, Inter para descrição
 * 
 * Estruturas JavaScript demonstradas:
 * - Desestruturação de props
 * - Arrow functions
 * - Operador ternário para renderização condicional
 */

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, Clock } from "lucide-react";

interface CourseCardProps {
  title: string;
  professor: string;
  students: number;
  status: "active" | "pending" | "completed";
  credits: number;
  onSelect?: () => void;
}

export default function CourseCard({
  title,
  professor,
  students,
  status,
  credits,
  onSelect,
}: CourseCardProps) {
  // Desestruturação + operador ternário para determinar cor do badge
  const statusConfig = {
    active: { label: "Em Andamento", className: "badge-success" },
    pending: { label: "Pendente", className: "badge-warning" },
    completed: { label: "Concluído", className: "badge-info" },
  };

  const { label, className } = statusConfig[status];

  return (
    <Card
      className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-102 border-border"
      onClick={onSelect}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-lg font-bold text-foreground">
              {title}
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{professor}</p>
          </div>
          <div className={className}>{label}</div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Informações com ícones */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-foreground">
            <Users className="w-4 h-4 text-primary" />
            <span>
              {students} {students === 1 ? "estudante" : "estudantes"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-foreground">
            <BookOpen className="w-4 h-4 text-primary" />
            <span>{credits} créditos</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>
              {/* Array method: map para simular horários */}
              {["Seg", "Qua", "Sex"].map((dia) => dia).join(", ")}
            </span>
          </div>
        </div>

        {/* Barra de progresso visual */}
        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Progresso</span>
            <span>
              {/* Operador ternário para calcular progresso baseado no status */}
              {status === "completed"
                ? "100%"
                : status === "active"
                  ? "65%"
                  : "0%"}
            </span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                status === "completed"
                  ? "bg-chart-1 w-full"
                  : status === "active"
                    ? "bg-chart-2 w-2/3"
                    : "bg-chart-4 w-0"
              }`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
