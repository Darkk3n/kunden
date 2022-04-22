import { observer } from "mobx-react-lite";
import React from "react";
import { Container, Segment } from "semantic-ui-react";
import Login from "../login/login";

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