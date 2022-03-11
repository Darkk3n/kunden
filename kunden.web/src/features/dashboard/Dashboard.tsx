import { Grid } from "semantic-ui-react";
import MenuComponent from "./MenuComponent";

const DashboardComponenet = () => {
   return (
      <Grid>
         <Grid.Column width='2'>
            <MenuComponent />
         </Grid.Column>
         <Grid.Column width='14'>
            {/* ContentComponent */}
         </Grid.Column>
      </Grid>
   )
}

export default DashboardComponenet;