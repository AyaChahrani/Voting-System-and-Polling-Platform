import { Injectable } from '@angular/core';
import { BehaviorSubject, debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchServiceService {
  private searchQuery = new BehaviorSubject<string>('');
  currentSearchQuery = this.searchQuery.asObservable();

  private searchSubject = new Subject<string>();

  constructor() {
    // Appliquer un délai de 300 ms avant de mettre à jour la requête
    this.searchSubject
      .pipe(
        debounceTime(300), // Délai de 300 ms
        distinctUntilChanged() // Ignorer si la valeur n'a pas changé
      )
      .subscribe((query) => {
        this.searchQuery.next(query);
      });
  }

  // Méthode pour mettre à jour la requête de recherche
  updateSearchQuery(query: string) {
    this.searchSubject.next(query);
  }
}
