import Select from "react-select";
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

   return (
      <>
         <Select isSearchable options={filterOpts} placeholder='Ordenar por' onChange={(newValue) => handleChange(newValue?.value)} />
      </>
   )
}

export default CustomerFilter;