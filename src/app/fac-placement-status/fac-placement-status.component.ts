import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-fac-placement-status',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './fac-placement-status.component.html',
  styles: [`
    .report-card {
      border: 1px solid rgba(0,0,0,0.1);
      border-radius: 6px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.02);
      margin-bottom: 1.5rem;
      overflow: hidden;
    }
    .table-header-row {
      background-color: #f8f9fa;
      font-size: 0.8rem;
      font-weight: 700;
      color: #555;
    }
    .table-data-row {
      font-size: 0.85rem;
      font-weight: 600;
    }
    .broker-table th {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      background-color: #fff;
      border-bottom: 2px solid #eee;
    }
    .broker-table td {
      font-size: 0.8rem;
    }
    .highlight-row {
        background-color: #fff3cd; /* Yellow highlight like screenshot */
    }
  `]
})
export class FacPlacementStatusComponent {
  
  // Mock Data based on Screenshot
  reportItems = [
    {
      policyNo: 'GDI/PBC/12/2024/IAR/P/900029(D)',
      siv: 47704769,
      gdicShare: 47704769,
      retention: 150000,
      treaty: 25000000,
      fac: 22554769,
      placementPercent: 47.90,
      remainingPercent: 0.00,
      brokers: [
        { name: 'Beacon Insurance Brokers Pvt. Ltd.', share: 5.00 },
        { name: 'Pana Harrison (Labuan) Ltd', share: 3.75 },
        { name: 'Manoj Reinsurance Brokers', share: 12.50 },
        { name: 'Mahindra Insurance Brokers Limited', share: 20.64 },
        { name: 'Risk Care Insurance Broking Services Private Limited', share: 5.00 }
      ]
    },
    {
      policyNo: 'GDI/PBC/12/2024/IAR/P/900030(D)',
      siv: 145901021,
      gdicShare: 145901021,
      retention: 150000,
      treaty: 25000000,
      fac: 120751021,
      placementPercent: 82.76,
      remainingPercent: 54.01,
      brokers: [
        { name: 'Beacon Insurance Brokers Pvt. Ltd.', share: 5.00 },
        { name: 'Pana Harrison (Labuan) Ltd', share: 3.75 },
        { name: 'Manoj Reinsurance Brokers', share: 25.00 },
        { name: 'Mahindra Insurance Brokers Limited', share: 8.00 },
        { name: 'Risk Care Insurance Broking Services Private Limited', share: 5.00 },
        { name: 'Xpertus Insurance Brokers Private Limited', share: 5.00 }
      ]
    },
    {
      policyNo: 'GDI/PBC/12/2024/IAR/P/900031(D)',
      siv: 78493942,
      gdicShare: 78493942,
      retention: 150000,
      treaty: 25000000,
      fac: 53343942,
      placementPercent: 67.96,
      remainingPercent: 5.00,
      brokers: [
        { name: 'Beacon Insurance Brokers Pvt. Ltd.', share: 4.00 },
        { name: 'Pana Harrison (Labuan) Ltd', share: 5.00 },
        { name: 'Manoj Reinsurance Brokers', share: 28.36, isHighlight: true }, // Highlighted in screenshot
        { name: 'Mahindra Insurance Brokers Limited', share: 20.00 },
        { name: 'Risk Care Insurance Broking Services Private Limited', share: 5.00 }
      ]
    },
    // Adding one 'Increase' example from screenshot (Endt)
    {
      policyNo: 'GDI/PBC/04/2025/IAR/E/900010(D)',
      isEndorsement: true,
      interestDesc: 'Increased SIV - 100%',
      siv: 2400000, 
      gdicShare: 2400000,
      retention: 0,
      treaty: 0,
      fac: 2400000,
      placementPercent: 81.04,
      remainingPercent: 57.19,
      brokers: [
        { name: 'Beacon Insurance Brokers Pvt. Ltd.', share: 3.00 },
        { name: 'Pana Harrison (Labuan) Ltd', share: 3.75 },
        { name: 'Manoj Reinsurance Brokers', share: 34.00, isHighlight: false },
        { name: 'Mahindra Insurance Brokers Limited', share: 20.00 },
        { name: 'Risk Care Insurance Broking Services Private Limited', share: 5.00 }
      ]
    }
  ];

  constructor(private router: Router) {}

  goBack() {
    this.router.navigate(['/']); // Or back to DN/CN
  }

  printReport() {
    window.print();
  }
}
