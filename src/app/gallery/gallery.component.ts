import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  Gallery,
  GalleryResponse
} from '../core/models/gallery';

import { GalleryService } from '../core/services/gallery.service';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent implements OnInit {

  // API gallery data
  galleryImages: Gallery[] = [];

  // Loading state
  isLoading = false;

  // Error message
  errorMessage = '';

  // Category filter
  selectedCategory = 'All';

  // Selected image for popup/modal
  selectedImage: Gallery | null = null;

  // Current image index in modal
  currentImageIndex = 0;

  // Pagination
  currentPage = 1;
  pageSize = 10;

  totalRecords = 0;
  totalPages = 0;

  hasPreviousPage = false;
  hasNextPage = false;

  // Categories
  categories = [
    'All',
    'Wedding',
    'Pre Wedding',
    'Portrait',
    'Events',
    'Baby'
  ];

  constructor(
    private galleryService: GalleryService
  ) {}

  ngOnInit(): void {
    this.loadGallery();
  }

  /**
   * Get gallery images from API
   */
  loadGallery(): void {

    this.isLoading = true;
    this.errorMessage = '';

    this.galleryService
      .getGallery(this.currentPage, this.pageSize)
      .subscribe({

        next: (response: GalleryResponse) => {

          console.log('Gallery API Response:', response);

          this.galleryImages = response.data;

          this.currentPage = response.page;
          this.pageSize = response.pageSize;

          this.totalRecords = response.totalRecords;
          this.totalPages = response.totalPages;

          this.hasPreviousPage = response.hasPreviousPage;
          this.hasNextPage = response.hasNextPage;

          this.isLoading = false;
        },

        error: (error) => {

          console.error('Gallery API Error:', error);

          this.errorMessage =
            'Unable to load gallery images. Please try again.';

          this.isLoading = false;
        }

      });
  }


  /**
   * Filter gallery images according to selected category
   */
  get filteredImages(): Gallery[] {

    if (this.selectedCategory === 'All') {
      return this.galleryImages;
    }

    return this.galleryImages.filter(
      image =>
        image.category.toLowerCase() ===
        this.selectedCategory.toLowerCase()
    );
  }


  /**
   * Select category
   */
  selectCategory(category: string): void {

    this.selectedCategory = category;

    // Close modal when changing category
    this.selectedImage = null;

    document.body.style.overflow = '';
  }


  /**
   * Open image modal
   */
  openImage(image: Gallery): void {

    this.selectedImage = image;

    this.currentImageIndex =
      this.filteredImages.findIndex(
        item => item.id === image.id
      );

    document.body.style.overflow = 'hidden';
  }


  /**
   * Close image modal
   */
  closeImage(): void {

    this.selectedImage = null;

    document.body.style.overflow = '';
  }


  /**
   * Show next image
   */
  nextImage(): void {

    const images = this.filteredImages;

    if (!images.length) {
      return;
    }

    this.currentImageIndex =
      (this.currentImageIndex + 1) %
      images.length;

    this.selectedImage =
      images[this.currentImageIndex];
  }


  /**
   * Show previous image
   */
  previousImage(): void {

    const images = this.filteredImages;

    if (!images.length) {
      return;
    }

    this.currentImageIndex =
      (this.currentImageIndex - 1 + images.length) %
      images.length;

    this.selectedImage =
      images[this.currentImageIndex];
  }


  /**
   * Keyboard navigation
   */
  handleKeyboard(event: KeyboardEvent): void {

    if (!this.selectedImage) {
      return;
    }

    if (event.key === 'Escape') {
      this.closeImage();
    }

    if (event.key === 'ArrowRight') {
      this.nextImage();
    }

    if (event.key === 'ArrowLeft') {
      this.previousImage();
    }
  }


  /**
   * Go to next API page
   */
  nextPage(): void {

    if (!this.hasNextPage || this.isLoading) {
      return;
    }

    this.currentPage++;

    this.selectedImage = null;

    this.loadGallery();
  }


  /**
   * Go to previous API page
   */
  previousPage(): void {

    if (!this.hasPreviousPage || this.isLoading) {
      return;
    }

    this.currentPage--;

    this.selectedImage = null;

    this.loadGallery();
  }

}