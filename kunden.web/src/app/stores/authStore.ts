import { makeAutoObservable } from "mobx";
import agent from "../api/agent";
import { RegisterUser } from "../models/registerUser";
import { LoginUser } from './../models/loginUser';

export default class AuthStore {
   loading = false;
   loadingInitial = false;

   constructor() {
      makeAutoObservable(this);
   }

   login = async (user: LoginUser) => {
      this.setLoading(true);
      try {
         await agent.Authentication.login(user);
         this.setLoading(false);
      } catch (error) {
         console.log(error);
         this.setLoading(false);
      }
   }

   register = async (registerUser: RegisterUser) => {
      this.setLoading(true);
      try {
         await agent.Authentication.create(registerUser);
         this.setLoading(false);
      } catch (error) {
         console.log(error)
         this.setLoading(false);
      }
   }

   setLoading = (state: boolean) => {
      this.loading = state;
   }
}