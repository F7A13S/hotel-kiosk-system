import { ENV } from '../config/env';

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let text: string;
    try { text = await res.text(); } catch { text = `${res.status}`; }
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function get<T>(url: string): Promise<T> {
  const res = await fetch(`${ENV.API_BASE}${url}`, { method: 'GET' });
  return handle<T>(res);
}

export async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(`${ENV.API_BASE}${url}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {})
  });
  return handle<T>(res);
}
