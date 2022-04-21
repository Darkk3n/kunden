import { observer } from "mobx-react-lite";
import React from "react";
import { Container, Segment } from "semantic-ui-react";
import Login from "../login/login";
import Footer from "./Footer";

const HomePage = () => {

   return (
      <Segment inverted textAlign='center' vertical className='mainhead'>
         <Container className='home-container'>
            <Container id='login-form'>
               <Login />
            </Container>
            <Container className='home-footer'>
               <Footer />
            </Container>
         </Container>
      </Segment>
   )
}

export default observer(HomePage);