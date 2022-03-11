import { Grid } from "semantic-ui-react";
import HeaderComponent from "./Header";
import MenuComponent from "./MenuComponent";

const DashboardComponenet = () => {
   return (
      <>
         <HeaderComponent />
         <Grid>
            <Grid.Column width='2'>
               <MenuComponent />
            </Grid.Column>
            <Grid.Column width='14'>
               {/* ContentComponent */}
            </Grid.Column>
         </Grid>
      </>
   )
}

export default DashboardComponenet;