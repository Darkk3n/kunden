import { ChangeEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Container, Form, Grid, Header, Segment } from "semantic-ui-react";
import './login.css';

const LoginForm = () => {
   const initialState = {
      userName: '',
      password: '',
   };
   const [loginData, setLoginData] = useState(initialState);

   const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setLoginData({ ...loginData, [name]: value });
   }

   return <div className="segment">
      <Container style={{ marginTop: '15em' }}>
         <Segment clearing >
            <Header as='h1' textAlign='center'>Kunden</Header>
            <Header as='h2' textAlign='center'>Login or Register</Header>
            <br />
            <Grid centered columns={4}>
               <Form>
                  <Form.Input placeholder='User Name' value={loginData.userName} name='userName' onChange={handleInputChange} />
                  <Form.Input type='password' placeholder='Password' value={loginData.password} name='password' onChange={handleInputChange} />
                  <Button floated='right' positive type='submit' content='Login' />
                  <Button as={Link} to='/register' floated='left' type='button' content='Register' />
               </Form>
            </Grid>
         </Segment>
      </Container>
   </div>
}

export default LoginForm;