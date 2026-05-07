import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgxMaskDirective } from 'ngx-mask';
import {
  PET_GENDER_OPTIONS,
  PET_SPECIES_OPTIONS,
  PetFormValue,
  PetGender,
  PetSpecies,
} from '../../../core/models/pet.model';

@Component({
  selector: 'app-pet-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgxMaskDirective],
  templateUrl: './pet-form.html',
  styleUrl: './pet-form.scss',
})
export class PetFormComponent {
  private readonly fb = inject(FormBuilder);

  @Input({ required: true }) submitLabel = 'Save';
  @Input() loading = false;

  @Input() set initialValue(value: Partial<PetFormValue> | null) {
    if (!value) return;
    this.form.patchValue({
      species: value.species ?? null,
      gender: value.gender ?? null,
      weight: value.weight ?? null,
      color: value.color ?? '',
      birthDate: value.birthDate ?? '',
      vaccinated: value.vaccinated ?? false,
      ownerName: value.ownerName ?? '',
      ownerPhone: value.ownerPhone ?? '',
    });
  }

  @Output() save = new EventEmitter<PetFormValue>();
  @Output() cancel = new EventEmitter<void>();

  readonly speciesOptions = PET_SPECIES_OPTIONS;
  readonly genderOptions = PET_GENDER_OPTIONS;

  readonly form = this.fb.group({
    species: this.fb.control<PetSpecies | null>(null, [Validators.required]),
    gender: this.fb.control<PetGender | null>(null, [Validators.required]),
    weight: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0.1),
      Validators.max(200),
    ]),
    color: this.fb.control('', [Validators.required, Validators.maxLength(50)]),
    birthDate: this.fb.control('', [Validators.required]),
    vaccinated: this.fb.control(false, [Validators.required]),
    ownerName: this.fb.control('', [Validators.required, Validators.maxLength(80)]),
    ownerPhone: this.fb.control('', [Validators.required, Validators.minLength(11)]),
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.save.emit({
      species: value.species!,
      gender: value.gender!,
      weight: Number(value.weight),
      color: value.color!.trim(),
      birthDate: value.birthDate!,
      vaccinated: value.vaccinated ?? false,
      ownerName: value.ownerName!.trim(),
      ownerPhone: value.ownerPhone!,
    });
  }
}
