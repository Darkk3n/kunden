import { makeAutoObservable } from 'mobx';
import agent from '../api/agent';
import { CustomerRateInput } from '../models/customer';

export default class CustomerRateStore {
   submitting: boolean = false;

   constructor() {
      makeAutoObservable(this);
   }

   setSubmitting = (state: boolean) => this.submitting = state;

   createRate = async (score: CustomerRateInput) => {
      try {
         this.setSubmitting(true);
         await agent.CustomerScore.create(score);
         this.setSubmitting(false);
      } catch (error) {
         this.setSubmitting(false);
         throw error;
      }
   }
}