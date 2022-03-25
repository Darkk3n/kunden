import { createContext, useContext } from "react";
import AuthStore from "./authStore";
import CustomerStore from "./customerStore";

interface Store {
   authStore: AuthStore,
   customerStore: CustomerStore
}

export const store: Store = {
   authStore: new AuthStore(),
   customerStore: new CustomerStore()
}

export const StoreContext = createContext(store);

export function useStore() {
   return useContext(StoreContext);
}