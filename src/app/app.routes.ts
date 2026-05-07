import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'pets',
    pathMatch: 'full',
  },

  {
    path: 'pets',
    loadComponent: () =>
      import(
        './features/pages/pet-list/pet-list'
      ).then((m) => m.PetList),
  },

  {
    path: 'pets/new',
    loadComponent: () =>
      import(
        './features/pages/pet-create/pet-create'
      ).then((m) => m.PetCreate),
  },

  {
    path: 'pets/:id',
    loadComponent: () =>
      import(
        './features/pages/pet-detail/pet-detail'
      ).then((m) => m.PetDetail),
  },

  {
    path: 'pets/edit/:id',
    loadComponent: () =>
      import(
        './features/pages/pet-edit/pet-edit'
      ).then((m) => m.PetEdit),
  },
  {
    path: '**',
    redirectTo: 'pets',
  },
];