import { Component } from '@angular/core';
import { inventoryData } from '../data/inventory.data';

@Component({
  selector: 'app-company-info',
  standalone: true,
  imports: [],
  templateUrl: './company-info.html',
})
export class CompanyInfo {
  company = inventoryData.company; 
}
