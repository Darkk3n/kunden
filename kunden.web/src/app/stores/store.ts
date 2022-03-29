import { createContext, useContext } from "react";
import AuthStore from "./authStore";
import CustomerStore from "./customerStore";
import ModalStore from "./modalStore";

interface Store {
   authStore: AuthStore,
   customerStore: CustomerStore,
   modalStore: ModalStore
}

export const store: Store = {
   authStore: new AuthStore(),
   customerStore: new CustomerStore(),
   modalStore: new ModalStore()
}

export const StoreContext = createContext(store);

export function useStore() {
   return useContext(StoreContext);
}