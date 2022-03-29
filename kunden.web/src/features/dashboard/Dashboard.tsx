import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { Header } from "semantic-ui-react";
import { useStore } from "../../app/stores/store";

const DashboardComponent = () => {
   const { customerStore } = useStore();
   const { getAllClients, customers } = customerStore;

   useEffect(() => {
      if (customers.length <= 1) {
         getAllClients();
      }

   }, [customers.length, getAllClients])
   return (
      <>
         <Header textAlign='center' as='h1'>Select an Option from the menu</Header>
      </>
   )
}

export default observer(DashboardComponent);