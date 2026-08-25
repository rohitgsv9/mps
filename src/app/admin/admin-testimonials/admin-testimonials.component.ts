import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
interface Testimonial {
  id: number;
  customerName: string;
  customerRole: string;
  review: string;
  rating: number;
  eventType: string;
  eventDate: string;
  imageUrl: string;
  featured: boolean;
  published: boolean;
  createdAt: string;
}

@Component({
  selector: 'app-admin-testimonials',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-testimonials.component.html',
  styleUrl: './admin-testimonials.component.css'
})
export class AdminTestimonialsComponent {
showTestimonialModal = false;

  isEditMode = false;

  searchText = '';
  selectedRating = 'All';
  selectedStatus = 'All';

  editingTestimonial: Testimonial | null = null;

  testimonials: Testimonial[] = [

    {
      id: 1,
      customerName: 'Rahul & Priya',
      customerRole: 'Wedding Couple',
      review:
        'We had an amazing experience with the photography team. Every moment of our wedding was beautifully captured. The photos are absolutely stunning!',
      rating: 5,
      eventType: 'Wedding',
      eventDate: '2026-07-15',
      imageUrl:
        'https://images.unsplash.com/photo-1519741497674-611481863552',
      featured: true,
      published: true,
      createdAt: '2026-07-20'
    },

    {
      id: 2,
      customerName: 'Amit & Sneha',
      customerRole: 'Pre Wedding Couple',
      review:
        'Our pre-wedding shoot was wonderful. The photographer made us feel very comfortable and the final pictures exceeded our expectations.',
      rating: 5,
      eventType: 'Pre Wedding',
      eventDate: '2026-06-20',
      imageUrl:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486',
      featured: true,
      published: true,
      createdAt: '2026-06-25'
    },

    {
      id: 3,
      customerName: 'Neha Sharma',
      customerRole: 'Birthday Event',
      review:
        'Great photography service. They captured all the important moments of my daughter’s birthday perfectly.',
      rating: 4,
      eventType: 'Birthday',
      eventDate: '2026-06-10',
      imageUrl:
        'https://images.unsplash.com/photo-1530103862676-de8c9debad1d',
      featured: false,
      published: true,
      createdAt: '2026-06-12'
    },

    {
      id: 4,
      customerName: 'Vikash & Anjali',
      customerRole: 'Engagement Couple',
      review:
        'Very professional team and excellent quality of photos. Highly recommended for anyone looking for a photographer.',
      rating: 5,
      eventType: 'Engagement',
      eventDate: '2026-05-18',
      imageUrl:
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed',
      featured: true,
      published: true,
      createdAt: '2026-05-22'
    },

    {
      id: 5,
      customerName: 'Simran Kapoor',
      customerRole: 'Anniversary',
      review:
        'Beautiful photography and very friendly service. We loved the final album.',
      rating: 4,
      eventType: 'Anniversary',
      eventDate: '2026-04-25',
      imageUrl:
        'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00',
      featured: false,
      published: false,
      createdAt: '2026-04-30'
    }

  ];


  newTestimonial: Testimonial =
    this.getEmptyTestimonial();


  private getEmptyTestimonial(): Testimonial {

    return {

      id: 0,

      customerName: '',

      customerRole: '',

      review: '',

      rating: 5,

      eventType: '',

      eventDate: '',

      imageUrl: '',

      featured: false,

      published: true,

      createdAt: new Date()
        .toISOString()
        .split('T')[0]

    };

  }


  // ============================================
  // FILTERED TESTIMONIALS
  // ============================================

  get filteredTestimonials(): Testimonial[] {

    return this.testimonials.filter(testimonial => {

      const search =
        this.searchText.toLowerCase();

      const matchesSearch =
        testimonial.customerName
          .toLowerCase()
          .includes(search) ||

        testimonial.customerRole
          .toLowerCase()
          .includes(search) ||

        testimonial.review
          .toLowerCase()
          .includes(search) ||

        testimonial.eventType
          .toLowerCase()
          .includes(search);


      const matchesRating =
        this.selectedRating === 'All' ||
        testimonial.rating ===
        Number(this.selectedRating);


      const matchesStatus =
        this.selectedStatus === 'All' ||

        (this.selectedStatus === 'Published' &&
          testimonial.published) ||

        (this.selectedStatus === 'Hidden' &&
          !testimonial.published);


      return (
        matchesSearch &&
        matchesRating &&
        matchesStatus
      );

    });

  }


  // ============================================
  // STATISTICS
  // ============================================

  get totalTestimonials(): number {

    return this.testimonials.length;

  }


  get publishedTestimonials(): number {

    return this.testimonials.filter(
      testimonial => testimonial.published
    ).length;

  }


  get pendingTestimonials(): number {

    return this.testimonials.filter(
      testimonial => !testimonial.published
    ).length;

  }


  get featuredTestimonials(): number {

    return this.testimonials.filter(
      testimonial => testimonial.featured
    ).length;

  }


  // ============================================
  // ADD TESTIMONIAL
  // ============================================

  openAddTestimonial(): void {

    this.isEditMode = false;

    this.editingTestimonial = null;

    this.newTestimonial =
      this.getEmptyTestimonial();

    this.showTestimonialModal = true;

  }


  // ============================================
  // EDIT TESTIMONIAL
  // ============================================

  editTestimonial(
    testimonial: Testimonial
  ): void {

    this.isEditMode = true;

    this.editingTestimonial =
      testimonial;

    this.newTestimonial = {
      ...testimonial
    };

    this.showTestimonialModal = true;

  }


  // ============================================
  // CLOSE MODAL
  // ============================================

  closeTestimonialModal(): void {

    this.showTestimonialModal = false;

    this.editingTestimonial = null;

  }


  // ============================================
  // SAVE TESTIMONIAL
  // ============================================

  saveTestimonial(): void {

    if (
      !this.newTestimonial.customerName ||
      !this.newTestimonial.review ||
      !this.newTestimonial.eventType
    ) {

      return;

    }


    if (
      this.isEditMode &&
      this.editingTestimonial
    ) {

      const index =
        this.testimonials.findIndex(
          testimonial =>
            testimonial.id ===
            this.editingTestimonial!.id
        );


      if (index !== -1) {

        this.testimonials[index] = {

          ...this.newTestimonial,

          id: this.editingTestimonial.id

        };

      }

    } else {

      const newId =
        Math.max(
          ...this.testimonials
            .map(testimonial =>
              testimonial.id
            ),
          0
        ) + 1;


      this.testimonials.unshift({

        ...this.newTestimonial,

        id: newId

      });

    }


    this.closeTestimonialModal();

  }


  // ============================================
  // DELETE
  // ============================================

  deleteTestimonial(
    testimonial: Testimonial
  ): void {

    const confirmed = confirm(
      `Are you sure you want to delete the testimonial from ${testimonial.customerName}?`
    );


    if (!confirmed) {

      return;

    }


    this.testimonials =
      this.testimonials.filter(
        item =>
          item.id !== testimonial.id
      );

  }


  // ============================================
  // FEATURED
  // ============================================

  toggleFeatured(
    testimonial: Testimonial
  ): void {

    testimonial.featured =
      !testimonial.featured;

  }


  // ============================================
  // PUBLISHED
  // ============================================

  togglePublished(
    testimonial: Testimonial
  ): void {

    testimonial.published =
      !testimonial.published;

  }


  // ============================================
  // STARS
  // ============================================

  getStars(rating: number): number[] {

    return Array.from(
      { length: rating },
      (_, index) => index
    );

  }


  getEmptyStars(rating: number): number[] {

    return Array.from(
      { length: 5 - rating },
      (_, index) => index
    );

  }


  // ============================================
  // INITIALS
  // ============================================

  getInitials(name: string): string {

    return name
      .split(' ')
      .map(word => word.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();

  }


  // ============================================
  // DATE
  // ============================================

  formatDate(date: string): string {

    return new Date(date)
      .toLocaleDateString(
        'en-IN',
        {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }
      );

  }

}