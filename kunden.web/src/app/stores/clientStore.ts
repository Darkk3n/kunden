import { makeAutoObservable } from 'mobx';
import agent from '../api/agent';
import { Customer } from '../models/customer';

export default class ClientStore {
   loading: boolean = false
   customerRegisty = new Map<string, Customer>();

   constructor() {
      makeAutoObservable(this);
   }

   setLoading = (state: boolean) => this.loading = state;

   getAllClients = async () => {
      this.setLoading(true);
      try {
         const customers = await agent.Customers.getAll();
         customers.forEach(c => this.setClient(c));
         this.setLoading(false);
      } catch (error) {
         throw error;
      }
   }

   private setClient = (customer: Customer) => {
      customer.BornDate = new Date(customer.BornDate!);
      this.customerRegisty.set(customer.IRN, customer);
   }
}