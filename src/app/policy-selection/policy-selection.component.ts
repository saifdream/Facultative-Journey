import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface PolicyItem {
  documentNo: string;
  insuredName: string;
  gdicShare: number;
  sumInsured: number;
  treatySumInsured: number;
}

@Component({
  selector: 'app-policy-selection',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './policy-selection.component.html',
  styles: [
    `
    :host {
      display: block;
    }
    `
  ]
})
export class PolicySelectionComponent implements OnInit {
  searchPolicy: string = '';
  selectionType: string = 'GENERAL';
  
  policies: PolicyItem[] = [
// ... (omitting policies for brevity but they will be preserved)
    {
      documentNo: 'GDI/AHO/12/2024/BGI/P/910006',
      insuredName: 'Alpha Corp',
      gdicShare: 100,
      sumInsured: 5000000,
      treatySumInsured: 3500000
    },
    {
      documentNo: 'GDI/AHO/12/2024/CIT/P/910007',
      insuredName: 'Beta Services Ltd',
      gdicShare: 80,
      sumInsured: 1200000,
      treatySumInsured: 800000
    },
    {
      documentNo: 'GDI/AHO/12/2024/CIS/P/910008',
      insuredName: 'Gamma Logistics',
      gdicShare: 100,
      sumInsured: 8500000,
      treatySumInsured: 6000000
    },
    {
      documentNo: 'GDI/AHO/12/2024/PAC/P/910009',
      insuredName: 'Delta Manufacturing',
      gdicShare: 75,
      sumInsured: 3000000,
      treatySumInsured: 1500000
    }
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.selectionType = params['type'] || 'GENERAL';
    });
  }

  get filteredPolicies(): PolicyItem[] {
    return this.policies.filter(p => 
      p.documentNo.toLowerCase().includes(this.searchPolicy.toLowerCase()) ||
      p.insuredName.toLowerCase().includes(this.searchPolicy.toLowerCase())
    );
  }

  selectPolicy(policy: PolicyItem) {
    console.log('Selected Policy:', policy);
    this.router.navigate(['/fac-arrangement'], { 
      queryParams: { 
        documentNo: policy.documentNo,
        type: this.selectionType
      } 
    });
  }

  printPolicy(policy: PolicyItem) {
    console.log('Printing Policy:', policy.documentNo);
    window.print();
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
