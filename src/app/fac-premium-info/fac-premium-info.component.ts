import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-fac-premium-info',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './fac-premium-info.component.html',
  styles: [`
    .section-title {
        font-size: 0.9rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: #555;
        border-bottom: 2px solid #eee;
        padding-bottom: 8px;
        margin-bottom: 15px;
    }
    .table-header {
        background-color: #f8f9fa;
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        color: #666;
    }
    .table-data {
        font-size: 0.85rem;
    }
    .broker-header {
        background-color: #e9ecef;
        padding: 8px 15px;
        font-weight: bold;
        color: #333;
        border-radius: 4px;
        margin-bottom: 10px;
    }
  `]
})
export class FacPremiumInfoComponent implements OnInit {
  cessionNo: string = '';

  // Mock Data: Cover Note Details (from FacArrangement style)
  coverNoteDetails = {
    riskType: 'Industrial All Risks',
    situation: 'Plot # 31-42, Sector # 08, Chattogram Export Processing Zone, Chattogram.',
    construction: '1st Class',
    occupation: '100% Export Oriented Garments Industry',
    interestDescription: 'All real and personal property...'
  };

  // Mock Data: Child Interests for Main Policy
  childInterests = [
    {
       name: 'Test Interest',
       location: 'Dhaka',
       actualAmount: 4000.00,
       interestAmount: 4000.00,
       gdicShare: '100%',
       isExpanded: true,
       perils: [
         { code: 'FIR', name: 'Fire & Allied Perils', amount: 4000.00, rate: 0.25, premium: 10.00 }
       ]
    }
  ];

  // Mock Data: Endorsements (using user provided policy numbers)
  endorsements = [
    {
      no: 'GDI/AHO/12/2025/PRL/E/910005',
      type: 'Endorsement',
      fromDate: '11-Dec-2025',
      toDate: '10-Dec-2026',
      insuredName: 'Kenpark Bangladesh',
      gdicShare: '100.00%',
      isExpanded: true, // Auto-expand first one for visibility
      movements: [],
      interests: [
         {
           name: 'Building & Structures',
           location: 'Dhaka',
           actualAmount: 5000000.00,
           interestAmount: 5000000.00,
           gdicShare: '100%',
           isExpanded: true,
           perils: [
             { code: 'FIR', name: 'Fire & Allied Perils', amount: 5000000.00, rate: 0.15, premium: 7500.00 },
             { code: 'RSD', name: 'Riot Strike Damage', amount: 5000000.00, rate: 0.15, premium: 7500.00 }
           ]
         },
         {
           name: 'Machinery Breakdown',
           location: 'Dhaka',
           actualAmount: 2000000.00,
           interestAmount: 2000000.00,
           gdicShare: '100%',
           isExpanded: false,
           perils: [
             { code: 'MBD', name: 'Machinery Breakdown', amount: 2000000.00, rate: 1.5, premium: 30000.00 }
           ]
         }
      ]
    },
    {
      no: 'GDI/AHO/12/2025/PRL/E/910004',
      type: 'Endorsement',
      fromDate: '11-Dec-2025',
      toDate: '10-Dec-2026',
      insuredName: 'Kenpark Bangladesh',
      gdicShare: '100.00%',
      isExpanded: false,
      movements: [],
      interests: [] // kept empty for brevity
    },
    {
      no: 'GDI/AHO/12/2025/PRL/E/910007',
      type: 'Endorsement',
      fromDate: '11-Dec-2025',
      toDate: '10-Dec-2026',
      insuredName: 'Kenpark Bangladesh',
      gdicShare: '100.00%',
      isExpanded: false,
      movements: [],
      interests: []
    },
     {
      no: 'GDI/AHO/12/2025/PRL/E/910006',
      type: 'Endorsement',
      fromDate: '11-Dec-2025',
      toDate: '10-Dec-2026',
      insuredName: 'Kenpark Bangladesh',
      gdicShare: '100.00%',
      isExpanded: false,
      movements: [],
      interests: []
    },
     {
      no: 'GDI/AHO/12/2025/PRL/E/910008',
      type: 'Endorsement',
      fromDate: '11-Dec-2025',
      toDate: '10-Dec-2026',
      insuredName: 'Kenpark Bangladesh',
      gdicShare: '100.00%',
      isExpanded: false,
      movements: [],
      interests: []
    },
     {
      no: 'GDI/AHO/12/2025/PRL/P/910005',
      type: 'Policy',
      fromDate: '11-Dec-2025',
      toDate: '10-Dec-2026',
      insuredName: 'Kenpark Bangladesh',
      gdicShare: '100.00%',
      isExpanded: false,
      movements: [],
      interests: []
    }
  ];

  isInterestsExpanded = true;

  // Mock Data: Reinsurer Premium Info (Grouped by Broker)
  reinsurerGroups = [
    {
      brokerName: 'SBC',
      reinsurers: [
        { 
          name: 'SBC', 
          percentage: 54, 
          sumInsured: 270.00, 
          commPercent: 10, 
          perilRate: 0.5, 
          commFromRe: 0.14, 
          premium: 1.35, 
          placementPercent: 0.2348 
        }
      ],
      total: { percentage: 54, sumInsured: 270.00, commFromRe: 0.14, premium: 1.35, placementPercent: 0.2348 }
    },
    {
      brokerName: 'JB Boda',
      reinsurers: [
        { 
          name: 'National', 
          percentage: 46, 
          sumInsured: 230.00, 
          commPercent: 10, 
          perilRate: 0.5, 
          commFromRe: 0.12, 
          premium: 1.15, 
          placementPercent: 0.2 
        }
      ],
      total: { percentage: 46, sumInsured: 230.00, commFromRe: 0.12, premium: 1.15, placementPercent: 0.2 }
    }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
        this.cessionNo = params['cessionNo'] || 'Unknown';
    });
  }

  goBack() {
    this.router.navigate(['/facultative-list']);
  }
}
