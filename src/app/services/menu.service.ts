import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';

const STORAGE_KEY = 'restaurant_menu_items';

@Injectable({ providedIn: 'root' })
export class MenuService {

  private load(): MenuItem[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  private save(items: MenuItem[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  getAll(): MenuItem[] {
    return this.load();
  }

  getById(id: string): MenuItem | undefined {
    return this.load().find(i => i.id === id);
  }

  create(item: Omit<MenuItem, 'id'>): MenuItem {
    const items = this.load();
    const newItem: MenuItem = { ...item, id: this.uuid() };
    items.push(newItem);
    this.save(items);
    return newItem;
  }

  update(id: string, changes: Omit<MenuItem, 'id'>): MenuItem | null {
    const items = this.load();
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return null;
    items[idx] = { id, ...changes };
    this.save(items);
    return items[idx];
  }

  delete(id: string): boolean {
    const items = this.load();
    const idx = items.findIndex(i => i.id === id);
    if (idx === -1) return false;
    items.splice(idx, 1);
    this.save(items);
    return true;
  }

  search(query: string): MenuItem[] {
    const q = query.trim().toLowerCase();
    if (!q) return this.load();
    return this.load().filter(i => i.name.toLowerCase().includes(q));
  }

  private uuid(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }
}
