import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-fac-dn-cn-entry',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './fac-dn-cn-entry.component.html',
  styleUrls: ['./fac-dn-cn-entry.component.scss']
})
export class FacDnCnEntryComponent implements OnInit {
  documentNo: string = '';
  transactionType: string = 'DN'; // DN or CN
  
  // New Fields from Debit Note Image
  mreReference: string = 'MRE/FAC/PRO/2024/2250379';
  documentDate: string = '03-04-2025';
  currency: string = 'USD';
  
  // Installment Details
  installmentNo: number = 1;
  dueDate: string = '08-Jun-2025';
  
  // Mock Data for Policy Summary
  policyInfo = {
    insuredName: 'Kenpark Bangladesh (Private) Ltd.',
    cedantName: 'Green Delta Insurance Company',
    periodFrom: '31-Dec-2024',
    periodTo: '31-12-2025',
    periodOfEndorsement: '06-Apr-2025 to 31-Dec-2025', // New Field
    classCode: 'Property', // Type of Risk
    sumInsured: 47704769.00,
    grossPremium: 150000.00,
    originalPolicyNo: 'GDI/PBC/12/2024/IAR/P/900029'
  };

  // Mock Data: Cover Note Details (Matched with Fac Arrangement)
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
       name: 'Building & Structures',
       location: 'Dhaka',
       actualAmount: 5000000.00,
       interestAmount: 5000000.00,
       gdicShare: '100%',
       isExpanded: true,
       perils: [
         { code: 'FIR', name: 'Fire & Allied Perils', amount: 5000000.00, rate: 0.15, premium: 7500.00 }
       ]
    }
  ];

  isInterestsExpanded = true;
  isPolicyInfoExpanded = true;

  // Endorsement / Amendment Document Information (Deeply Nested)
  endorsements = [
    {
      no: 'GDI/AHO/12/2025/PRL/E/910005',
      type: 'Endorsement',
      fromDate: '11-Dec-2025',
      toDate: '10-Dec-2026',
      insuredName: 'Kenpark Bangladesh',
      gdicShare: '100.00%',
      isExpanded: false,
      interests: [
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
      interests: []
    }
  ];

  // Endorsement Movement (Original vs Revised) - Keeping for reference if needed, but UI might use the new structure
  endorsementMovement = [
    { type: 'ORIGINAL', sumInsured: 47704769.00, share: 12.50, exposure: 5963096.13 },
    { type: 'INCREASE IN SUM INSURED (ENDT 1)', sumInsured: 2400000.00, share: 12.50, exposure: 300000.00 },
    { type: 'REVISED', sumInsured: 50104769.00, share: 12.50, exposure: 6263096.13 }
  ];

  // Conditions & Warranties
  conditions = {
    subjectivities: 'No loss till the date/time of binding.\nBinding is subject to receipt of outstanding expiry period premium.',
    premiumPaymentWarranty: 'Single Payment',
    deductibles: '10% of total sum insured under the policy in respect of any risks which sustains more than one recoverable loss within the past 3(Three) years.\nDeductible of 10% of loss but minimum BDT 500,000.00 on each and every loss irrespective of perils.',
    indemnityPeriod: '6 (Six) Months Indemnity on Business Interruption.',
    timeExcess: '7 (Seven) days for Fire and Allied perils.\n14 (Fourteen) days for MBD but subject to minimum USD 12,000 each and every loss.'
  };

  // Detailed RI Distribution
  // Fields: Broker, Reinsurer, Rate, Placement %, Gross Premium, Commission %, Commission Amount, Net Premium
  riDistributions = [
    { 
      broker: 'TBA', 
      reinsurer: 'Best Meridian International Insurance Company', 
      rate: 5.00, // Placement %
      commissionPercent: 25.00, 
      placement: 5.00, 
      grossPremium: 2635.69, // Calculated proportional to share
      commissionAmount: 658.92, 
      netPremium: 1976.77
    },
    { 
      broker: 'TBA', 
      reinsurer: 'Worldwide Reinsurance Ltd.', 
      rate: 7.50, // Placement %
      commissionPercent: 25.00, 
      placement: 7.50, 
      grossPremium: 3953.53, 
      commissionAmount: 988.38, 
      netPremium: 2965.15
    }
  ];

  brokers = ['Marsh', 'Aon', 'Willis', 'Guy Carpenter', 'TBA'];
  reinsurers = ['Swiss Re', 'Munich Re', 'Scor', 'Hannover Re', 'Best Meridian International Insurance Company', 'Worldwide Reinsurance Ltd.'];

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.documentNo = params['documentNo'] || 'GDI/PBC/12/2024/IAR/P/900029 D'; // Default if empty
      // Default selection to Main Policy
      this.selectedRelatedDocument = this.policyInfo.originalPolicyNo;
    });
  }

  // Linked Document Selection
  selectedRelatedDocument: string = '';

  get availableReferences(): string[] {
    const refs = [this.policyInfo.originalPolicyNo]; // Main Policy
    this.endorsements.forEach(e => refs.push(e.no)); // Endorsements
    return refs;
  }

  // Getters for Totals
  get totalGrossPremium(): number {
    return this.riDistributions.reduce((sum, item) => sum + (item.grossPremium || 0), 0);
  }

  get totalCommission(): number {
    return this.riDistributions.reduce((sum, item) => sum + (item.commissionAmount || 0), 0);
  }

  get totalNetPremium(): number {
    return this.riDistributions.reduce((sum, item) => sum + (item.netPremium || 0), 0);
  }

  // Auto-calculate amounts on change
  calculateRow(ri: any) {
    // Logic: Gross = (Sum Insured * Placement/100) * (Rate/100) ??? 
    // OR simpler: Gross is input, Commission calculated.
    // Based on image: Share Premium (Gross) is given/calculated. RI Commission is deducted.
    
    // For manual entry prototype, we'll let users input Gross, then calc Commission & Net.
    if(ri.grossPremium) {
       ri.commissionAmount = ri.grossPremium * (ri.commissionPercent / 100);
       ri.netPremium = ri.grossPremium - ri.commissionAmount;
    }
  }

  addReinsurer() {
    this.riDistributions.push({ 
      broker: '', 
      reinsurer: '', 
      rate: 0,
      commissionPercent: 0,
      placement: 0,
      grossPremium: 0,
      commissionAmount: 0,
      netPremium: 0
    });
  }

  removeReinsurer(index: number) {
    this.riDistributions.splice(index, 1);
  }

  goBack() {
    this.router.navigate(['/facultative-list']);
  }


  saveDnCn() {
    console.log('Saving DN/CN:', {
      type: this.transactionType,
      ref: this.mreReference,
      date: this.documentDate,
      installment: { no: this.installmentNo, due: this.dueDate },
      distribution: this.riDistributions
    });
    alert('Debit/Credit Note Saved Successfully!');
    this.goBack();
  }
}
