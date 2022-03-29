import { useEffect } from "react";
import { useStore } from "../../app/stores/store";


const DashboardComponent = () => {
   const { customerStore } = useStore();
   const { getAllClients, customerRegisty } = customerStore;
   useEffect(() => {
      if (customerRegisty.size <= 1) {
         getAllClients();
      }

   }, [customerRegisty.size, getAllClients])
   return (
      <>

      </>
   )
}

export default DashboardComponent;