import { Injectable } from '@angular/core';
import { Pet, PetFormValue } from '../models/pet.model';

@Injectable({
  providedIn: 'root',
})

export class PetService {
  private readonly STORAGE_KEY = 'pet-management:pets';

  getPets(): Pet[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const parsed = data ? (JSON.parse(data) as unknown) : [];
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed as Pet[];
    } catch (error) {
      console.error('Error parsing pets from localStorage:', error);
      return [];
    }
  }

  private savePets(pets: Pet[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(pets));
  }

  createPet(pet: PetFormValue): Pet {
    const existingPets = this.getPets();
    const newPet: Pet = {
      ...pet,
      id: Date.now(),
    };

    this.savePets([...existingPets, newPet]);
    return newPet;
  }

  deletePet(id: number): boolean {
    const existingPets = this.getPets();
    const petExists = existingPets.some((pet) => pet.id === id);

    if (!petExists) {
      console.warn(`Pet with id ${id} not found.`);
      return false;
    }

    const updatedPets = existingPets.filter((pet) => pet.id !== id);
    this.savePets(updatedPets);
    return true;
  }

  getPetById(id: number): Pet | null {
    const existingPets = this.getPets();
    return existingPets.find((pet) => pet.id === id) ?? null;
  }

  updatePet(updatedPet: Pet): boolean {
    const existingPets = this.getPets();
    const petExists = existingPets.some((pet) => pet.id === updatedPet.id);

    if (!petExists) {
      console.warn(`Pet with id ${updatedPet.id} not found.`);
      return false;
    }

    const updatedPets = existingPets.map((pet) => (pet.id === updatedPet.id ? updatedPet : pet));
    this.savePets(updatedPets);
    return true;
  }
}