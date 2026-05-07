import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PetService } from '../../../core/services/pet.service';
import { PetFormComponent } from '../../components/pet-form/pet-form';
import { PetFormValue } from '../../../core/models/pet.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-pet-create',
  standalone: true,
  imports: [CommonModule, PetFormComponent],
  templateUrl: './pet-create.html',
  styleUrl: './pet-create.scss',
})
export class PetCreate {
  isSaving = false;

  constructor(
    private petService: PetService,
    private router: Router,
    private toastService: ToastService,
  ) {}

  onSave(value: PetFormValue): void {
    this.isSaving = true;
    this.petService.createPet(value);
    this.toastService.show('Pet created successfully.', 'success');
    this.router.navigate(['/pets']);
  }

  onCancel(): void {
    this.router.navigate(['/pets']);
  }
}