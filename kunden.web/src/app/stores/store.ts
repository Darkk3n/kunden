import { createContext, useContext } from "react";
import AuthStore from "./authStore";
import CommonStore from "./commonStore";
import CustomerStore from "./customerStore";
import ModalStore from "./modalStore";

interface Store {
   authStore: AuthStore,
   customerStore: CustomerStore,
   modalStore: ModalStore,
   commonStore: CommonStore
}

export const store: Store = {
   authStore: new AuthStore(),
   customerStore: new CustomerStore(),
   modalStore: new ModalStore(),
   commonStore: new CommonStore()
}

export const StoreContext = createContext(store);

export function useStore() {
   return useContext(StoreContext);
}