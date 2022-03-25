import { observer } from "mobx-react-lite";
import React from "react";
import { Header } from "semantic-ui-react";
import { useStore } from "../../app/stores/store";
import CustomerDetails from "./customerDetails";

const Customers = () => {
   const { customerStore } = useStore();
   const { customerList } = customerStore;
   return (
      <Header color="red">
         {customerList.map(c => (<CustomerDetails key={c.IRN} c={c} />))}
      </Header>
   )
}

export default observer(Customers);