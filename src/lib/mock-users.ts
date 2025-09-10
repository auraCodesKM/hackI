import type { User } from './types';

export const MOCK_USERS: User[] = [
  {
    id: 'coord-01',
    email: 'coordinator@test.app',
    name: 'Admin Coordinator',
    role: 'coordinator',
  },
  {
    id: 'partner-01',
    email: 'partner@test.app',
    name: 'Ravi Kumar',
    role: 'partner',
  },
  {
    id: 'benef-01',
    email: 'beneficiary@test.app',
    name: 'Priya Sharma',
    role: 'beneficiary',
  },
];
