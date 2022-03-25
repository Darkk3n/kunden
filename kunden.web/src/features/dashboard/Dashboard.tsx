import { useEffect } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { useStore } from "../../app/stores/store";
import Company from "../company/Company";
import ConfigComponent from "../configuration/ConfigComponent";
import Customers from "../customers/customersComponent";
import Finder from "../finder/Finder";
import Menu from "../Menu/Menu";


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
         <Router>
            <Menu />
            <Switch>
               <Route path='/company' component={Company} />
               <Route path='/clients' component={Customers} />
               <Route path='/search' component={Finder} />
               <Route path='/config' component={ConfigComponent} />
            </Switch>
         </Router>
      </>
   )
}

export default DashboardComponent;