import { makeAutoObservable } from 'mobx';
import agent from '../api/agent';
import { CustomerScoreInput } from './../models/customer';

export default class CustomerScoreStore {
   submitting: boolean = false;

   constructor() {
      makeAutoObservable(this);
   }

   setSubmitting = (state: boolean) => this.submitting = state;

   createScore = async (score: CustomerScoreInput) => {
      try {
         this.setSubmitting(true);
         await agent.CustomerScore.create(score);
      } catch (error) {
         this.setSubmitting(false);
         throw error;
      }
   }
}