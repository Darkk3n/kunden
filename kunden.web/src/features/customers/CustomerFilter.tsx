import React, { FormEvent } from "react";
import Select from "react-select";
import { Input } from "semantic-ui-react";
import { useStore } from "../../app/stores/store";

const CustomerFilter = () => {
   const { customerStore } = useStore();
   const { sortCustomers } = customerStore;
   const filterOpts = [
      { value: 'firstName', label: 'Nombre' },
      { value: 'lastName', label: 'Apellido' },
      { value: 'ine', label: 'INE' },
      { value: 'rfc', label: 'RFC' },
      { value: 'curp', label: 'CURP' },
      { value: 'bornDate', label: 'Fecha de Nacimiento' }
   ];
   const handleChange = (value: string | undefined) => {
      sortCustomers(value);
   }
   const handleFilter = (value: string) => {
      console.log(value)
   }

   return (
      <div className='customer-search-bar'>
         <label>Filtrar por: </label>
         <Input placeholder='Filtrar...' onChange={(e: FormEvent<HTMLInputElement>) => handleFilter(e.currentTarget.value)} size='small' />
         <label>Ordenar por:</label>
         <Select isSearchable options={filterOpts} placeholder='Filtro' onChange={(newValue) => handleChange(newValue?.value)} />
      </div>
   )
}

export default CustomerFilter;