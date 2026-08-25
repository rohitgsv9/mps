import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface PhotographyService {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  photos: number;
  imageUrl: string;
  featured: boolean;
  active: boolean;
}

@Component({
  selector: 'app-admin-services',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-services.component.html',
  styleUrl: './admin-services.component.css'
})
export class AdminServicesComponent {
showServiceModal = false;

  isEditMode = false;

  searchText = '';
  selectedCategory = 'All';
  selectedStatus = 'All';

  editingService: PhotographyService | null = null;

  categories = [
    'Wedding',
    'Pre Wedding',
    'Birthday',
    'Engagement',
    'Anniversary',
    'Other'
  ];

  services: PhotographyService[] = [

    {
      id: 1,
      name: 'Wedding Photography',
      category: 'Wedding',
      description: 'Complete wedding photography coverage with beautifully captured moments.',
      price: 25000,
      duration: '8 Hours',
      photos: 500,
      imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552',
      featured: true,
      active: true
    },

    {
      id: 2,
      name: 'Pre Wedding Shoot',
      category: 'Pre Wedding',
      description: 'Romantic pre-wedding photography session at beautiful locations.',
      price: 15000,
      duration: '5 Hours',
      photos: 300,
      imageUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486',
      featured: true,
      active: true
    },

    {
      id: 3,
      name: 'Birthday Photography',
      category: 'Birthday',
      description: 'Capture every beautiful moment from your special birthday celebration.',
      price: 8000,
      duration: '4 Hours',
      photos: 200,
      imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d',
      featured: false,
      active: true
    },

    {
      id: 4,
      name: 'Engagement Photography',
      category: 'Engagement',
      description: 'Beautiful engagement photography to preserve your special moments.',
      price: 12000,
      duration: '4 Hours',
      photos: 250,
      imageUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed',
      featured: false,
      active: true
    },

    {
      id: 5,
      name: 'Anniversary Shoot',
      category: 'Anniversary',
      description: 'Celebrate your journey together with a beautiful anniversary photoshoot.',
      price: 10000,
      duration: '3 Hours',
      photos: 150,
      imageUrl: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00',
      featured: false,
      active: false
    }

  ];


  newService: PhotographyService = this.getEmptyService();


  private getEmptyService(): PhotographyService {
    return {
      id: 0,
      name: '',
      category: '',
      description: '',
      price: 0,
      duration: '',
      photos: 0,
      imageUrl: '',
      featured: false,
      active: true
    };
  }


  get filteredServices(): PhotographyService[] {

    return this.services.filter(service => {

      const search = this.searchText.toLowerCase();

      const matchesSearch =
        service.name.toLowerCase().includes(search) ||
        service.category.toLowerCase().includes(search);

      const matchesCategory =
        this.selectedCategory === 'All' ||
        service.category === this.selectedCategory;

      const matchesStatus =
        this.selectedStatus === 'All' ||
        (this.selectedStatus === 'Active' && service.active) ||
        (this.selectedStatus === 'Inactive' && !service.active);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );

    });

  }


  get totalServices(): number {
    return this.services.length;
  }


  get activeServices(): number {
    return this.services.filter(
      service => service.active
    ).length;
  }


  get featuredServices(): number {
    return this.services.filter(
      service => service.featured
    ).length;
  }


  get inactiveServices(): number {
    return this.services.filter(
      service => !service.active
    ).length;
  }


  openAddService(): void {

    this.isEditMode = false;

    this.newService = this.getEmptyService();

    this.showServiceModal = true;

  }


  editService(service: PhotographyService): void {

    this.isEditMode = true;

    this.editingService = service;

    this.newService = {
      ...service
    };

    this.showServiceModal = true;

  }


  closeServiceModal(): void {

    this.showServiceModal = false;

    this.editingService = null;

  }


  saveService(): void {

    if (
      !this.newService.name ||
      !this.newService.category ||
      !this.newService.description ||
      !this.newService.price
    ) {
      return;
    }


    if (this.isEditMode && this.editingService) {

      const index = this.services.findIndex(
        service => service.id === this.editingService!.id
      );

      if (index !== -1) {

        this.services[index] = {
          ...this.newService,
          id: this.editingService.id
        };

      }

    } else {

      const newId =
        Math.max(
          ...this.services.map(service => service.id),
          0
        ) + 1;

      this.services.unshift({
        ...this.newService,
        id: newId
      });

    }


    this.closeServiceModal();

  }


  deleteService(service: PhotographyService): void {

    const confirmed = confirm(
      `Are you sure you want to delete "${service.name}"?`
    );

    if (!confirmed) {
      return;
    }

    this.services =
      this.services.filter(
        item => item.id !== service.id
      );

  }


  toggleActive(service: PhotographyService): void {

    service.active = !service.active;

  }


  toggleFeatured(service: PhotographyService): void {

    service.featured = !service.featured;

  }


  formatPrice(price: number): string {

    return new Intl.NumberFormat(
      'en-IN'
    ).format(price);

  }

}