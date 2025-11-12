import { post } from './apiClient';

export const keys = {
  issue(stayId: string, roomNumber: number, validFrom: string, validTo: string) {
    return post<{ keyId: string; mobileLink: string; roomNumber: number; validFrom: string; validTo: string; maxDevices: number; method: string[] }>(
      '/api/keys/issue',
      { stayId, roomNumber, validFrom, validTo }
    );
  },
  revoke(keyId: string) {
    return post<{ revoked: boolean; keyId: string }>('/api/keys/revoke', { keyId });
  }
};
