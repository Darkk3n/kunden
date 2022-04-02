import { observer } from "mobx-react-lite";
import React, { useEffect } from "react";
import { Header } from "semantic-ui-react";
import Loading from "../../app/layout/Loading";
import { useStore } from "../../app/stores/store";
import CustomerComponent from "./CustomerComponent";

const CustomerList = () => {
   const { customerStore } = useStore();
   const { customerList } = customerStore;
   const { getAllCustomers, customers, loading } = customerStore;

   useEffect(() => {
      if (customers.length <= 1) {
         getAllCustomers();
      }

   }, [customers.length, getAllCustomers])

   if (loading) return <Loading content='Cargando lista de clientes...' />
   return (
      <>
         <Header as='h1' textAlign='center'>Clientes</Header>
         <div className='list-container'>
            {customerList.map(c => (<CustomerComponent key={c.irn} c={c} isSearch={false} />))}
         </div >
      </>
   )
}

export default observer(CustomerList);