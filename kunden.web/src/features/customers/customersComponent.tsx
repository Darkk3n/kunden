import { observer } from "mobx-react-lite";
import React from "react";
import { Header } from "semantic-ui-react";
import { useStore } from "../../app/stores/store";
import CustomerDetails from "./customerDetails";

const Customers = () => {
   const { customerStore } = useStore();
   const { customerList } = customerStore;
   return (
      <div className='list-container'>
         <Header as='h1' textAlign='center'>Clientes</Header>
         {customerList.map(c => (<CustomerDetails key={c.irn} c={c} />))}
      </div >
   )
}

export default observer(Customers);