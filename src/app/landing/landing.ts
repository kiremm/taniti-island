import { Component } from '@angular/core';
import { IslandMap } from '../island-map/island-map';
@Component({
  imports: [IslandMap],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {
}
