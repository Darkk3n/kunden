import { observer } from "mobx-react-lite";
import React, { useState } from "react";
import { Header } from 'semantic-ui-react';
import Loading from "../../app/layout/Loading";
import { CustomerSearchResult } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";
import CustomerSearchComponent from "./CustomerSearchComponent";
import './Finder.css';
import Searcher from "./Searcher";

const Finder = () => {
   const [query, setQuery] = useState('');
   const [titleVisible, setTitleVisible] = useState(false);
   const [customers, setCustomers] = useState<CustomerSearchResult[]>([]);
   const { customerStore } = useStore();
   const { search, searchedCustomers, loading } = customerStore;

   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(e.target.value)
   }
   const handleClick = () => {
      search(query.split(' '));
      setCustomers(searchedCustomers);
      setTitleVisible(true);
   }

   if (loading) return <Loading content='Buscando clientes...' />

   return (
      <>
         <Header textAlign="center" as='h1'>Buscador de clientes</Header>
         <Searcher searchClick={handleClick} setQuery={handleChange} />
         {
            titleVisible ?
               <Header textAlign="center" as='h3' content={`Resultados de busqueda: ${customers.length}`} /> : null
         }
         <div className='search-container'>
            {
               customers.map(c => (<CustomerSearchComponent key={c.irn} c={c} />))
            }
         </div>
      </>
   )
}

export default observer(Finder);