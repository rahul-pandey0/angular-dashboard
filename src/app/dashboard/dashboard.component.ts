import { Component, OnInit, ViewChild } from '@angular/core';
import { Chart, ChartConfiguration, ChartData, ChartEvent, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { DashboardService } from '../services/dashboard.service';
import { Branch, Product, CollectionData, DisbursementData, AccountSummary, CustomerSummary } from '../models/dashboard.models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;

  // Data properties
  branches: Branch[] = [];
  products: Product[] = [];
  collectionData: CollectionData[] = [];
  disbursementData: DisbursementData[] = [];
  accountSummary: AccountSummary[] = [];
  customerSummary: CustomerSummary[] = [];

  // Filter properties
  selectedBranch: number | null = null;
  selectedProduct: number | null = null;

  // Chart data
  collectionChartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  };

  disbursementChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: []
  };

  accountChartData: ChartData<'pie'> = {
    labels: [],
    datasets: []
  };

  customerChartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  };

  // Chart options
  public chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      }
    }
  };

  public chartType: ChartType = 'bar';

  constructor(private dashboardService: DashboardService) {
    Chart.register();
  }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    // Load branches
    this.dashboardService.getBranches().subscribe(data => {
      this.branches = data;
    });

    // Load products
    this.dashboardService.getProducts().subscribe(data => {
      this.products = data;
    });

    // Load collection data
    this.dashboardService.getCollectionData().subscribe(response => {
      this.collectionData = response.result;
      this.updateCollectionChart();
    });

    // Load disbursement data
    this.dashboardService.getDisbursementData().subscribe(response => {
      this.disbursementData = response.result;
      this.updateDisbursementChart();
    });

    // Load account summary
    this.dashboardService.getAccountSummary().subscribe(response => {
      this.accountSummary = response.result;
      this.updateAccountChart();
    });

    // Load customer summary
    this.dashboardService.getCustomerSummary().subscribe(response => {
      this.customerSummary = response.result;
      this.updateCustomerChart();
    });
  }

  updateCollectionChart(): void {
    const filteredData = this.getFilteredCollectionData();
    
    this.collectionChartData = {
      labels: filteredData.map(item => item.branch_name),
      datasets: [
        {
          label: 'Collected',
          data: filteredData.map(item => item.total_collected_for_month),
          backgroundColor: 'rgba(54, 162, 235, 0.8)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        },
        {
          label: 'Not Collected',
          data: filteredData.map(item => item.not_collected_for_month),
          backgroundColor: 'rgba(255, 99, 132, 0.8)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1
        },
        {
          label: 'Overdue',
          data: filteredData.map(item => item.total_overdue),
          backgroundColor: 'rgba(255, 206, 86, 0.8)',
          borderColor: 'rgba(255, 206, 86, 1)',
          borderWidth: 1
        }
      ]
    };
  }

  updateDisbursementChart(): void {
    const filteredData = this.getFilteredDisbursementData();
    
    this.disbursementChartData = {
      labels: filteredData.map(item => item.branch_name),
      datasets: [
        {
          data: filteredData.map(item => item.cumulative_disbursement),
          backgroundColor: [
            '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
            '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0', '#FF6384'
          ],
          borderWidth: 1
        }
      ]
    };
  }

  updateAccountChart(): void {
    const filteredData = this.getFilteredAccountData();
    
    this.accountChartData = {
      labels: filteredData.map(item => item.product_class),
      datasets: [
        {
          data: filteredData.map(item => item.total_current_balance),
          backgroundColor: [
            '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
            '#FF9F40', '#FF6384', '#C9CBCF'
          ],
          borderWidth: 1
        }
      ]
    };
  }

  updateCustomerChart(): void {
    this.customerChartData = {
      labels: this.customerSummary.map(item => item.customer_category),
      datasets: [
        {
          label: 'Male',
          data: this.customerSummary.map(item => item.male),
          backgroundColor: 'rgba(54, 162, 235, 0.8)',
          borderColor: 'rgba(54, 162, 235, 1)',
          borderWidth: 1
        },
        {
          label: 'Female',
          data: this.customerSummary.map(item => item.female),
          backgroundColor: 'rgba(255, 99, 132, 0.8)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1
        },
        {
          label: 'Others',
          data: this.customerSummary.map(item => item.others),
          backgroundColor: 'rgba(255, 206, 86, 0.8)',
          borderColor: 'rgba(255, 206, 86, 1)',
          borderWidth: 1
        }
      ]
    };
  }

  getFilteredCollectionData(): CollectionData[] {
    let filtered = [...this.collectionData];
    
    if (this.selectedBranch) {
      filtered = filtered.filter(item => item.branch_id === this.selectedBranch);
    }
    
    return filtered;
  }

  getFilteredDisbursementData(): DisbursementData[] {
    let filtered = [...this.disbursementData];
    
    if (this.selectedBranch) {
      filtered = filtered.filter(item => item.branch_id === this.selectedBranch);
    }
    
    return filtered;
  }

  getFilteredAccountData(): AccountSummary[] {
    let filtered = [...this.accountSummary];
    
    if (this.selectedProduct) {
      const selectedProductName = this.products.find(p => p.id === this.selectedProduct)?.name || '';
      // Extract the product code from the selected product name (e.g., "1006001" from "1006001 Business Loan - Capital")
      const productCode = selectedProductName.split(' ')[0];
      filtered = filtered.filter(item => item.code === productCode);
    }
    
    return filtered;
  }

  onBranchChange(): void {
    this.updateCollectionChart();
    this.updateDisbursementChart();
    this.chart?.update();
  }

  onProductChange(): void {
    this.updateAccountChart();
    this.chart?.update();
  }

  // Event handlers for chart interactions
  public chartClicked({ event, active }: { event?: ChartEvent, active?: {}[] }): void {
    console.log(event, active);
  }

  public chartHovered({ event, active }: { event?: ChartEvent, active?: {}[] }): void {
    console.log(event, active);
  }
}