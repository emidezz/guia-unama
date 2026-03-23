# Guia do Estudante UNAMA - Aula 4: Alta Performance Web

Aplicação React desenvolvida para a Aula 4 de Alta Performance Web, demonstrando conceitos fundamentais de desenvolvimento front-end moderno com componentes reutilizáveis, gerenciamento de estado e interação fluida com o usuário.

## 🎯 Objetivos da Aula

- ✅ Usar React como framework front-end
- ✅ Desenvolver pelo menos 2 componentes reutilizáveis
- ✅ Implementar gerenciamento de estado com hooks
- ✅ Criar renderização dinâmica baseada em estado
- ✅ Implementar interação com usuário
- ✅ Demonstrar estruturas JavaScript avançadas

## 🚀 Tecnologias Utilizadas

- **React 19** - Framework front-end
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Estilização
- **Vite** - Build tool
- **shadcn/ui** - Componentes UI
- **Lucide React** - Ícones

## 📁 Estrutura do Projeto

```
guia-estudante-unama/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CourseCard.tsx      # Componente de card de disciplina
│   │   │   └── CourseFilter.tsx    # Componente de filtros
│   │   ├── pages/
│   │   │   └── Home.tsx            # Página principal
│   │   ├── App.tsx                 # Roteamento
│   │   ├── main.tsx                # Entry point
│   │   └── index.css               # Estilos globais
│   ├── public/
│   └── index.html
├── presentation/
│   ├── slide_1_intro.html
│   ├── slide_2_react_why.html
│   ├── slide_3_state_management.html
│   ├── slide_4_javascript_structures.html
│   ├── slide_5_dynamic_rendering.html
│   ├── slide_6_architecture.html
│   ├── slide_7_visual_demo.html
│   ├── slide_8_code_demo.html
│   ├── slide_9_why_react_choice.html
│   └── slide_10_conclusion.html
├── Apresentacao_Aula4_AltaPerformanceWeb.pptx
├── ideas.md                        # Brainstorm de design
├── slide_content.md                # Conteúdo dos slides
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🎨 Design System

**Paleta Corporativa UNAMA:**
- Azul UNAMA: `#1e40af` - Cor primária
- Verde Menta: `#10b981` - Ações e sucesso
- Cinza Neutro: `#6b7280` - Textos secundários
- Branco Puro: `#ffffff` - Fundo

**Tipografia:**
- Títulos: **Poppins Bold** (identidade de marca)
- Corpo: **Inter Regular** (legibilidade)

## 🔧 Componentes Implementados

### CourseCard
Componente reutilizável que exibe informações de uma disciplina:
- Título e professor
- Status com badge colorida
- Número de estudantes
- Créditos
- Barra de progresso
- Interação ao clicar

**Estruturas JavaScript demonstradas:**
- Arrow functions
- Desestruturação de props
- Operador ternário para renderização condicional

### CourseFilter
Componente que gerencia filtros e ordenação:
- Filtros por status (Todas, Em Andamento, Pendentes, Concluídas)
- Ordenação (Nome, Professor, Estudantes)
- Estado com `useState`
- Callbacks para notificar componente pai

**Estruturas JavaScript demonstradas:**
- useState hook
- Arrow functions com lógica
- Array methods (map)
- Spread operator para imutabilidade

## 📊 Gerenciamento de Estado

A aplicação utiliza **React Hooks** para gerenciar estado:

```typescript
// Estado de filtros
const [filters, setFilters] = useState<FilterState>({
  status: "all",
  sortBy: "name",
});

// Estado de disciplina selecionada
const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

// Estado de modo de visualização
const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
```

## 🎬 Renderização Dinâmica

A renderização é dinâmica baseada no estado:

```typescript
// Filtrar e ordenar disciplinas
const getFilteredAndSortedCourses = (): Course[] => {
  const { status, sortBy } = filters;
  
  let filtered = courses.filter((course) =>
    status === "all" ? true : course.status === status
  );
  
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
```

## 🖱️ Interação com Usuário

- **Filtros**: Clique em botões para filtrar por status
- **Ordenação**: Selecione como ordenar a lista
- **Modo de Visualização**: Alterne entre grid e lista
- **Seleção**: Clique em um card para ver detalhes
- **Feedback Visual**: Badges coloridas e barras de progresso

## 📚 Estruturas JavaScript Demonstradas

### Arrow Functions
```typescript
const handleStatusChange = (newStatus: FilterState["status"]) => {
  const updatedFilters = { ...filters, status: newStatus };
  setFilters(updatedFilters);
  onFilterChange?.(updatedFilters);
};
```

### Array Methods
```typescript
// filter
const filtered = courses.filter((course) => course.status === "active");

// map
{statusOptions.map((option) => (
  <Button key={option.value} onClick={() => handleStatusChange(option.value)}>
    {option.label}
  </Button>
))}

// sort
filtered.sort((a, b) => a.title.localeCompare(b.title));
```

### Desestruturação
```typescript
// Props
const { onFilterChange } = props;

// Estado
const { status, sortBy } = filters;

// Array
const [courses, setCourses] = useState<Course[]>([...]);
```

### Operador Ternário
```typescript
variant={filters.status === option.value ? "default" : "outline"}

viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-4" : "space-y-4"
```

### Spread Operator
```typescript
const updatedFilters = { ...filters, status: newStatus };
```

## 🚀 Como Executar

### Instalação
```bash
npm install
# ou
pnpm install
```

### Desenvolvimento
```bash
npm run dev
# ou
pnpm dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build
```bash
npm run build
# ou
pnpm build
```

## 📊 Apresentação

A apresentação técnica contém 10 slides cobrindo:

1. **Introdução** - Visão geral do projeto
2. **Por Que React?** - Virtual DOM, componentes, abordagem declarativa
3. **Gerenciamento de Estado** - useState, useEffect, imutabilidade
4. **Estruturas JavaScript Avançadas** - Arrow functions, array methods, desestruturação, operador ternário
5. **Renderização Dinâmica** - Como a UI muda em tempo real
6. **Arquitetura de Componentes** - Hierarquia e responsabilidades
7. **Demonstração Visual** - Componentes visuais e design system
8. **Demonstração de Código** - Exemplos práticos com sintaxe
9. **Por Que React?** - Comparação com Vue e Angular
10. **Conclusão** - Próximos passos

**Arquivo:** `Apresentacao_Aula4_AltaPerformanceWeb.pptx`

## 🎓 Conceitos Aprendidos

- ✅ Componentes React reutilizáveis
- ✅ Hooks (useState, useEffect)
- ✅ Gerenciamento de estado
- ✅ Renderização condicional
- ✅ Listas e chaves
- ✅ Eventos e handlers
- ✅ Props e desestruturação
- ✅ TypeScript em React
- ✅ Tailwind CSS
- ✅ Estruturas JavaScript modernas

## 📝 Licença

MIT

## 👨‍💻 Autor

Desenvolvido para a Aula 4 de Alta Performance Web - UNAMA

---

**Versão:** 1.0.0  
**Data:** Março 2026
