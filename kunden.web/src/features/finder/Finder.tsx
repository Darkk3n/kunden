import { observer } from "mobx-react-lite";
import React, { useState } from "react";
import * as FcIcons from 'react-icons/fc';
import { Header } from 'semantic-ui-react';
import { Customer } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";
import CustomerDetails from "../customers/customerDetails";

const Finder = () => {
   const [query, setQuery] = useState('');
   const [titleVisible, setTitleVisible] = useState(false);
   const [customers, setCustomers] = useState<Customer[]>([]);
   const { customerStore } = useStore();
   const { search, searchedCustomers } = customerStore;

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(e.target.value)
   }
   const handleClick = () => {
      search(query.split(' '));
      setCustomers(searchedCustomers);
      setTitleVisible(true);
   }

   return (
      <>
         <Header textAlign="center" as='h1'>Buscador de clientes</Header>
         <div className='search-header'>
            <input type='text' placeholder='Buscar...' onChange={e => handleChange(e)}></input>
            <button type='submit' onClick={handleClick} className='search-button'><FcIcons.FcSearch size={20} /></button>
         </div>
         {
            titleVisible ?
               <Header textAlign="center" as='h3' content={`Resultados de busqueda: ${customers.length}`} /> : null
         }
         <div className='search-container'>
            {
               customers.map(c => (<CustomerDetails key={c.irn} c={c} isSearch={true} />))
            }
         </div>
      </>
   )
}

export default observer(Finder);