import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  isSidePanelVisible = false;

  categoryList = [
    { categoryId: 55, categoryName: "Fruits & Vegetables", parentCategoryId: 0, userId: null },
    { categoryId: 56, categoryName: "Foodgrains", parentCategoryId: 0, userId: null },
    { categoryId: 57, categoryName: "Bakery", parentCategoryId: 0, userId: null },
    { categoryId: 58, categoryName: "Beverages", parentCategoryId: 0, userId: null },
    { categoryId: 59, categoryName: "Snacks", parentCategoryId: 0, userId: null },
    { categoryId: 61, categoryName: "Cuts & Sprouts", parentCategoryId: 55, userId: null },
    { categoryId: 63, categoryName: "Exotic Fruits", parentCategoryId: 55, userId: null },
    { categoryId: 65, categoryName: "Flours & Sooji", parentCategoryId: 56, userId: null },
    { categoryId: 66, categoryName: "Dry Fruits", parentCategoryId: 56, userId: null },
    { categoryId: 68, categoryName: "Bakery Snacks", parentCategoryId: 57, userId: null },
    { categoryId: 69, categoryName: "Cakes & Pastries", parentCategoryId: 57, userId: null }
  ];

  productList: any[] = [];

  productObj: any = {
    productId: 0,
    productSku: '',
    productName: '',
    productPrice: 0,
    productShortName: '',
    productDescription: '',
    createdDate: new Date(),
    deliveryTimeSpan: '',
    categoryId: 2147483647,
    productImageUrl: '',
    userId: 0
  };

  constructor() {}

  ngOnInit(): void {}

  openSidePanel() {
    this.isSidePanelVisible = true;
  }

  closeSidePanel() {
    this.isSidePanelVisible = false;
    this.resetForm(); // reset form when side panel closes
  }

  resetForm() {
    this.productObj = {
      productId: 0,
      productSku: '',
      productName: '',
      productPrice: 0,
      productShortName: '',
      productDescription: '',
      createdDate: new Date(),
      deliveryTimeSpan: '',
      categoryId: 2147483647,
      productImageUrl: '',
      userId: 0
    };
  }

  onSave() {
    const newProduct = { ...this.productObj };
    this.productList.push(newProduct);
    this.closeSidePanel();
  }
onEdit(item :any){
this.productObj =item;
this.openSidePanel();
}

deleteProduct(product: any) {
  const confirmed = window.confirm(`Are you sure you want to delete ${product.productName}?`);
  if (confirmed) {
    // Remove from local list
    this.productList = this.productList.filter(p => p !== product);

    // Optional: Call your delete API here if you have one
    // this.productService.deleteProduct(product.productId).subscribe(...);
  }
}
}
