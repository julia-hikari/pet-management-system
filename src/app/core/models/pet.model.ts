
export type PetSpecies = 'Dog' | 'Fox' | 'Duck';
export type PetGender = 'Male' | 'Female';

export const PET_SPECIES_OPTIONS: ReadonlyArray<PetSpecies> = ['Dog', 'Fox', 'Duck'];
export const PET_GENDER_OPTIONS: ReadonlyArray<PetGender> = ['Male', 'Female'];

export interface Pet {
  id: number;
  species: PetSpecies;
  gender: PetGender;
  weight: number;
  color: string;
  birthDate: string;
  vaccinated: boolean;
  ownerName: string;
  ownerPhone: string;
}

export type PetFormValue = Omit<Pet, 'id'>;