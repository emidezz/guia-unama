# Guia do Estudante UNAMA - Aula 4: Alta Performance Web
## Apresentação Técnica em React

---

## Slide 1: Introdução - Guia do Estudante UNAMA

**Objetivo da Aplicação**

O Guia do Estudante UNAMA é uma plataforma web desenvolvida em React que demonstra os princípios fundamentais de desenvolvimento front-end de alta performance. A aplicação gerencia disciplinas, monitora progresso acadêmico e oferece uma experiência intuitiva para estudantes navegarem seu currículo. O projeto implementa dois componentes principais reutilizáveis, gerenciamento de estado robusto com React Hooks, renderização dinâmica baseada em filtros e interações fluidas com o usuário.

**Tecnologias Utilizadas**

- React 19.2.1 com TypeScript para tipagem estática
- Vite 7.1.7 como bundler de alta performance
- TailwindCSS 4.1.14 para estilização utilitária
- shadcn/ui para componentes acessíveis
- Lucide React para ícones otimizados

---

## Slide 2: Por Que React? Entendimento Técnico

**O que é React?**

React é uma biblioteca JavaScript declarativa que permite construir interfaces de usuário através de componentes reutilizáveis. Ao invés de manipular o DOM diretamente (abordagem imperativa), React descreve o que a UI deve parecer em um determinado estado. Quando o estado muda, React calcula automaticamente as mudanças necessárias e atualiza apenas as partes que realmente mudaram.

**Como Funcionam os Componentes?**

Componentes React são funções JavaScript que retornam JSX (sintaxe que mistura JavaScript com XML). Cada componente é isolado, reutilizável e pode receber props (propriedades) como entrada. Por exemplo, o componente `CourseCard` recebe dados sobre uma disciplina e renderiza um card visual. Componentes podem ser compostos para criar interfaces complexas: a página `Home` compõe `CourseCard` e `CourseFilter` para criar a aplicação completa.

**Vantagens para Alta Performance**

React utiliza o Virtual DOM, uma representação em memória do DOM real. Quando o estado muda, React compara o novo Virtual DOM com o anterior (processo chamado "reconciliação") e aplica apenas as mudanças necessárias ao DOM real. Isso reduz drasticamente as operações DOM, que são operações custosas. Resultado: aplicações React são significativamente mais rápidas que manipulação direta do DOM.

---

## Slide 3: Gerenciamento de Estado com React Hooks

**O Hook useState**

O `useState` é o hook fundamental para gerenciar estado em componentes funcionais. Ele retorna um array com dois elementos: o valor do estado atual e uma função para atualizar esse estado. Na página `Home`, usamos `useState` para gerenciar:

```javascript
const [courses, setCourses] = useState<Course[]>([...])
const [filters, setFilters] = useState<FilterState>({...})
const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
```

Cada mudança de estado dispara uma re-renderização do componente, garantindo que a UI sempre reflete o estado atual.

**O Hook useEffect**

O `useEffect` permite executar efeitos colaterais em componentes funcionais. Usamos para sincronizar com o estado de filtros:

```javascript
useEffect(() => {
  console.log("Filtros atualizados:", filters)
}, [filters])
```

O array de dependências `[filters]` garante que o efeito só execute quando `filters` mudar. Isso é essencial para evitar loops infinitos e otimizar performance.

**Imutabilidade e Performance**

React depende da imutabilidade para detectar mudanças. Ao invés de modificar um objeto diretamente, criamos um novo objeto com o spread operator:

```javascript
const updatedFilters = { ...filters, status: newStatus }
setFilters(updatedFilters)
```

Isso permite que React compare referências e detecte mudanças eficientemente.

---

## Slide 4: Estruturas JavaScript Avançadas Utilizadas

**Arrow Functions com Lógica Complexa**

Arrow functions são funções anônimas que oferecem sintaxe concisa. No componente `CourseFilter`, usamos arrow functions para handlers de eventos:

```javascript
const handleStatusChange = (newStatus: FilterState["status"]) => {
  const updatedFilters = { ...filters, status: newStatus }
  setFilters(updatedFilters)
  onFilterChange?.(updatedFilters)
}
```

A sintaxe `?.` (optional chaining) garante que `onFilterChange` só seja chamada se existir, evitando erros.

**Array Methods: map, filter, sort**

Na página `Home`, usamos array methods para processar dados:

```javascript
// Filter: aplicar filtro de status
let filtered = courses.filter((course) =>
  status === "all" ? true : course.status === status
)

// Sort: ordenar disciplinas
filtered = filtered.sort((a, b) => {
  switch (sortBy) {
    case "name": return a.title.localeCompare(b.title)
    case "professor": return a.professor.localeCompare(b.professor)
    case "students": return b.students - a.students
  }
})

// Map: renderizar lista de componentes
{filteredCourses.map((course) => (
  <CourseCard key={course.id} {...course} />
))}
```

**Desestruturação de Props e Estado**

Desestruturação extrai valores de objetos de forma concisa:

```javascript
// Desestruturação de props
export default function CourseCard({
  title,
  professor,
  students,
  status,
  credits,
  onSelect,
}: CourseCardProps) { ... }

// Desestruturação de estado
const { status, sortBy } = filters
const { label, className } = statusConfig[status]
```

**Operador Ternário para Renderização Condicional**

O operador ternário permite renderização condicional de forma compacta:

```javascript
// Determinar cor do badge baseado no status
const { label, className } = statusConfig[status]

// Renderizar progresso baseado no status
{status === "completed"
  ? "100%"
  : status === "active"
    ? "65%"
    : "0%"}

// Renderizar classe condicional
className={
  filters.status === option.value ? "bg-primary" : "bg-secondary"
}
```

---

## Slide 5: Renderização Dinâmica e Interatividade

**Renderização Dinâmica Baseada em Estado**

A renderização dinâmica significa que a UI muda em tempo real quando o estado muda. No componente `CourseFilter`, quando o usuário clica em um botão de filtro:

1. O estado `filters` é atualizado via `setFilters`
2. React detecta a mudança e re-renderiza o componente
3. O callback `onFilterChange` notifica o componente pai
4. A página `Home` recebe os novos filtros e re-renderiza a lista

```javascript
// Usuário clica "Em Andamento"
handleStatusChange("active")
// Estado muda
setFilters({ ...filters, status: "active" })
// Componente re-renderiza com novo estado
// Lista de disciplinas é filtrada automaticamente
```

**Interações Fluidas com o Usuário**

A aplicação oferece múltiplas formas de interação:

1. **Filtros**: Usuário clica em botões para filtrar por status ou ordenar por nome/professor/estudantes
2. **Seleção de Disciplina**: Clique em um card abre um painel de detalhes
3. **Modo de Visualização**: Toggle entre grid (2 colunas) e lista (1 coluna)
4. **Feedback Visual**: Badges coloridas indicam status, barras de progresso mostram conclusão

**Exemplo de Fluxo Completo**

Quando usuário clica em "Em Andamento":
- `handleStatusChange("active")` é chamado
- `setFilters` atualiza o estado
- `getFilteredAndSortedCourses()` filtra a lista
- Componentes `CourseCard` são re-renderizados com nova lista
- Apenas 3 disciplinas aparecem (as ativas)

---

## Slide 6: Arquitetura de Componentes

**Estrutura de Componentes Hierárquica**

A aplicação segue uma arquitetura em árvore:

```
App (raiz)
└── Home (página)
    ├── Stats Cards (4 cards de estatísticas)
    ├── CourseFilter (painel de filtros)
    └── CourseCard (lista de disciplinas)
        └── (6 cards renderizados via map)
```

**Componente CourseCard**

Responsável por exibir uma disciplina individual. Recebe props:
- `title`: Nome da disciplina
- `professor`: Nome do professor
- `students`: Número de estudantes
- `status`: Estado (ativo/pendente/concluído)
- `credits`: Número de créditos
- `onSelect`: Callback quando card é clicado

Renderiza: título, professor, badge de status, ícones com informações, barra de progresso.

**Componente CourseFilter**

Gerencia filtros de status e ordenação. Mantém estado local dos filtros e notifica o pai via callback. Renderiza botões para cada opção de filtro, com estado visual indicando qual está selecionado.

**Componente Home**

Página principal que orquestra toda a aplicação. Gerencia estado global (disciplinas, filtros, seleção, modo de visualização). Compõe todos os componentes menores e implementa a lógica de filtragem e ordenação.

---

## Slide 7: Demonstração Visual - Interface Completa

**Visão Geral da Interface**

A interface segue o design minimalista corporativo com:
- Header azul UNAMA com título e badge de disciplinas ativas
- Grid de 4 cards de estatísticas (Total, Em Andamento, Concluídas, Créditos)
- Painel esquerdo com filtros (status e ordenação)
- Área principal com grid de disciplinas (2 colunas em desktop)
- Cada card mostra: título, professor, número de estudantes, créditos, dias da semana, barra de progresso

**Componentes Visuais Principais**

1. **Cards de Estatísticas**: Branco com sombra suave, ícone colorido, número grande
2. **Cards de Disciplina**: Branco com borda cinza, badge colorido de status, informações estruturadas
3. **Botões de Filtro**: Azul quando ativo, cinza quando inativo, transição suave
4. **Badges**: Verde (sucesso), Âmbar (atenção), Azul (info), Vermelho (crítico)
5. **Barra de Progresso**: Azul para ativo, verde para completo, cinza para pendente

**Interatividade Demonstrada**

- Clique em "Em Andamento": Lista filtra para mostrar apenas 3 disciplinas
- Clique em card: Painel de detalhes abre na base da página
- Toggle Grade/Lista: Layout muda de 2 colunas para 1 coluna
- Ordenação: Clique em "Professor" reordena alfabeticamente

---

## Slide 8: Demonstração de Código - Estrutura JavaScript

**Exemplo 1: Arrow Function com Lógica de Filtragem**

```javascript
const getFilteredAndSortedCourses = (): Course[] => {
  const { status, sortBy } = filters // Desestruturação

  // Array method: filter
  let filtered = courses.filter((course) =>
    status === "all" ? true : course.status === status
  )

  // Array method: sort com switch
  filtered = filtered.sort((a, b) => {
    switch (sortBy) {
      case "name":
        return a.title.localeCompare(b.title)
      case "professor":
        return a.professor.localeCompare(b.professor)
      case "students":
        return b.students - a.students
    }
  })

  return filtered
}
```

Este código demonstra: arrow function, desestruturação, filter, sort, operador ternário.

**Exemplo 2: Renderização Condicional com Ternário**

```javascript
<div className={
  viewMode === "grid"
    ? "grid grid-cols-1 md:grid-cols-2 gap-4"
    : "space-y-4"
}>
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
```

Operador ternário determina classe CSS baseado em `viewMode`. Array method `map` renderiza lista de componentes.

**Exemplo 3: useState para Gerenciamento de Estado**

```javascript
const [filters, setFilters] = useState<FilterState>({
  status: "all",
  sortBy: "name",
})

const handleStatusChange = (newStatus: FilterState["status"]) => {
  const updatedFilters = { ...filters, status: newStatus }
  setFilters(updatedFilters)
  onFilterChange?.(updatedFilters)
}
```

useState retorna valor e setter. Spread operator `...` cria novo objeto para imutabilidade. Optional chaining `?.` evita erros.

---

## Slide 9: Por Que React Foi Escolhido?

**Comparação com Alternativas**

| Critério | React | Vue | Angular |
|----------|-------|-----|---------|
| Curva de Aprendizado | Média | Fácil | Difícil |
| Performance | Excelente | Excelente | Bom |
| Ecossistema | Enorme | Médio | Completo |
| Comunidade | Maior | Crescente | Estabelecida |
| Flexibilidade | Alta | Média | Baixa |
| Tamanho Bundle | 42KB | 33KB | 130KB |

**Razões da Escolha**

1. **Componentes Reutilizáveis**: React incentiva decomposição em componentes pequenos e reutilizáveis. `CourseCard` e `CourseFilter` podem ser usados em múltiplos contextos.

2. **Gerenciamento de Estado Simples**: Hooks como `useState` e `useEffect` oferecem uma forma intuitiva de gerenciar estado sem boilerplate. Comparado com Angular (injeção de dependência complexa) ou Vue (menos flexível).

3. **Performance Virtual DOM**: O Virtual DOM de React garante que apenas as partes que mudaram sejam atualizadas no DOM real. Crítico para aplicações com muitos componentes dinâmicos.

4. **Comunidade e Ecossistema**: React tem a maior comunidade JavaScript, significando mais bibliotecas, ferramentas, tutoriais e suporte.

5. **Demonstração Técnica**: React é ideal para demonstrar conceitos avançados de JavaScript (arrow functions, desestruturação, array methods) e padrões modernos de desenvolvimento.

---

## Slide 10: Conclusão e Próximos Passos

**O Que Foi Implementado**

✓ Dois componentes reutilizáveis (`CourseCard` e `CourseFilter`)
✓ Gerenciamento de estado com `useState` e `useEffect`
✓ Renderização dinâmica baseada em filtros
✓ Interação fluida com usuário (cliques, filtros, seleção)
✓ Estruturas JavaScript avançadas (arrow functions, array methods, desestruturação, ternário)
✓ Design minimalista corporativo com TailwindCSS

**Conceitos Técnicos Demonstrados**

- Virtual DOM e reconciliação
- Componentes funcionais com Hooks
- Imutabilidade e spread operator
- Array methods (map, filter, sort)
- Renderização condicional
- Gerenciamento de estado local

**Possíveis Extensões**

1. Adicionar backend com API para persistência de dados
2. Implementar autenticação de usuários
3. Adicionar notificações em tempo real
4. Integrar com calendário para agendamento de aulas
5. Adicionar sistema de avaliações e notas
6. Implementar modo escuro com tema customizável
