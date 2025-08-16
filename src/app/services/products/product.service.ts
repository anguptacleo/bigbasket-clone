import { Injectable } from '@angular/core';
import { Constant } from './constant/constant';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  getProducts() {
    throw new Error('Method not implemented.');
  }
 
  private categoryList = [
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

  

  constructor() { }

 getCategory(){
  return this.categoryList;
 }
  }

