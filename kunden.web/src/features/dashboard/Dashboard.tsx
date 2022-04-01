import { observer } from "mobx-react-lite";
import { Header } from "semantic-ui-react";

const DashboardComponent = () => {
   return (
      <>
         <Header textAlign='center' as='h1'>Select an Option from the menu</Header>
      </>
   )
}

export default observer(DashboardComponent);