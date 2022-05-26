import { observer } from "mobx-react-lite";
import React, { useEffect } from "react";
import * as MdIcons from 'react-icons/md';
import { NavLink } from "react-router-dom";
import { Button, Header } from "semantic-ui-react";
import Loading from "../../app/layout/Loading";
import { useStore } from "../../app/stores/store";
import CustomerComponent from "./CustomerComponent";
import CustomerFilter from "./CustomerFilter";
import './CustomerList.css';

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
         <Header textAlign="center" as='h1'>Clientes</Header>
         <hr className='rounded' />
         <div className='customer-header'>
            <Button as={NavLink} to='/createCustomer' positive content=' Nuevo' icon={<MdIcons.MdPersonAdd size={17} style={{ verticalAlign: 'bottom' }} />} />
            <CustomerFilter />
         </div>
         <div className='list-container'>
            {customerList.map(c => (<CustomerComponent key={c.irn} c={c} isSearch={false} />))}
         </div >
      </>
   )
}

export default observer(CustomerList);