import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PetService } from '../../../core/services/pet.service';
import { Pet, PetFormValue } from '../../../core/models/pet.model';
import { PetFormComponent } from '../../components/pet-form/pet-form';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-pet-edit',
  standalone: true,
  imports: [CommonModule, RouterLink, PetFormComponent],
  templateUrl: './pet-edit.html',
  styleUrl: './pet-edit.scss',
})
export class PetEdit {
  pet: Pet | null = null;
  isSaving = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private petService: PetService,
    private toastService: ToastService,
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.pet = Number.isFinite(id) ? this.petService.getPetById(id) : null;
  }

  onSave(value: PetFormValue): void {
    if (!this.pet) return;
    this.isSaving = true;
    this.petService.updatePet({ ...this.pet, ...value });
    this.toastService.show('Pet information updated.', 'success');
    this.router.navigate(['/pets', this.pet.id]);
  }

  onCancel(): void {
    this.router.navigate(['/pets']);
  }
}
