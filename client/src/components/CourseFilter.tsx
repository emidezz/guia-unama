/**
 * CourseFilter Component
 * 
 * Design: Minimalismo Corporativo
 * - Filtros em linha horizontal
 * - Botões com estado ativo/inativo
 * - Transições suaves entre estados
 * 
 * Estruturas JavaScript demonstradas:
 * - useState hook para gerenciamento de estado
 * - Arrow functions com lógica
 * - Array methods (filter, map)
 * - Desestruturação de props
 * - Operador ternário para classes condicionais
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";

interface CourseFilterProps {
  onFilterChange?: (filters: FilterState) => void;
}

export interface FilterState {
  status: "all" | "active" | "pending" | "completed";
  sortBy: "name" | "professor" | "students";
}

export default function CourseFilter({ onFilterChange }: CourseFilterProps) {
  // Estado: gerenciar filtros selecionados
  const [filters, setFilters] = useState<FilterState>({
    status: "all",
    sortBy: "name",
  });

  // Array de opções de filtro
  const statusOptions = [
    { value: "all" as const, label: "Todas" },
    { value: "active" as const, label: "Em Andamento" },
    { value: "pending" as const, label: "Pendentes" },
    { value: "completed" as const, label: "Concluídas" },
  ];

  const sortOptions = [
    { value: "name" as const, label: "Nome" },
    { value: "professor" as const, label: "Professor" },
    { value: "students" as const, label: "Estudantes" },
  ];

  // Arrow function: atualizar filtro de status
  const handleStatusChange = (newStatus: FilterState["status"]) => {
    const updatedFilters = { ...filters, status: newStatus };
    setFilters(updatedFilters);
    onFilterChange?.(updatedFilters);
  };

  // Arrow function: atualizar filtro de ordenação
  const handleSortChange = (newSort: FilterState["sortBy"]) => {
    const updatedFilters = { ...filters, sortBy: newSort };
    setFilters(updatedFilters);
    onFilterChange?.(updatedFilters);
  };

  return (
    <div className="space-y-4">
      {/* Filtro por Status */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Filter className="w-4 h-4 text-primary" />
          <span>Status</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Array method: map para renderizar botões de filtro */}
          {statusOptions.map((option) => (
            <Button
              key={option.value}
              variant={
                /* Operador ternário: determinar variante do botão */
                filters.status === option.value ? "default" : "outline"
              }
              size="sm"
              onClick={() => handleStatusChange(option.value)}
              className={`transition-all duration-200 ${
                filters.status === option.value
                  ? "bg-chart-1 hover:bg-chart-1 text-white"
                  : ""
              }`}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Filtro por Ordenação */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Filter className="w-4 h-4 text-primary" />
          <span>Ordenar por</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Array method: map para renderizar botões de ordenação */}
          {sortOptions.map((option) => (
            <Button
              key={option.value}
              variant={
                /* Operador ternário: determinar variante do botão */
                filters.sortBy === option.value ? "default" : "outline"
              }
              size="sm"
              onClick={() => handleSortChange(option.value)}
              className={`transition-all duration-200 ${
                filters.sortBy === option.value
                  ? "bg-chart-1 hover:bg-chart-1 text-white"
                  : ""
              }`}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Resumo dos filtros ativos */}
      <div className="pt-2 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Filtros ativos:{" "}
          <span className="font-semibold text-foreground">
            {/* Desestruturação: extrair valores do estado */}
            {filters.status !== "all" ? filters.status : "nenhum"}
            {" | "}
            Ordenar por: {filters.sortBy}
          </span>
        </p>
      </div>
    </div>
  );
}
