import { Injectable, computed, signal } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

const MOCK_USERS = [
  { id: 1, email: 'admin@template.com', password: 'admin123', name: 'Admin Usuário', role: 'Administrador' },
  { id: 2, email: 'user@template.com', password: 'user123', name: 'Usuário Comum', role: 'Operador' },
];

const STORAGE_KEY = 'auth-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<User | null>(null);
  readonly isAuthenticated = computed(() => this.user() !== null);

  constructor() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) this.user.set(JSON.parse(raw));
    } catch {}
  }

  async login(email: string, password: string): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 600));
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
    if (!found) return false;
    const user: User = { id: found.id, name: found.name, email: found.email, role: found.role };
    this.user.set(user);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {}
    return true;
  }

  logout() {
    this.user.set(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }
}
