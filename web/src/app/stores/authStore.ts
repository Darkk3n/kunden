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
         // API only returns the token
         //If we intend to create a button like a profile 
         //API needs to return something additional
         this.setLoading(false);
         history.push('/dashboard')
         store.modalStore.closeModal();
      } catch (error) {
         this.setLoading(false);
         throw error;
      }
   }

   logout = async () => {
      store.commonStore.setToken(null);
      window.localStorage.removeItem('jwt');
      this.user = null;
      history.push('/');
   }

   register = async (registerUser: RegisterUser) => {
      this.setLoading(true);
      try {
         await agent.Authentication.create(registerUser);
         this.setLoading(false);
         history.push('/dashboard');
         store.modalStore.closeModal();
      } catch (error) {
         this.setLoading(false);
         throw error;
      }
   }

   setLoading = (state: boolean) => {
      this.loading = state;
   }
}