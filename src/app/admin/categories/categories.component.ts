import { Component } from '@angular/core';
import { ProductService } from '../../services/products/product.service';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']   // ✅ fixed
})
export class CategoriesComponent implements OnInit {
   categoryList: any[] = [];

  constructor(private productSrv: ProductService) {}

  ngOnInit(): void {
    // Manually assign the array returned by your service
    this.categoryList = this.productSrv.getCategory();
  }
}
