import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { places } from '../places';

@Component({
  selector: 'app-welcome',
  imports: [RouterLink],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css'
})
export class Welcome {
  places = places;
  current = signal(0);

  next() {
    this.current.update(index => (index + 1) % this.places.length);
  }
}
