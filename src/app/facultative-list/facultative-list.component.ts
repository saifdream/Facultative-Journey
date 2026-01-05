import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { Router, RouterModule } from '@angular/router';

export interface FacultativeItem {
  cessionNo: string;
  insured: string;
  documentNo: string;
  facAmount: number;
  arrangementDate: string;
  isDirectFac: boolean;
  classCode: string;
}

@Component({
  selector: 'app-facultative-list',
  standalone: true,
  imports: [CommonModule, NgbDropdownModule, FormsModule, NgSelectModule, RouterModule],
  templateUrl: './facultative-list.component.html',
  styles: [
    `
    :host {
      display: block;
      padding: 0;
    }
    `
  ]
})
export class FacultativeListComponent {
  constructor(private router: Router) {}

  items: FacultativeItem[] = [
    {
      cessionNo: '0035/2025',
      insured: 'Global Industries Ltd',
      documentNo: 'GDI/AHO/12/2024/BGI/P/910006',
      facAmount: 1250000,
      arrangementDate: '2024-03-15',
      isDirectFac: true,
      classCode: 'BGI'
    },
    {
      cessionNo: '0036/2025',
      insured: 'Skyline Properties',
      documentNo: 'GDI/AHO/12/2024/BGI/P/910007',
      facAmount: 450000,
      arrangementDate: '2024-03-20',
      isDirectFac: false,
      classCode: 'CIT'
    },
    {
      cessionNo: '0037/2025',
      insured: 'Oceanic Shipping Co',
      documentNo: 'GDI/AHO/12/2024/BGI/P/910008',
      facAmount: 3200000,
      arrangementDate: '2024-03-22',
      isDirectFac: true,
      classCode: 'CIS'
    },
    {
      cessionNo: '0038/2025',
      insured: 'TechNova Solutions',
      documentNo: 'GDI/AHO/12/2024/BGI/P/910009',
      facAmount: 75000,
      arrangementDate: '2024-03-25',
      isDirectFac: false,
      classCode: 'PAC'
    },
    {
      cessionNo: '0039/2025',
      insured: 'Summit Logistics',
      documentNo: 'GDI/AHO/12/2024/BGI/P/910010',
      facAmount: 890000,
      arrangementDate: '2024-03-28',
      isDirectFac: true,
      classCode: 'COC'
    }
  ];

  // Filter state
  searchCession: string = '';
  selectedClassCodes: string[] = [];
  selectedFacType: string = 'ALL';

  classCodeOptions = ['BGI', 'CIT', 'CIS', 'PAC', 'COC', 'BLP', 'WCA', 'BII', 'BLI', 'MIP', 'PRL'];
  facTypeOptions = [
    { label: 'All Types', value: 'ALL' },
    { label: 'Direct', value: 'DIRECT' },
    { label: 'General', value: 'GENERAL' }
  ];

  get filteredItems(): FacultativeItem[] {
    return this.items.filter(item => {
      const matchCession = item.cessionNo.toLowerCase().includes(this.searchCession.toLowerCase());
      
      const matchClass = this.selectedClassCodes.length === 0 || 
                         this.selectedClassCodes.includes(item.classCode);
      
      const matchType = this.selectedFacType === 'ALL' || 
                        (this.selectedFacType === 'DIRECT' && item.isDirectFac) ||
                        (this.selectedFacType === 'GENERAL' && !item.isDirectFac);

      return matchCession && matchClass && matchType;
    });
  }

  viewItem(item: FacultativeItem) {
    this.router.navigate(['/fac-premium-info'], { queryParams: { cessionNo: item.cessionNo } });
  }

  editItem(item: FacultativeItem) {
    this.router.navigate(['/fac-arrangement'], { queryParams: { cessionNo: item.cessionNo } });
  }

  navigateToDnCn(item: FacultativeItem) {
    this.router.navigate(['/fac-dn-cn-entry'], { queryParams: { documentNo: item.documentNo } });
  }


  resetFilters() {
    this.searchCession = '';
    this.selectedClassCodes = [];
    this.selectedFacType = 'ALL';
  }

  viewPlacementStatus(item: FacultativeItem) {
    this.router.navigate(['/fac-placement-status'], { queryParams: { cessionNo: item.cessionNo } });
  }

  newCession() {
      // Logic for new cession or simply opening the dropdown via UI
  }
}
