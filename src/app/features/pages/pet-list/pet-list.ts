import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PetService } from '../../../core/services/pet.service';
import { Pet } from '../../../core/models/pet.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-pet-list',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],

  templateUrl: './pet-list.html',

  styleUrls: ['./pet-list.scss'],
})
export class PetList implements OnInit {
  pets: Pet[] = [];
  filteredPets: Pet[] = [];
  loading = true;
  search = '';

  constructor(
    private petService: PetService,
    private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    this.loadPets();
  }

  loadPets(): void {
    this.loading = true;
    this.pets = this.petService.getPets();
    this.applyFilter();
    this.loading = false;
  }

  applyFilter(): void {
    const query = this.search.trim().toLowerCase();
    this.filteredPets = this.pets.filter((pet) => {
      if (!query) return true;
      return (
        pet.species.toLowerCase().includes(query) ||
        pet.gender.toLowerCase().includes(query) ||
        pet.color.toLowerCase().includes(query) ||
        pet.ownerName.toLowerCase().includes(query)
      );
    });
  }

  deletePet(id: number): void {
    const confirmed = confirm('Do you really want to delete this pet?');

    if (!confirmed) return;

    this.petService.deletePet(id);
    this.toastService.show('Pet deleted.', 'success');
    this.loadPets();
  }
}