import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="dialog-container">
      <div class="dialog-icon">
        <mat-icon>delete_forever</mat-icon>
      </div>
      <h2 mat-dialog-title>Excluir Tarefa</h2>
      <mat-dialog-content>
        <p>Tem certeza que deseja excluir a tarefa:</p>
        <strong>"{{ data.title }}"</strong>
        <p class="warning">Esta ação não pode ser desfeita.</p>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-stroked-button mat-dialog-close>
          <mat-icon>close</mat-icon> Cancelar
        </button>
        <button mat-raised-button color="warn" (click)="confirm()">
          <mat-icon>delete</mat-icon> Excluir
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-container { padding: 8px; text-align: center; }
    .dialog-icon {
      width: 64px; height: 64px; border-radius: 50%;
      background: #ffebee; display: flex; align-items: center;
      justify-content: center; margin: 0 auto 16px;
      mat-icon { font-size: 32px; width: 32px; height: 32px; color: #f44336; }
    }
    h2 { margin: 0 0 8px !important; font-size: 1.3rem !important; }
    mat-dialog-content { text-align: center; p { color: #666; margin: 4px 0; } strong { color: #333; } .warning { color: #f44336; font-size: 0.85rem; margin-top: 12px; } }
    mat-dialog-actions { padding: 16px 0 8px !important; gap: 8px; }
  `]
})
export class ConfirmDialogComponent {
  data = inject(MAT_DIALOG_DATA);
  private dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);
  confirm() { this.dialogRef.close(true); }
}
