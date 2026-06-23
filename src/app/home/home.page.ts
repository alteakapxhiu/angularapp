import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { MenuService } from '../services/menu.service';
import { MenuItem, MenuCategory } from '../models/menu-item.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  allItems: MenuItem[] = [];
  filtered: MenuItem[] = [];
  searchQuery = '';
  activeCategory: MenuCategory | 'all' = 'all';

  readonly categories: Array<{ value: MenuCategory | 'all'; label: string }> = [
    { value: 'all',         label: 'All' },
    { value: 'starter',     label: 'Starters' },
    { value: 'main course', label: 'Main Course' },
    { value: 'dessert',     label: 'Desserts' },
    { value: 'drink',       label: 'Drinks' },
    { value: 'special',     label: 'Specials' },
  ];

  constructor(
    private menuService: MenuService,
    private alertCtrl: AlertController,
    private router: Router
  ) {}

  ngOnInit() {
    this.refresh();
  }

  ionViewWillEnter() {
    this.refresh();
  }

  refresh() {
    this.allItems = this.menuService.getAll();
    this.applyFilters();
  }

  onSearch(event: any) {
    this.searchQuery = event.target?.value ?? event;
    this.applyFilters();
  }

  clearSearch() {
    this.searchQuery = '';
    this.applyFilters();
  }

  selectCategory(cat: MenuCategory | 'all') {
    this.activeCategory = cat;
    this.applyFilters();
  }

  applyFilters() {
    const q = this.searchQuery.trim().toLowerCase();
    this.filtered = this.allItems.filter(item => {
      const matchesSearch = !q || item.name.toLowerCase().includes(q);
      const matchesCat = this.activeCategory === 'all' || item.category === this.activeCategory;
      return matchesSearch && matchesCat;
    });
  }

  openCreate() {
    this.router.navigate(['/menu-form']);
  }

  openEdit(item: MenuItem) {
    this.router.navigate(['/menu-form', item.id]);
  }

  async confirmDelete(item: MenuItem) {
    const alert = await this.alertCtrl.create({
      header: 'Delete Item',
      message: `Remove "${item.name}" from the menu?`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.menuService.delete(item.id);
            this.refresh();
          },
        },
      ],
    });
    await alert.present();
  }

  categoryColor(cat: MenuCategory): string {
    const map: Record<MenuCategory, string> = {
      'starter':     'tertiary',
      'main course': 'primary',
      'dessert':     'success',
      'drink':       'secondary',
      'special':     'warning',
    };
    return map[cat] ?? 'medium';
  }
}
