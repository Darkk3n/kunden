import { observer } from "mobx-react-lite";
import React, { useState } from "react";
import { Header } from 'semantic-ui-react';
import { Customer } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";
import CustomerDetails from "../customers/customerDetails";

const Finder = () => {
   const [query, setQuery] = useState('');
   const [customers, setCustomers] = useState<Customer[]>([]);
   const { customerStore } = useStore();
   const { search, searchedCustomers } = customerStore;

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(e.target.value)
   }
   const handleClick = () => {
      search(query.split(' '));
      setCustomers(searchedCustomers);
   }

   return (
      <div className='search-container'>
         <Header as='h1'>Buscador de clientes</Header>
         <input type='text' id='search' placeholder='Buscar...' onChange={e => handleChange(e)}></input>
         <br />
         <button type='submit' onClick={handleClick} className='myButton'>Enviar</button>
         {
            customers.map(c => (<CustomerDetails key={c.irn} c={c} />))
         }
      </div>
   )
}

export default observer(Finder);