import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { places } from '../places';

@Component({
  selector: 'app-discover',
  imports: [RouterLink],
  templateUrl: './discover.html',
  styleUrl: './discover.css'
})
export class Discover {
  categories = ['All', ...new Set(places.map(place => place.category))];
  category = signal('All');
  query = signal('');
  selected = places[0];

  results = computed(() => {
    const search = this.query().trim().toLowerCase();
    return places.filter(place =>
      (this.category() === 'All' || place.category === this.category()) &&
      place.name.toLowerCase().includes(search)
    );
  });
}
