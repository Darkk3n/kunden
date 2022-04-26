import { makeAutoObservable, runInAction } from 'mobx';
import agent from '../api/agent';
import { Customer } from '../models/customer';

export default class CustomerStore {
   loading: boolean = false;
   submitting: boolean = false;
   customers: Customer[] = [];
   searchedCustomers: Customer[] = [];
   selectedCustomer: Customer | undefined = undefined;

   constructor() {
      makeAutoObservable(this);
   }

   setLoading = (state: boolean) => this.loading = state;

   setSubmitting = (state: boolean) => this.submitting = state;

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

   loadCustomer = async (irn: string, editMode?: boolean) => {
      this.setLoading(true);
      try {
         let customer = await agent.Customers.details(irn);
         console.log(customer)
         if (!editMode)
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

   private getCustomer(irn: string) {
      return this.customers.find(c => c.irn = irn);
   }

   private searchParams(keywords: string[]) {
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

   createCustomer = async (customer: Customer) => {
      try {
         this.setSubmitting(true);
         customer!.bornDate = new Date(customer!.bornDate!);
         await agent.Customers.create(customer);
         runInAction(() => {
            // this.setCustomer(customer);
            this.setSubmitting(false);
         })
      } catch (error) {
         this.setSubmitting(false);
         throw error;
      }
   }

   updateCustomer = async (customer: Customer) => {
      try {
         this.setSubmitting(true);
         customer!.bornDate = new Date(customer!.bornDate!);
         await agent.Customers.update(customer.irn, customer);
         runInAction(() => {
            this.getAllCustomers();
            // this.customers = this.customers.filter(c => c.irn !== customer.irn);
            // this.customers.push(customer);
            this.setSubmitting(false);
         })
      } catch (error) {
         this.setSubmitting(false);
         throw error;
      }
   }
}