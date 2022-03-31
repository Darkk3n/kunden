import { makeAutoObservable } from 'mobx';
import agent from '../api/agent';
import { Customer } from '../models/customer';

export default class CustomerStore {
   loading: boolean = false
   customerRegisty = new Map<string, Customer>();
   customers: Customer[] = [];
   searchedCustomers: Customer[] = [];

   constructor() {
      makeAutoObservable(this);
   }

   setLoading = (state: boolean) => this.loading = state;

   get customerList() {
      return this.customers;
   }

   getAllClients = async () => {
      this.setLoading(true);
      try {
         const customers = await agent.Customers.getAll();
         customers.forEach(c => this.setCustomer(c));
         this.setLoading(false);
      } catch (error) {
         throw error;
      }
   }
   searchParams(keywords: string[]) {
      const params = new URLSearchParams();
      keywords.forEach(p => params.append('searchKeys', p.toLowerCase()));
      return params;
   }

   search = async (keywords: string[]) => {
      this.setLoading(true);
      this.searchedCustomers.length = 0;
      try {
         const foundCustomers = await agent.Customers.search(this.searchParams(keywords));
         foundCustomers.forEach(c => this.setCustomer(c, true));
         this.setLoading(false);

      } catch (error) {
         this.setLoading(false);
         throw error;
      }
   }

   private setCustomer = (customer: Customer, isSearch: boolean = false) => {
      customer.bornDate = new Date(customer.bornDate!);
      if (isSearch)
         this.searchedCustomers.push(customer);
      else
         this.customers.push(customer);
      // this.customerRegisty.set(customer.IRN, customer);
   }
}