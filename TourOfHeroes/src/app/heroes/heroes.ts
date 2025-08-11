import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HeroService } from '../hero-service';
import { AsyncPipe } from '@angular/common';
import { MessagesService } from '../messages-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-heroes',
  imports: [FormsModule, AsyncPipe, RouterModule],
  templateUrl: './heroes.html',
  styleUrl: './heroes.css'
})
export class Heroes {
  heroService = inject(HeroService);
  messageService = inject(MessagesService);

  //$ = is an observable, use asyncpipe to convert it
  heroes$ = this.heroService.getHeroes();

  //? indicates that selectedHero can be undefined
  //selectedHero?: Hero;

  // onSelect(hero: Hero): void {
  // this.selectedHero = hero;
  // this.messageService.add(`HeroesComponent: Selected hero id=${hero.id}`);}
}
