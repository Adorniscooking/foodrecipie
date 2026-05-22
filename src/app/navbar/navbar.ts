import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FavouritesService } from '../favourites.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  getCount;
  searchQuery = '';
  menuOpen = false;

  constructor(private favService: FavouritesService, private router: Router) {
    this.getCount = this.favService.getCount;
  }

  onSearch() {
    const q = this.searchQuery.trim();
    if (q) {
      this.router.navigate(['/meals'], { queryParams: { q } });
      this.searchQuery = '';
      this.menuOpen = false;
    }
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }
}
