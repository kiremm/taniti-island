import { Landing } from './landing/landing';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Landing],
  templateUrl: './app.html'
})
export class App {}
