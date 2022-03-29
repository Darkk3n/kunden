import { observer } from "mobx-react-lite";
import React from "react";
import { Button, Container, Header, Segment } from "semantic-ui-react";
import { useStore } from "../../app/stores/store";
import Login from "../login/login";
import Register from "../register/register";

const HomePage = () => {
   const { modalStore } = useStore();
   return (
      <Segment inverted textAlign='center' vertical className='mainhead'>
         <Container>
            <Header as='h1' inverted>
               Kunden
            </Header>
            <>
               <Button onClick={() => modalStore.openModal(<Login />)} size='huge'>
                  Login
               </Button>
               <Button onClick={() => modalStore.openModal(<Register />)} size='huge'>
                  Register
               </Button>
            </>
         </Container>
      </Segment>
   )
}

export default observer(HomePage);