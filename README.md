# ✅ Task Manager — Angular 19

Sistema de gerenciamento de tarefas construído com **Angular 19**, **Angular Material** e **TypeScript**.

## 🚀 Funcionalidades

- **Listar tarefas** com filtros por status, prioridade e busca por texto
- **Criar tarefa** com formulário reativo validado
- **Editar tarefa** com preenchimento automático dos dados existentes
- **Excluir tarefa** com diálogo de confirmação
- **Visualizar detalhes** e alterar status diretamente
- **Cards com estatísticas** (Pendentes, Em Andamento, Concluídas)
- **Persistência** via `localStorage`

## 🛠️ Tecnologias

| Tecnologia | Versão |
|-----------|--------|
| Angular | 19.x |
| Angular Material | 19.x |
| TypeScript | 5.x |
| Angular Signals | ✅ |
| Reactive Forms | ✅ |
| Lazy Loading Routes | ✅ |

## 📦 Como rodar localmente

```bash
# Clonar o repositório
git clone https://github.com/SEU_USUARIO/task-manager.git
cd task-manager

# Instalar dependências
npm install

# Rodar em desenvolvimento
ng serve

# Acessar em
http://localhost:4200
```

## 📂 Estrutura do projeto

```
src/app/
├── components/
│   ├── task-list/          # Lista de tarefas com filtros
│   ├── task-form/          # Formulário de criação/edição
│   ├── task-detail/        # Detalhes e troca de status
│   └── confirm-dialog/     # Modal de confirmação de exclusão
├── models/
│   └── task.model.ts       # Interface Task e tipos
├── services/
│   └── task.service.ts     # CRUD com Signals + localStorage
├── app.routes.ts           # Rotas com lazy loading
└── app.config.ts           # Configuração da aplicação
```

## 🎨 Arquitetura

- **Standalone Components** — sem NgModules
- **Angular Signals** — estado reativo sem RxJS
- **Lazy Loading** — cada rota carrega o componente sob demanda
- **Reactive Forms** — validação completa no formulário
- **Angular Material** — UI consistente e acessível
