export type ClaimStatus = 'Pending' | 'Approved' | 'Rejected' | 'Flagged';

export interface Claim {
  id: string;
  name: string; // ✅ Matches "Customer Name" from API
  vehicle: string;
  dateSubmitted: string;
  aiEstimate: number; // ✅ Matches "Total Estimated Cost" from API
  status: ClaimStatus;
}

export interface AnalysisItem {
  part: string;
  severity: 'Critical' | 'Moderate' | 'Minor';
  confidence: number;
}