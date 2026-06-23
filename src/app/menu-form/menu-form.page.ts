import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { MenuService } from '../services/menu.service';
import { MenuCategory } from '../models/menu-item.model';

@Component({
  selector: 'app-menu-form',
  templateUrl: './menu-form.page.html',
  styleUrls: ['./menu-form.page.scss'],
  standalone: false,
})
export class MenuFormPage implements OnInit {
  form!: FormGroup;
  isEdit = false;
  editId: string | null = null;

  readonly categories: MenuCategory[] = ['starter', 'main course', 'dessert', 'drink', 'special'];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private menuService: MenuService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name:            ['', [Validators.required, Validators.minLength(2)]],
      category:        ['main course', Validators.required],
      description:     [''],
      ingredients:     [''],
      allergens:       [''],
      price:           [null, [Validators.required, Validators.min(0)]],
      available:       [true],
      preparationTime: [null, [Validators.min(0)]],
      imageUrl:        [''],
    });

    this.editId = this.route.snapshot.paramMap.get('id');
    if (this.editId) {
      const item = this.menuService.getById(this.editId);
      if (item) {
        this.isEdit = true;
        this.form.patchValue(item);
      }
    }
  }

  get f() { return this.form.controls; }

  async submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value;

    if (this.isEdit && this.editId) {
      this.menuService.update(this.editId, value);
      await this.toast('Item updated successfully');
    } else {
      this.menuService.create(value);
      await this.toast('Item added to menu');
    }

    this.router.navigate(['/home']);
  }

  cancel() {
    this.router.navigate(['/home']);
  }

  private async toast(message: string) {
    const t = await this.toastCtrl.create({
      message,
      duration: 2000,
      color: 'success',
      position: 'bottom',
    });
    await t.present();
  }
}
