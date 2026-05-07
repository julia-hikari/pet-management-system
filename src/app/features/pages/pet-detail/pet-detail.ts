import { Component } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Pet } from '../../../core/models/pet.model';
import { PetService } from '../../../core/services/pet.service';
import { ImageService } from '../../../core/services/image.service';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-pet-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  templateUrl: './pet-detail.html',
  styleUrl: './pet-detail.scss',
})
export class PetDetail {
  pet: Pet | null = null;
  imageUrl: string | null = null;
  imageLoading = false;
  imageError = false;

  constructor(
    private route: ActivatedRoute,
    private petService: PetService,
    private imageService: ImageService,
    private toastService: ToastService,
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.pet = Number.isFinite(id) ? this.petService.getPetById(id) : null;
    if (this.pet) {
      this.loadRandomImage();
    }
  }

  loadRandomImage(): void {
    if (!this.pet) return;
    this.imageLoading = true;
    this.imageError = false;
    this.imageService.getRandomImage(this.pet.species).subscribe((imageUrl) => {
      this.imageUrl = imageUrl;
      this.imageLoading = false;
      this.imageError = !imageUrl;
      if (!imageUrl) {
        this.toastService.show('Could not fetch a random image now.', 'error');
      }
    });
  }
}
