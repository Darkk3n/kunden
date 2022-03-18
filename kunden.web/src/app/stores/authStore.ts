import { makeAutoObservable, runInAction } from "mobx";
import { history } from "../..";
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
         runInAction(() => {
            history.push('/dashboard')
         });
      } catch (error) {
         this.setLoading(false);
         throw error;
      }
   }

   register = async (registerUser: RegisterUser) => {
      this.setLoading(true);
      try {
         await agent.Authentication.create(registerUser);
         this.setLoading(false);
         runInAction(() => {
            history.push('/');
         });
      } catch (error) {
         throw error;
      }
   }

   setLoading = (state: boolean) => {
      this.loading = state;
   }
}