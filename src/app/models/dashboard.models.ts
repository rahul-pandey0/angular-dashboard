export interface Branch {
  id: number;
  code: string;
  name: string;
}

export interface Product {
  id: number;
  name: string;
}

export interface CollectionData {
  branch_id: number;
  branch_name: string;
  due_this_month: number;
  overdue_this_month: number;
  due_today: number;
  due_this_week: number;
  total_collected_for_month: number;
  not_collected_for_month: number;
  collection_percent: number;
  total_overdue: number;
}

export interface DisbursementData {
  branch_id: number;
  branch_name: string;
  previous_date_disbursement: number;
  cumulative_disbursement: number;
  budget: number;
  surplus: number;
  total_portfolio: number;
}

export interface AccountSummary {
  general_ledger_id: number;
  product_class: string;
  total_account: number;
  total_current_balance: number;
  total_debit: number;
  total_repayment: number;
  month_end_closing_balance: number;
  code: string;
  branch_id: number;
}

export interface CustomerSummary {
  customer_category: string;
  male: number;
  female: number;
  others: number;
  total: number;
}