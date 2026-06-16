import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus } from '../../models/task.model';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatDividerModule],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss'
})
export class TaskDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  task?: Task;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.task = this.taskService.getById(id);
      if (!this.task) this.router.navigate(['/tasks']);
    }
  }

  edit() {
    this.router.navigate(['/tasks', this.task!.id, 'edit']);
  }

  changeStatus(status: TaskStatus) {
    if (this.task) {
      const updated = this.taskService.update(this.task.id, { status });
      if (updated) {
        this.task = updated;
        this.snackBar.open('Status atualizado!', 'OK', { duration: 2000 });
      }
    }
  }

  delete() {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, { data: { title: this.task?.title } });
    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.taskService.delete(this.task!.id);
        this.snackBar.open('Tarefa excluída!', 'OK', { duration: 2000 });
        this.router.navigate(['/tasks']);
      }
    });
  }

  back() {
    this.router.navigate(['/tasks']);
  }

  getStatusLabel(status: TaskStatus): string {
    const labels: Record<TaskStatus, string> = { pending: 'Pendente', 'in-progress': 'Em Andamento', completed: 'Concluída' };
    return labels[status];
  }

  getPriorityLabel(p: string): string {
    const labels: Record<string, string> = { low: 'Baixa', medium: 'Média', high: 'Alta' };
    return labels[p];
  }

  isOverdue(): boolean {
    return !!this.task?.dueDate && new Date(this.task.dueDate) < new Date() && this.task.status !== 'completed';
  }
}
