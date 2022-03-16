import { observer } from "mobx-react-lite";
import { ChangeEvent, useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { Button, Container, Form, Grid, Header, Segment } from "semantic-ui-react";
import { LoginUser } from "../../app/models/loginUser";
import { useStore } from "../../app/stores/store";
import './login.css';

const LoginForm = () => {
   const history = useHistory();
   const initialState = {
      email: '',
      password: '',
   };
   const [loginData, setLoginData] = useState(initialState);
   const { authStore } = useStore();
   const { login, loading } = authStore;

   const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setLoginData({ ...loginData, [name]: value });
   }


   const handleSubmit = () => {
      let loginD: LoginUser = {
         ...loginData
      };
      login(loginD)
         .then(() => history.push('/dashboard'))
      // .catch(()=);
   }

   return <div className="segment">
      <Container style={{ marginTop: '15em' }}>
         <Segment clearing >
            <Header as='h1' textAlign='center'>Kunden</Header>
            <Header as='h2' textAlign='center'>Registrar o Iniciar Sesión</Header>
            <br />
            <Grid centered columns={4}>
               <Form onSubmit={handleSubmit}>
                  <Form.Input placeholder='Usuario' value={loginData.email} name='email' onChange={handleInputChange} />
                  <Form.Input type='password' placeholder='Contraseña' value={loginData.password} name='password' onChange={handleInputChange} />
                  <Button loading={loading} floated='right' positive type='submit' content='Iniciar Sesión' />
                  <Button as={Link} to='/register' floated='left' type='button' content='Registrar' />
               </Form>
            </Grid>
         </Segment>
      </Container>
   </div>
}

export default observer(LoginForm);