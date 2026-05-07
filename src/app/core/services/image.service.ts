import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of } from 'rxjs';
import { PetSpecies } from '../models/pet.model';

interface DogApiResponse {
  message: string;
}

interface FoxApiResponse {
  image: string;
}

interface DuckApiResponse {
  url: string;
}

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  constructor(private http: HttpClient) {}

  getRandomImage(species: PetSpecies): Observable<string | null> {
    switch (species) {
      case 'Dog':
        return this.http
          .get<DogApiResponse>('https://dog.ceo/api/breeds/image/random')
          .pipe(
            map((response) => response.message),
            catchError(() => of(null)),
          );
      case 'Fox':
        return this.http.get<FoxApiResponse>('https://randomfox.ca/floof/').pipe(
          map((response) => response.image),
          catchError(() => of(null)),
        );
      case 'Duck':
        return this.http.get<DuckApiResponse>('https://random-d.uk/api/v2/random').pipe(
          map((response) => response.url),
          catchError(() => of(null)),
        );
      default:
        return of(null);
    }
  }
}
