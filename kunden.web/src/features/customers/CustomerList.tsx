import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import * as MdIcons from 'react-icons/md';
import { NavLink } from "react-router-dom";
import { Button, Header } from "semantic-ui-react";
import Loading from "../../app/layout/Loading";
import { useStore } from "../../app/stores/store";
import CustomerComponent from "./CustomerComponent/CustomerComponent";
import CustomerFilter from "./CustomerFilter";
import './CustomerList.css';

const CustomerList = () => {
   const { customerStore } = useStore();
   const { getAllCustomers, customers, loading } = customerStore;

   useEffect(() => {
      if (customers.length === 0) {
         getAllCustomers();
      }
   }, [customers.length, getAllCustomers])

   if (loading) return <Loading content='Cargando lista de clientes...' />
   return (
      <div className="container">
         <Header className="customer-title" textAlign="left" as='h1' content='Clientes' />
         <div className='customer-header'>
            <Button className="new-button" as={NavLink} to='/createCustomer'
               content=' Nuevo'
               icon={<MdIcons.MdPersonAdd size={17} style={{ verticalAlign: 'bottom' }} />} />
            <CustomerFilter />
         </div>
         <div className='list-container'>
            {customers.map(c => (<CustomerComponent key={c.irn} c={c} />))}
         </div >
      </div>
   )
}

export default observer(CustomerList);