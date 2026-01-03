import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Branch, Product, CollectionData, DisbursementData, AccountSummary, CustomerSummary } from '../models/dashboard.models';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private http: HttpClient) { }

  getBranches(): Observable<Branch[]> {
    return this.http.get<Branch[]>('assets/data/branch-details.json');
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>('assets/data/product-details.json');
  }

  getCollectionData(): Observable<{ message: string; result: CollectionData[] }> {
    return this.http.get<{ message: string; result: CollectionData[] }>('assets/data/collection-data.json');
  }

  getDisbursementData(): Observable<{ message: string; result: DisbursementData[] }> {
    return this.http.get<{ message: string; result: DisbursementData[] }>('assets/data/disbursement-data.json');
  }

  getAccountSummary(): Observable<{ message: string; result: AccountSummary[] }> {
    return this.http.get<{ message: string; result: AccountSummary[] }>('assets/data/account-summary.json');
  }

  getCustomerSummary(): Observable<{ message: string; result: CustomerSummary[] }> {
    return this.http.get<{ message: string; result: CustomerSummary[] }>('assets/data/customer-summary.json');
  }
}