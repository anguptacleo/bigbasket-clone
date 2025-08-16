import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {
  // Fake categories
  categories = [
    { name: 'Fruits & Veg', img: 'https://picsum.photos/seed/fruit/300/200' },
    { name: 'Foodgrains', img: 'https://picsum.photos/seed/grains/300/200' },
    { name: 'Dairy & Bakery', img: 'https://picsum.photos/seed/bakery/300/200' },
    { name: 'Beverages', img: 'https://picsum.photos/seed/bev/300/200' },
    { name: 'Snacks', img: 'https://picsum.photos/seed/snacks/300/200' },
    { name: 'Household', img: 'https://picsum.photos/seed/house/300/200' },
  ];

  // Fake popular products
  products = [
    { name: 'Fresh Apples (1kg)', price: 120, img: 'https://picsum.photos/seed/apple/400/260' },
    { name: 'Organic Bananas (1doz)', price: 60, img: 'https://picsum.photos/seed/banana/400/260' },
    { name: 'Whole Wheat Atta (5kg)', price: 299, img: 'https://picsum.photos/seed/atta/400/260' },
    { name: 'Cold Pressed Oil (1L)', price: 399, img: 'https://picsum.photos/seed/oil/400/260' },
    { name: 'Multigrain Bread', price: 55, img: 'https://picsum.photos/seed/bread/400/260' },
    { name: 'Green Tea (100 bags)', price: 249, img: 'https://picsum.photos/seed/tea/400/260' },
  ];

  searchText = '';
  onSearch() {
    // for now just log; wire to your products page later
    console.log('Searching for:', this.searchText);
  }
  onImgError(event: Event) {
  (event.target as HTMLImageElement).src = 'assets/images/default-product.png';
}
currentYear: number = new Date().getFullYear();


}
