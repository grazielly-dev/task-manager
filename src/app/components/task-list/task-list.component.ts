import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus, TaskPriority } from '../../models/task.model';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatMenuModule,
    MatSelectModule,
    MatFormFieldModule,
    MatInputModule,
    MatTooltipModule,
    MatBadgeModule,
    MatDividerModule
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent {
  private taskService = inject(TaskService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  searchTerm = signal('');
  filterStatus = signal<TaskStatus | 'all'>('all');
  filterPriority = signal<TaskPriority | 'all'>('all');

  pendingCount = this.taskService.pendingCount;
  inProgressCount = this.taskService.inProgressCount;
  completedCount = this.taskService.completedCount;

  filteredTasks = computed(() => {
    let tasks = this.taskService.allTasks();
    const search = this.searchTerm().toLowerCase();
    if (search) {
      tasks = tasks.filter(t =>
        t.title.toLowerCase().includes(search) ||
        t.description.toLowerCase().includes(search)
      );
    }
    if (this.filterStatus() !== 'all') {
      tasks = tasks.filter(t => t.status === this.filterStatus());
    }
    if (this.filterPriority() !== 'all') {
      tasks = tasks.filter(t => t.priority === this.filterPriority());
    }
    return tasks.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  });

  onSearchChange(value: string) {
    this.searchTerm.set(value);
  }

  onStatusFilter(value: TaskStatus | 'all') {
    this.filterStatus.set(value);
  }

  onPriorityFilter(value: TaskPriority | 'all') {
    this.filterPriority.set(value);
  }

  viewTask(task: Task) {
    this.router.navigate(['/tasks', task.id]);
  }

  editTask(task: Task, event: Event) {
    event.stopPropagation();
    this.router.navigate(['/tasks', task.id, 'edit']);
  }

  changeStatus(task: Task, status: TaskStatus, event: Event) {
    event.stopPropagation();
    this.taskService.update(task.id, { status });
    this.snackBar.open('Status atualizado!', 'OK', { duration: 2000 });
  }

  deleteTask(task: Task, event: Event) {
    event.stopPropagation();
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: { title: task.title }
    });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.taskService.delete(task.id);
        this.snackBar.open('Tarefa excluída!', 'OK', { duration: 2000 });
      }
    });
  }

  getStatusLabel(status: TaskStatus): string {
    const labels = { pending: 'Pendente', 'in-progress': 'Em Andamento', completed: 'Concluída' };
    return labels[status];
  }

  getPriorityLabel(priority: TaskPriority): string {
    const labels = { low: 'Baixa', medium: 'Média', high: 'Alta' };
    return labels[priority];
  }

  getStatusClass(status: TaskStatus): string {
    return `status-${status}`;
  }

  getPriorityClass(priority: TaskPriority): string {
    return `priority-${priority}`;
  }

  isOverdue(task: Task): boolean {
    return !!task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';
  }

  clearFilters() {
    this.searchTerm.set('');
    this.filterStatus.set('all');
    this.filterPriority.set('all');
  }
}
