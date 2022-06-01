import { createContext, useContext } from "react";
import AuthStore from "./authStore";
import CommonStore from "./commonStore";
import CustomerScoreStore from "./customerscorestore";
import CustomerStore from "./customerStore";
import ModalStore from "./modalStore";

interface Store {
   authStore: AuthStore,
   customerStore: CustomerStore,
   modalStore: ModalStore,
   commonStore: CommonStore,
   customerScoreStore: CustomerScoreStore
}

export const store: Store = {
   authStore: new AuthStore(),
   customerStore: new CustomerStore(),
   modalStore: new ModalStore(),
   commonStore: new CommonStore(),
   customerScoreStore: new CustomerScoreStore()
}

export const StoreContext = createContext(store);

export function useStore() {
   return useContext(StoreContext);
}