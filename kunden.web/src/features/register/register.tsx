import { ChangeEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Container, Form, Grid, Header, Segment } from "semantic-ui-react";

const RegisterComponent = () => {
   const initialState = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      bornDate: '',
      sex: ''
   };
   const [registerData, setRegisterData] = useState(initialState);

   const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setRegisterData({ ...registerData, [name]: value });
   }

   const sexOptions = [
      { key: 'H', value: 'H', text: 'Hombre' },
      { key: 'M', value: 'M', text: 'Mujer' }
   ]

   return <div className="container">
      <Container style={{ marginTop: '7em' }} >
         <Segment clearing>
            <Grid centered columns={2}>
               <Form>
                  <Header size="large">Registro</Header>
                  <Form.Input placeholder='Nombre(s)' value={registerData.firstName} name='firstName' onChange={handleInputChange} />
                  <Form.Input placeholder='Apellidos' value={registerData.lastName} name='lastName' onChange={handleInputChange} />
                  <Form.Input placeholder='Email' value={registerData.email} name='email' onChange={handleInputChange} />
                  <Form.Input type='password' placeholder='Contraseña' value={registerData.password} name='password' onChange={handleInputChange} />
                  <Form.Input type='password' placeholder='Confirmar Contraseña' value={registerData.confirmPassword} name='confirmPassword' onChange={handleInputChange} />
                  <Form.Input type="date" placeholder='Fecha de Nacimiento' value={registerData.bornDate} name='bornDate' onChange={handleInputChange} />
                  <Form.Dropdown selection placeholder="Sexo" fluid options={sexOptions} className='dropdown' />
                  <Button floated='right' positive type='submit' content='Registrar' />
                  <Button as={Link} to='/' floated='left' negative type='button' content='Cancelar' />
               </Form>
            </Grid>
         </Segment>
      </Container>
   </div>
}

export default RegisterComponent;