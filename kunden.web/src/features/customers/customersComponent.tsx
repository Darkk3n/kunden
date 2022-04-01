import { observer } from "mobx-react-lite";
import React, { useEffect } from "react";
import { Header } from "semantic-ui-react";
import { useStore } from "../../app/stores/store";
import CustomerDetails from "./customerDetails";

const Customers = () => {
   const { customerStore } = useStore();
   const { customerList } = customerStore;
   const { getAllClients, customers } = customerStore;

   useEffect(() => {
      if (customers.length <= 1) {
         getAllClients();
      }

   }, [customers.length, getAllClients])
   return (
      <>
         <Header as='h1' textAlign='center'>Clientes</Header>
         <div className='list-container'>
            {customerList.map(c => (<CustomerDetails key={c.irn} c={c} isSearch={false} />))}
         </div >
      </>
   )
}

export default observer(Customers);