import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fac-arrangement',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './fac-arrangement.component.html',
  styles: [
    `
    :host {
      display: block;
    }
    .arrangement-card {
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.4);
        border-radius: 5px;
        box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.03);
        overflow: hidden;
        transition: transform 0.2s ease;
    }
    .section-header {
        background: linear-gradient(90deg, #f8f9fa 0%, #ffffff 100%);
        padding: 0.6rem 1.25rem;
        font-size: 0.9rem;
        font-weight: 700;
        color: #333;
        border-bottom: 1px solid rgba(0,0,0,0.05);
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
    .form-label {
        font-size: 0.75rem;
        font-weight: 600;
        color: #8898aa;
        margin-bottom: 0.25rem;
    }
    .form-control-static {
        font-weight: 600;
        color: #32325d;
        font-size: 0.95rem;
    }
    .ls-1 { letter-spacing: 1px; }
    .btn-xs {
        padding: 0.1rem 0.4rem;
        font-size: 0.7rem;
    }
    .vr {
        width: 1px;
        background-color: rgba(0,0,0,0.1);
    }
    .bg-success-soft {
        background-color: rgba(45, 206, 137, 0.1);
        color: #2dce89 !important;
        border: 1px solid rgba(45, 206, 137, 0.2);
    }
    `
  ]
})
export class FacArrangementComponent implements OnInit {
  documentNo: string = '';
  selectionType: string = 'GENERAL';
  applicableFacAmount: number = 4200000.00;
  isInterestsExpanded: boolean = true;

  ownRetention: number = 2000000.00;
  totalTreatyAmount: number = 1000000.00;
  
  // Cover Note Details (Mock Data from Image)
  coverNoteDetails = {
    riskType: 'Industrial All Risks',
    situation: 'Plot # 31-42, Sector # 08, Chattogram Export Processing Zone, Chattogram.',
    construction: '1st Class',
    occupation: '100% Export Oriented Garments Industry',
    interestDescription: 'All real and personal property of the insured or for which they are responsible including but not limited to Buildings, Plant & Machinery, All sorts of Stock, Furniture & Fixture, Fittings, Electrical Equipment Etc.'
  };
  
  endorsements = [
    {
      no: 'GDI/AHO/12/2024/BGI/E/9100016',
      type: 'Increase in Total Sum Insured',
      fromDate: '06-Apr-2025',
      toDate: '31-Dec-2025',
      insuredName: 'Kenpark Bangladesh (Private) Ltd',
      gdicShare: '100.00%',
      isExpanded: true,
      // Movement Logic: Original + Increase = Revised
      /* movements: [
        { type: 'ORIGINAL', sumInsured: 47704769.00, share: 12.50, exposure: 5963096.13 },
        { type: 'INCREASE IN SUM INSURED (ENDT 1)', sumInsured: 2400000.00, share: 12.50, exposure: 300000.00 },
        { type: 'REVISED', sumInsured: 50104769.00, share: 12.50, exposure: 6263096.13 }
      ], */
      interests: [
        {
          name: 'Material Damage (Office, Factories, etc.)',
          location: 'Dhaka',
          actualAmount: 50104769.00, // Revised Amount
          interestAmount: 3000000.00,
          gdicShare: '12.50%',
          isExpanded: false,
          perils: [
            { code: 'IAR', name: 'Industrial All Risks', amount: 50104769.00, rate: 0.1105, premium: 55365.77 }
          ]
        }
      ]
    }
  ];

  coInsurers = [
    {
      name: 'GDIC (Self)',
      address: 'GDIC Tower, 12 Dilkusha C/A, Dhaka',
      share: 60,
      sumInsured: 4200000.00,
      premium: 60000.00,
      isLeader: true,
      selected: true
    },
    {
      name: 'Reliable Insurance Co.',
      address: 'Plot 45, Gulshan Avenue, Dhaka',
      share: 40,
      sumInsured: 2800000.00,
      premium: 40000.00,
      isLeader: false,
      selected: false
    }
  ];

  childInterests = [
    {
      name: 'Building & Contents',
      location: 'Main Warehouse, Dhaka',
      actualAmount: 7000000.00,
      gdicShare: '60.00%',
      interestAmount: 4200000.00,
      isExpanded: false,
      perils: [
        { code: 'FIR', name: 'Fire & Allied Perils', amount: 4200000.00, rate: 0.25, premium: 7500.00 },
        { code: 'EQK', name: 'Earthquake', amount: 4200000.00, rate: 0.10, premium: 3000.00 }
      ]
    },
    {
      name: 'Machinery',
      location: 'Production Unit A',
      actualAmount: 2000000.00,
      gdicShare: '60.00%',
      interestAmount: 1200000.00,
      perils: [
        { code: 'FIR', name: 'Fire & Allied Perils', amount: 1200000.00, rate: 0.25, premium: 3000.00 },
        { code: 'MBD', name: 'Machinery Breakdown', amount: 1200000.00, rate: 0.85, premium: 10200.00 }
      ]
    }
  ];

  riDistributions = [
    { broker: 'AB Broker', reinsurer: 'Global Re', commission: 15.00, perilRate: 0.25, placement: 15.00 },
    { broker: 'Direct', reinsurer: 'Trust Re', commission: 10.00, perilRate: 0.25, placement: 13.57 }
  ];

  brokers = ['Direct', 'AB Broker', 'Kiboko Broker', 'Marsh', 'Aon', 'Willis Towers Watson'];
  reinsurers = ['Global Re', 'Trust Re', 'Swiss Re', 'Munich Re', 'Hannover Re', 'Lloyds'];

  addReinsurer() {
    this.riDistributions.push({
      broker: '',
      reinsurer: '',
      commission: 0,
      perilRate: 0,
      placement: 0
    });
  }

  removeReinsurer(index: number) {
    this.riDistributions.splice(index, 1);
  }

  get totalSumInsured(): number {
    return this.coInsurers.reduce((sum, item) => item.selected ? sum + (item.sumInsured || 0) : sum, 0);
  }

  get totalPlacementPercent(): number {
    return this.riDistributions.reduce((sum, item) => sum + (item.placement || 0), 0);
  }

  get totalDistributedAmount(): number {
    if (this.selectionType === 'DIRECT') {
      return this.manualFacAmount || 0;
    }
    return (this.applicableFacAmount * (this.totalPlacementPercent / 100));
  }

  get totalYetToCompleteBalanceShare(): number {
    return this.applicableFacAmount / this.totalSumInsured * 100 - this.totalPlacementPercent;
  }

  get remainingFacAmount(): number {
    return this.applicableFacAmount - this.totalDistributedAmount;
  }

  // To store the manually entered amount for Direct Fac
  manualFacAmount: number = 0;

  onManualFacAmountChange() {
    // Recalculate dependent values if needed, though getters handle it.
  }

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.documentNo = params['documentNo'] || 'N/A';
      this.selectionType = params['type'] || 'GENERAL';
    });
    this.calculateFacAmount();
  }

  calculateFacAmount() {
    this.applicableFacAmount = this.coInsurers
      .filter(insurer => insurer.selected)
      .reduce((sum, insurer) => sum + (insurer.sumInsured || 0), 0) - this.ownRetention - this.totalTreatyAmount;
      
    // Initially fill Fac Amount with Applicable Amount (or update it when co-insurers change)
    this.manualFacAmount = this.applicableFacAmount;
  }

  onCoInsurerChange() {
    this.calculateFacAmount();
  }

  goBack() {
    this.router.navigate(['/policy-selection'], { 
      queryParams: { type: this.selectionType } 
    });
  }

  saveArrangement() {
    console.log('Saving FAC Arrangement...');
    this.router.navigate(['/']);
  }
}
