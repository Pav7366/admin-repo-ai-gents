import type{ Claim } from './types';

export const MOCK_CLAIMS: Claim[] = [
  {
    id: '163-001',
    name: 'Rajesh Kumar',
    vehicle: 'Maruti Swift',
    aiEstimate: 15400,
    status: 'Pending',
    dateSubmitted: '2026-02-14'
  },
  {
    id: '163-002',
    name: 'Amit Shah',
    vehicle: 'Hyundai i20',
    aiEstimate: 8200,
    status: 'Pending',
    dateSubmitted: '2026-02-15'
  },
  {
    id: '163-003',
    name: 'Suresh Raina',
    vehicle: 'Honda City',
    aiEstimate: 22500,
    status: 'Approved',
    dateSubmitted: '2026-02-12'
  },
  {
    id: '163-004',
    name: 'Suresh Raina',
    vehicle: 'Honda City',
    aiEstimate: 22500,
    status: 'Flagged',
    dateSubmitted: '2026-02-12'
  },
  {
    id: '163-005',
    name: 'Suresh Hande',
    vehicle: 'Honda City',
    aiEstimate: 22500,
    status: 'Rejected',
    dateSubmitted: '2026-02-12'
  }
];