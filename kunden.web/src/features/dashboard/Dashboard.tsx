import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Clients from "../clients/Clients";
import Company from "../company/Company";
import ConfigComponent from "../configuration/ConfigComponent";
import Finder from "../finder/Finder";
import Menu from "../Menu/Menu";

const DashboardComponent = () => {
   return (
      <>
         <Router>
            <Menu />
            <Switch>
               <Route path='/company' component={Company} />
               <Route path='/clients' component={Clients} />
               <Route path='/search' component={Finder} />
               <Route path='/config' component={ConfigComponent} />
            </Switch>
         </Router>
      </>
   )
}

export default DashboardComponent;