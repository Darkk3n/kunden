import agent from "../api/agent";
import { LoginUser } from './../models/loginUser';

export default class AuthStore {
   loading = false;
   loadingInitial = false;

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

   setLoading = (state: boolean) => {
      this.loading = state;
   }
}

