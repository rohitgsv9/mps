import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Contact,
  ContactResponse
} from '../../core/models/contact';

import { ContactQueryService } from '../../services/contact-query.service';


interface ContactQuery {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: 'New' | 'Read' | 'Replied';
}


@Component({
  selector: 'app-admin-queries',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './admin-queries.component.html',
  styleUrl: './admin-queries.component.css'
})
export class AdminQueriesComponent implements OnInit {

  // =====================================================
  // SELECTED QUERY
  // =====================================================

  selectedQuery: ContactQuery | null = null;


  // =====================================================
  // SEARCH / FILTER
  // =====================================================

  searchText = '';

  selectedStatus: 'All' | 'New' | 'Read' | 'Replied' = 'All';


  // =====================================================
  // DATA
  // =====================================================

  queries: ContactQuery[] = [];


  // =====================================================
  // LOADING / ERROR
  // =====================================================

  loading = false;

  errorMessage = '';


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
  // CONSTRUCTOR
  // =====================================================

  constructor(
    private contactQueryService: ContactQueryService
  ) {}


  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {

    this.loadContacts();

  }


  // =====================================================
  // LOAD CONTACTS
  // =====================================================

  loadContacts(): void {

    this.loading = true;

    this.errorMessage = '';

    this.contactQueryService
      .getContacts(
        this.currentPage,
        this.pageSize
      )
      .subscribe({

        next: (response: ContactResponse) => {

          console.log(
            'Contact GET API Response:',
            response
          );


          // =================================================
          // MAP API RESPONSE
          // =================================================

          this.queries = response.data.map(
            (contact: Contact): ContactQuery => {

              return {

                id: contact.id ?? 0,

                name: contact.fullname ?? '',

                email: contact.email ?? '',

                // Phone is not currently available
                // from your Contact GET API.
                phone: '9876543210',

                subject: contact.subject ?? '',

                message: contact.message ?? '',

                createdAt: contact.createdAt ?? '',

                // Status is not currently available
                // from your Contact GET API.
                status: 'New'

              };

            }
          );


          // =================================================
          // PAGINATION RESPONSE
          // =================================================

          this.totalRecords =
            response.totalRecords ?? 0;

          this.totalPages =
            response.totalPages ?? 0;

          this.hasPreviousPage =
            response.hasPreviousPage ?? false;

          this.hasNextPage =
            response.hasNextPage ?? false;


          // Make sure current page is valid
          if (
            this.totalPages > 0 &&
            this.currentPage > this.totalPages
          ) {

            this.currentPage = this.totalPages;

            this.loadContacts();

            return;

          }


          this.loading = false;

        },


        error: (error: any) => {

          console.error(
            'Error loading contact queries:',
            error
          );

          this.errorMessage =
            'Unable to load contact queries. Please try again.';

          this.loading = false;

        }

      });

  }


  // =====================================================
  // FILTERED QUERIES
  // =====================================================

  get filteredQueries(): ContactQuery[] {

    const search =
      this.searchText
        .toLowerCase()
        .trim();


    return this.queries.filter(
      (query: ContactQuery) => {

        const matchesSearch =
          !search ||

          query.name
            .toLowerCase()
            .includes(search) ||

          query.email
            .toLowerCase()
            .includes(search) ||

          query.subject
            .toLowerCase()
            .includes(search) ||

          query.phone
            .includes(search);


        const matchesStatus =
          this.selectedStatus === 'All' ||

          query.status ===
            this.selectedStatus;


        return (
          matchesSearch &&
          matchesStatus
        );

      }
    );

  }


  // =====================================================
  // TOTAL QUERIES
  // =====================================================

  get totalQueries(): number {

    return this.totalRecords;

  }


  // =====================================================
  // NEW QUERIES
  // =====================================================

  get newQueries(): number {

    /*
     * Your current Contact API does not return status.
     * Therefore every loaded contact is currently treated
     * as New.
     *
     * Once status comes from API, this should be changed.
     */

    return this.queries.filter(
      query => query.status === 'New'
    ).length;

  }


  // =====================================================
  // READ QUERIES
  // =====================================================

  get readQueries(): number {

    return this.queries.filter(
      query => query.status === 'Read'
    ).length;

  }


  // =====================================================
  // REPLIED QUERIES
  // =====================================================

  get repliedQueries(): number {

    return this.queries.filter(
      query => query.status === 'Replied'
    ).length;

  }


  // =====================================================
  // PAGE NUMBERS
  // =====================================================

  get pageNumbers(): number[] {

    if (this.totalPages <= 0) {

      return [];

    }

    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );

  }


  // =====================================================
  // GO TO PAGE
  // =====================================================

  goToPage(page: number): void {

    if (
      page < 1 ||
      page > this.totalPages ||
      page === this.currentPage ||
      this.loading
    ) {

      return;

    }


    this.currentPage = page;

    this.loadContacts();

    // Scroll back to top of query card
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }


  // =====================================================
  // NEXT PAGE
  // =====================================================

  nextPage(): void {

    if (
      !this.hasNextPage ||
      this.loading
    ) {

      return;

    }


    this.currentPage++;

    this.loadContacts();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }


  // =====================================================
  // PREVIOUS PAGE
  // =====================================================

  previousPage(): void {

    if (
      !this.hasPreviousPage ||
      this.loading
    ) {

      return;

    }


    this.currentPage--;

    this.loadContacts();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  }


  // =====================================================
  // FIRST PAGE
  // =====================================================

  firstPage(): void {

    if (
      this.currentPage === 1 ||
      this.loading
    ) {

      return;

    }


    this.currentPage = 1;

    this.loadContacts();

  }


  // =====================================================
  // LAST PAGE
  // =====================================================

  lastPage(): void {

    if (
      this.currentPage === this.totalPages ||
      this.loading
    ) {

      return;

    }


    this.currentPage = this.totalPages;

    this.loadContacts();

  }


  // =====================================================
  // VIEW QUERY
  // =====================================================

  viewQuery(query: ContactQuery): void {

    this.selectedQuery = query;


    // Automatically mark New as Read
    // This is currently local only because
    // your API has no status update endpoint.

    if (query.status === 'New') {

      query.status = 'Read';

    }

  }


  // =====================================================
  // CLOSE QUERY
  // =====================================================

  closeQuery(): void {

    this.selectedQuery = null;

  }


  // =====================================================
  // MARK AS READ
  // =====================================================

  markAsRead(query: ContactQuery): void {

    query.status = 'Read';

  }


  // =====================================================
  // MARK AS REPLIED
  // =====================================================

  markAsReplied(query: ContactQuery): void {

    query.status = 'Replied';

  }


  // =====================================================
  // DELETE QUERY
  // =====================================================

  deleteQuery(query: ContactQuery): void {

    const confirmed = confirm(
      `Are you sure you want to delete this query from ${query.name}?`
    );


    if (!confirmed) {

      return;

    }


    /*
     * Currently removing only from the frontend.
     *
     * Your ContactQueryService does not have a DELETE API.
     */

    this.queries =
      this.queries.filter(
        item => item.id !== query.id
      );


    this.totalRecords =
      Math.max(
        0,
        this.totalRecords - 1
      );


    if (
      this.selectedQuery?.id === query.id
    ) {

      this.closeQuery();

    }


    // If current page becomes empty,
    // move to previous page.

    if (
      this.queries.length === 0 &&
      this.currentPage > 1
    ) {

      this.currentPage--;

      this.loadContacts();

    }

  }


  // =====================================================
  // REPLY TO QUERY
  // =====================================================

  replyToQuery(query: ContactQuery): void {

    window.location.href =
      `mailto:${query.email}?subject=${encodeURIComponent(
        `Re: ${query.subject}`
      )}`;

  }


  // =====================================================
  // GET INITIALS
  // =====================================================

  getInitials(name: string): string {

    if (!name) {

      return '?';

    }


    return name
      .trim()
      .split(/\s+/)
      .map(
        word => word.charAt(0)
      )
      .slice(0, 2)
      .join('')
      .toUpperCase();

  }


  // =====================================================
  // FORMAT DATE
  // =====================================================

  formatDate(date: string): string {

    if (!date) {

      return '';

    }


    const parsedDate =
      new Date(date);


    if (isNaN(parsedDate.getTime())) {

      return '';

    }


    return parsedDate.toLocaleDateString(
      'en-IN',
      {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }
    );

  }


  // =====================================================
  // FORMAT TIME
  // =====================================================

  formatTime(date: string): string {

    if (!date) {

      return '';

    }


    const parsedDate =
      new Date(date);


    if (isNaN(parsedDate.getTime())) {

      return '';

    }


    return parsedDate.toLocaleTimeString(
      'en-IN',
      {
        hour: '2-digit',
        minute: '2-digit'
      }
    );

  }


  // =====================================================
  // TRACK BY
  // =====================================================

  trackByQueryId(
    index: number,
    query: ContactQuery
  ): number {

    return query.id;

  }

}