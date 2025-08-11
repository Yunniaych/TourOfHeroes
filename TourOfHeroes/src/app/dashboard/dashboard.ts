import { Component, inject } from '@angular/core';
import { HeroService } from '../hero-service';
import { AsyncPipe } from '@angular/common';
import { map } from 'rxjs';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [AsyncPipe, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  heroService = inject(HeroService);
  heroes$ = this.heroService.getHeroes().pipe(map(heroes => heroes.slice(1, 5)));
}
