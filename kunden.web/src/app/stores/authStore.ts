import { makeAutoObservable } from "mobx";
import { history } from "../..";
import agent from "../api/agent";
import { RegisterUser } from "../models/registerUser";
import { LoginUser } from './../models/loginUser';
import { User } from './../models/user';
import { store } from './store';

export default class AuthStore {
   user: User | null = null
   loading = false;
   loadingInitial = false;

   constructor() {
      makeAutoObservable(this);
   }

   get isLoggedIn() {
      return !!this.user;
   }



   login = async (user: LoginUser) => {
      this.setLoading(true);
      try {
         const token = await agent.Authentication.login(user);
         store.commonStore.setToken(token);
         // runInAction(() => this.user = user)
         this.setLoading(false);
         history.push('/dashboard')
         store.modalStore.closeModal();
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
         history.push('/dashboard');
         store.modalStore.closeModal();
      } catch (error) {
         throw error;
      }
   }

   setLoading = (state: boolean) => {
      this.loading = state;
   }
}