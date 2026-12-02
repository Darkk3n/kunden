import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Loading from "../../app/layout/Loading";
import { useStore } from "../../app/stores/store";

// TODO: this component will be used to show ranking and more information from a certain customer. Route and actual content is not defined yet
const CustomerRanking = () => {
   const { customerStore } = useStore()
   const { selectedCustomer, loadCustomer, loading } = customerStore;
   const { id } = useParams<{ id: string }>();
   useEffect(() => {
      if (id)
         loadCustomer(id)
   }, [id, loadCustomer])

   if (loading) return <Loading />
   return (

      <h1>Customer Details</h1>
   )
}

export default observer(CustomerRanking);