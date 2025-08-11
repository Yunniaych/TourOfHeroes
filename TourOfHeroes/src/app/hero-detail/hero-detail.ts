import { Component, inject, input } from '@angular/core';
import { UpperCasePipe, Location, AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HeroService } from '../hero-service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-hero-detail',
  imports: [UpperCasePipe, FormsModule, AsyncPipe],
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.css'
})
export class HeroDetail {
  //selectedHero = input.required<Hero>();

  route = inject(ActivatedRoute);
  heroId = this.route.snapshot.paramMap.get('id');

  heroService = inject(HeroService);
  hero = toSignal(this.heroService.getHero(Number(this.heroId)), {initialValue: { id: 0, name: '' }});

  location = inject(Location);
  goBack(): void {
    this.location.back();
  }


  // get name(): string {
  //   return this.hero() ? this.hero().name : '';
  // }

  // set name(value: string) {
  //   if (this.hero()) {
  //     this.hero().name = value;
  //   }
  // }
}
