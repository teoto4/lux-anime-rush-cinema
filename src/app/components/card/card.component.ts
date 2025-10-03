import { Component } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  poster:string = 'https://static.hdrezka.ac/i/2023/5/1/x39f9c13d537bme91u78m.jpeg';
  title:string = 'Lord Of The Ring';
}
