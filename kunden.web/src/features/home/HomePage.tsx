import { observer } from "mobx-react-lite";
import { Container, Segment } from "semantic-ui-react";
import Login from "../login/login";
import './HomePage.css';

const HomePage = () => {

   return (
      <Segment inverted textAlign='center' vertical className='mainhead'>
         <Container id='login-container'>
            <Login />
         </Container>
      </Segment>
   )
}

export default observer(HomePage);