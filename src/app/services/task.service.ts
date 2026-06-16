import { Injectable, signal, computed } from '@angular/core';
import { Task, TaskStatus, TaskPriority } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks = signal<Task[]>(this.loadFromStorage());

  readonly allTasks = computed(() => this.tasks());
  readonly pendingCount = computed(() => this.tasks().filter(t => t.status === 'pending').length);
  readonly inProgressCount = computed(() => this.tasks().filter(t => t.status === 'in-progress').length);
  readonly completedCount = computed(() => this.tasks().filter(t => t.status === 'completed').length);

  private loadFromStorage(): Task[] {
    try {
      const data = localStorage.getItem('tasks');
      if (!data) return this.getSampleTasks();
      return JSON.parse(data).map((t: any) => ({
        ...t,
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
        dueDate: t.dueDate ? new Date(t.dueDate) : undefined
      }));
    } catch {
      return this.getSampleTasks();
    }
  }

  private saveToStorage(tasks: Task[]): void {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  private getSampleTasks(): Task[] {
    return [
      {
        id: '1',
        title: 'Configurar ambiente de desenvolvimento',
        description: 'Instalar Node.js, Angular CLI e dependências do projeto.',
        status: 'completed',
        priority: 'high',
        createdAt: new Date(),
        updatedAt: new Date(),
        dueDate: new Date(Date.now() - 86400000)
      },
      {
        id: '2',
        title: 'Criar layout principal',
        description: 'Desenvolver o layout com Angular Material e navegação entre rotas.',
        status: 'in-progress',
        priority: 'high',
        createdAt: new Date(),
        updatedAt: new Date(),
        dueDate: new Date(Date.now() + 86400000)
      },
      {
        id: '3',
        title: 'Implementar testes unitários',
        description: 'Escrever testes para os serviços e componentes principais.',
        status: 'pending',
        priority: 'medium',
        createdAt: new Date(),
        updatedAt: new Date(),
        dueDate: new Date(Date.now() + 604800000)
      }
    ];
  }

  getAll(): Task[] {
    return this.tasks();
  }

  getById(id: string): Task | undefined {
    return this.tasks().find(t => t.id === id);
  }

  create(data: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const newTask: Task = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const updated = [...this.tasks(), newTask];
    this.tasks.set(updated);
    this.saveToStorage(updated);
    return newTask;
  }

  update(id: string, data: Partial<Omit<Task, 'id' | 'createdAt'>>): Task | null {
    const idx = this.tasks().findIndex(t => t.id === id);
    if (idx === -1) return null;
    const updated = [...this.tasks()];
    updated[idx] = { ...updated[idx], ...data, updatedAt: new Date() };
    this.tasks.set(updated);
    this.saveToStorage(updated);
    return updated[idx];
  }

  delete(id: string): boolean {
    const updated = this.tasks().filter(t => t.id !== id);
    if (updated.length === this.tasks().length) return false;
    this.tasks.set(updated);
    this.saveToStorage(updated);
    return true;
  }
}
