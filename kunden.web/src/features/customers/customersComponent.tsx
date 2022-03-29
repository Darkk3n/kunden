import { observer } from "mobx-react-lite";
import React from "react";
import { Header } from "semantic-ui-react";
import { useStore } from "../../app/stores/store";
import CustomerDetails from "./customerDetails";

const Customers = () => {
   const { customerStore } = useStore();
   const { customerList } = customerStore;
   return (
      <>
         <Header as='h1' textAlign='center'>Clientes</Header>
         {customerList.map(c => (<CustomerDetails key={c.irn} c={c} />))}
      </>
   )
}

export default observer(Customers);