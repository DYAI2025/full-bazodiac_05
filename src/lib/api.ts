import { BirthInput } from '../types';

const API_BASE_URL = 'https://bafe-production.up.railway.app';

export class AstroApiClient {
  async getHealth() {
    const res = await fetch(`${API_BASE_URL}/health`);
    if (!res.ok) throw new Error('API Health check failed');
    return res.json();
  }

  async calculateChart(input: BirthInput) {
    const payload = this.mapToApiPayload(input);
    const res = await fetch(`${API_BASE_URL}/chart`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Failed to calculate chart: ${err}`);
    }
    
    return res.json();
  }

  // Fallback to individual endpoints if /chart isn't enough, 
  // but according to prompt, /chart should be preferred.
  async calculateWestern(input: BirthInput) {
    const payload = this.mapToApiPayload(input);
    const res = await fetch(`${API_BASE_URL}/calculate/western`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Western calculation failed');
    return res.json();
  }

  async calculateBazi(input: BirthInput) {
    const payload = this.mapToApiPayload(input);
    const res = await fetch(`${API_BASE_URL}/calculate/bazi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('BaZi calculation failed');
    return res.json();
  }
  
  async calculateFusion(input: BirthInput) {
    const payload = this.mapToApiPayload(input);
    const res = await fetch(`${API_BASE_URL}/calculate/fusion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('Fusion calculation failed');
    return res.json();
  }

  private mapToApiPayload(input: BirthInput) {
    // Basic normalization for FuFirE API.
    return {
      year: input.year,
      month: input.month,
      day: input.day,
      hour: input.hour,
      minute: input.minute,
      lat: input.lat,
      lon: input.lon,
      tz: input.tz,
      // Pass these directly if API supports them to handle edge cases
      ambiguousTime: input.ambiguousTime,
      nonexistentTime: input.nonexistentTime,
    };
  }
}

export const astroApi = new AstroApiClient();
