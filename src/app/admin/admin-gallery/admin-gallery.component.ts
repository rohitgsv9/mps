import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Gallery,
  GalleryResponse
} from '../../core/models/gallery';

import { GalleryService } from '../../core/services/gallery.service';

@Component({
  selector: 'app-admin-gallery',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './admin-gallery.component.html',
  styleUrl: './admin-gallery.component.css'
})
export class AdminGalleryComponent implements OnInit {

  // =====================================================
  // MODAL
  // =====================================================

  showUploadModal = false;


  // =====================================================
  // GALLERY DATA
  // =====================================================

  galleryImages: Gallery[] = [];

  isLoading = false;

  errorMessage = '';

  successMessage = '';


  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedCategory = 'All';

  selectedFilter = 'All';


  // =====================================================
  // IMAGE PREVIEW
  // =====================================================

  selectedImage: Gallery | null = null;


  // =====================================================
  // UPLOAD FORM
  // =====================================================

  uploadTitle = '';

  uploadCategory = '';

  uploadFeatured = false;

  selectedFile: File | null = null;

  imagePreview: string | null = null;

  isUploading = false;


  // =====================================================
  // PAGINATION
  // =====================================================

  currentPage = 1;

  pageSize = 10;

  totalRecords = 0;

  totalPages = 0;

  hasPreviousPage = false;

  hasNextPage = false;


  // =====================================================
  // CATEGORIES
  // =====================================================

  categories = [
    'Wedding',
    'Pre Wedding',
    'Birthday',
    'Engagement',
    'Anniversary',
    'Other'
  ];


  // =====================================================
  // CONSTRUCTOR
  // =====================================================

  constructor(
    private galleryService: GalleryService
  ) {}


  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {

    this.loadGallery();

  }


  // =====================================================
  // GET GALLERY API
  // =====================================================

  loadGallery(): void {

    this.isLoading = true;

    this.errorMessage = '';

    this.galleryService
      .getGallery(
        this.currentPage,
        this.pageSize
      )
      .subscribe({

        next: (response: GalleryResponse) => {

          console.log(
            'Gallery API Response:',
            response
          );

          this.galleryImages = response.data;

          this.currentPage = response.page;

          this.pageSize = response.pageSize;

          this.totalRecords =
            response.totalRecords;

          this.totalPages =
            response.totalPages;

          this.hasPreviousPage =
            response.hasPreviousPage;

          this.hasNextPage =
            response.hasNextPage;

          this.isLoading = false;

        },

        error: (error) => {

          console.error(
            'Gallery API Error:',
            error
          );

          this.errorMessage =
            error?.error?.message ||
            'Unable to load gallery images.';

          this.isLoading = false;

        }

      });

  }


  // =====================================================
  // FILTERED IMAGES
  // =====================================================

  get filteredImages(): Gallery[] {

    return this.galleryImages.filter(image => {

      const search =
        this.searchText
          .trim()
          .toLowerCase();


      const matchesSearch =
        image.title
          .toLowerCase()
          .includes(search) ||

        image.category
          .toLowerCase()
          .includes(search);


      const matchesCategory =
        this.selectedCategory === 'All' ||

        image.category.toLowerCase() ===
        this.selectedCategory.toLowerCase();


      const matchesFeatured =
        this.selectedFilter === 'All' ||

        (
          this.selectedFilter === 'Featured' &&
          image.featured
        ) ||

        (
          this.selectedFilter === 'Regular' &&
          !image.featured
        );


      return (
        matchesSearch &&
        matchesCategory &&
        matchesFeatured
      );

    });

  }


  // =====================================================
  // STATISTICS
  // =====================================================

  get totalImages(): number {

    return this.totalRecords;

  }


  get featuredImages(): number {

    return this.galleryImages.filter(
      image => image.featured
    ).length;

  }


  get weddingImages(): number {

    return this.galleryImages.filter(
      image =>
        image.category.toLowerCase() === 'wedding'
    ).length;

  }


  get preWeddingImages(): number {

    return this.galleryImages.filter(
      image =>
        image.category.toLowerCase() === 'pre wedding'
    ).length;

  }


  // =====================================================
  // UPLOAD MODAL
  // =====================================================

  openUploadModal(): void {

    this.showUploadModal = true;

    this.clearMessages();

  }


  closeUploadModal(): void {

    if (this.isUploading) {
      return;
    }

    this.showUploadModal = false;

    this.resetUploadForm();

  }


  // =====================================================
  // FILE SELECTION
  // =====================================================

  onFileSelected(event: Event): void {

    const input =
      event.target as HTMLInputElement;


    if (!input.files ||
        input.files.length === 0) {

      return;

    }


    const file = input.files[0];


    // Check image
    if (!file.type.startsWith('image/')) {

      this.errorMessage =
        'Please select a valid image file.';

      this.selectedFile = null;

      this.imagePreview = null;

      return;

    }


    // Optional 10 MB validation
    const maxSize =
      10 * 1024 * 1024;


    if (file.size > maxSize) {

      this.errorMessage =
        'Image size must be less than 10 MB.';

      this.selectedFile = null;

      this.imagePreview = null;

      return;

    }


    this.selectedFile = file;

    this.errorMessage = '';


    // Image preview
    const reader = new FileReader();


    reader.onload = () => {

      this.imagePreview =
        reader.result as string;

    };


    reader.readAsDataURL(file);

  }


  // =====================================================
  // UPLOAD GALLERY IMAGE
  // =====================================================

  uploadImage(): void {

    this.clearMessages();


    // Validate title
    if (!this.uploadTitle.trim()) {

      this.errorMessage =
        'Please enter photo title.';

      return;

    }


    // Validate category
    if (!this.uploadCategory) {

      this.errorMessage =
        'Please select a category.';

      return;

    }


    // Validate image
    if (!this.selectedFile) {

      this.errorMessage =
        'Please select an image.';

      return;

    }


    this.isUploading = true;


    this.galleryService
      .uploadGallery(

        this.uploadTitle.trim(),

        this.uploadCategory,

        this.uploadFeatured,

        this.selectedFile

      )
      .subscribe({

        next: (response) => {

          console.log(
            'Gallery Upload Success:',
            response
          );


          this.successMessage =
            response.message;


          this.isUploading = false;


          // Close modal
          this.showUploadModal = false;


          // Reset form
          this.resetUploadForm();


          // Reload gallery
          this.currentPage = 1;

          this.loadGallery();

        },


        error: (error) => {

          console.error(
            'Gallery Upload Error:',
            error
          );


          this.errorMessage =
            error?.error?.message ||
            'Unable to upload photo. Please try again.';


          this.isUploading = false;

        }

      });

  }


  // =====================================================
  // RESET UPLOAD FORM
  // =====================================================

  resetUploadForm(): void {

    this.uploadTitle = '';

    this.uploadCategory = '';

    this.uploadFeatured = false;

    this.selectedFile = null;

    this.imagePreview = null;

  }


  // =====================================================
  // CLEAR MESSAGES
  // =====================================================

  clearMessages(): void {

    this.errorMessage = '';

    this.successMessage = '';

  }


  // =====================================================
  // IMAGE PREVIEW
  // =====================================================

  viewImage(image: Gallery): void {

    this.selectedImage = image;

  }


  closeImagePreview(): void {

    this.selectedImage = null;

  }


  // =====================================================
  // PAGINATION
  // =====================================================

  nextPage(): void {

    if (
      !this.hasNextPage ||
      this.isLoading
    ) {

      return;

    }


    this.currentPage++;

    this.loadGallery();

  }


  previousPage(): void {

    if (
      !this.hasPreviousPage ||
      this.isLoading
    ) {

      return;

    }


    this.currentPage--;

    this.loadGallery();

  }


  // =====================================================
  // FEATURED
  // =====================================================

  toggleFeatured(image: Gallery): void {

    image.featured = !image.featured;

    console.log(
      'Featured status:',
      image.featured
    );

    /*
      IMPORTANT:

      This currently changes only the Angular UI.

      Your backend needs a PUT/PATCH API
      to permanently save this change.
    */

  }


  // =====================================================
  // DELETE
  // =====================================================

  deleteImage(image: Gallery): void {

    const confirmed = confirm(
      `Are you sure you want to delete "${image.title}"?`
    );


    if (!confirmed) {

      return;

    }


    /*
      Currently local only.

      Once you provide DELETE API,
      we will replace this with API call.
    */

    this.galleryImages =
      this.galleryImages.filter(
        item => item.id !== image.id
      );

  }


  // =====================================================
  // EDIT
  // =====================================================

  editImage(image: Gallery): void {

    console.log(
      'Edit image:',
      image
    );

    /*
      Later we can create
      Edit Gallery API + modal.
    */

  }

}