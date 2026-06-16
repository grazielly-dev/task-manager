import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss'
})
export class TaskFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);
  private snackBar = inject(MatSnackBar);

  form!: FormGroup;
  isEditMode = false;
  taskId: string | null = null;
  existingTask?: Task;

  ngOnInit() {
    this.taskId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.taskId;

    if (this.isEditMode && this.taskId) {
      this.existingTask = this.taskService.getById(this.taskId);
      if (!this.existingTask) {
        this.router.navigate(['/tasks']);
        return;
      }
    }

    this.form = this.fb.group({
      title: [this.existingTask?.title ?? '', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      description: [this.existingTask?.description ?? '', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      status: [this.existingTask?.status ?? 'pending', Validators.required],
      priority: [this.existingTask?.priority ?? 'medium', Validators.required],
      dueDate: [this.existingTask?.dueDate ?? null]
    });
  }

  getErrorMessage(field: string): string {
    const control = this.form.get(field);
    if (!control?.errors) return '';
    if (control.errors['required']) return 'Campo obrigatório';
    if (control.errors['minlength']) return `Mínimo ${control.errors['minlength'].requiredLength} caracteres`;
    if (control.errors['maxlength']) return `Máximo ${control.errors['maxlength'].requiredLength} caracteres`;
    return 'Campo inválido';
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;

    if (this.isEditMode && this.taskId) {
      this.taskService.update(this.taskId, formValue);
      this.snackBar.open('Tarefa atualizada com sucesso!', 'OK', { duration: 3000 });
    } else {
      this.taskService.create(formValue);
      this.snackBar.open('Tarefa criada com sucesso!', 'OK', { duration: 3000 });
    }

    this.router.navigate(['/tasks']);
  }

  onCancel() {
    this.router.navigate(['/tasks']);
  }
}
