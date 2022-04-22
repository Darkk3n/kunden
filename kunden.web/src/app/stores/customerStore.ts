import { makeAutoObservable, runInAction } from 'mobx';
import agent from '../api/agent';
import { Customer } from '../models/customer';

export default class CustomerStore {
   loading: boolean = false;
   customers: Customer[] = [];
   searchedCustomers: Customer[] = [];
   selectedCustomer: Customer | undefined = undefined;

   constructor() {
      makeAutoObservable(this);
   }

   setLoading = (state: boolean) => this.loading = state;

   get customerList() {
      return this.customers;
   }

   getAllCustomers = async () => {
      this.setLoading(true);
      try {
         const customers = await agent.Customers.getAll();
         customers.forEach(c => this.setCustomer(c));
         this.setLoading(false);
      } catch (error) {
         throw error;
      }
   }

   loadCustomer = async (irn: string) => {
      this.setLoading(true);
      let customer = this.getCustomer(irn);
      if (customer) {
         this.selectedCustomer = customer;
         return customer;
      }
      else {
         this.setLoading(true);
         try {
            customer = await agent.Customers.details(irn);
            this.setCustomer(customer);
            runInAction(() => {
               this.selectedCustomer = customer;
            });
            this.setLoading(false);
            return customer;
         }
         catch (error) {
            this.setLoading(false);
            throw error;
         }
      }
   }

   private getCustomer(irn: string) {
      return this.customers.find(c => c.irn = irn);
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

   private setCustomer = (customer: Customer | undefined, isSearch: boolean = false) => {
      customer!.bornDate = new Date(customer!.bornDate!);
      isSearch
         ? this.searchedCustomers.push(customer!)
         : this.customers.push(customer!);
   }

   deleteCustomer = async (irn: string) => {
      this.loading = true;
      try {
         await agent.Customers.delete(irn);
         runInAction(() => {
            this.customers = [...this.customers.filter(c => c.irn !== irn)];
            this.loading = false;
         })
      } catch (error) {
         this.loading = false;
         console.log(error)
         throw error;
      }
   }
}