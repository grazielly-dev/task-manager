Task Manager — Angular 19

Sistema de gerenciamento de tarefas construído com Angular 19, Angular Material e TypeScript.

Funcionalidades

- Listar tarefas** com filtros por status, prioridade e busca por texto
- Criar tarefa** com formulário reativo validado
- Editar tarefa** com preenchimento automático dos dados existentes
- Excluir tarefa** com diálogo de confirmação
- Visualizar detalhes** e alterar status diretamente
- Cards com estatísticas** (Pendentes, Em Andamento, Concluídas)

Tecnologias Utilizadas

| Tecnologia / Versão |

 Angular | 19.x 
 Angular Material | 19.x 
 TypeScript | 5.x 
 Angular Signals  
 Reactive Forms 
 Lazy Loading Routes 
 

Estrutura do projeto

src/app/
├── components/
│   ├── task-list/           Lista de tarefas com filtros
│   ├── task-form/           Formulário de criação/edição
│   ├── task-detail/         Detalhes e troca de status
│   └── confirm-dialog/      Modal de confirmação de exclusão
├── models/
│   └── task.model.ts        Interface Task e tipos
├── services/
│   └── task.service.ts      CRUD com Signals + localStorage
├── app.routes.ts            Rotas com lazy loading
└── app.config.ts            Configuração da aplicação



