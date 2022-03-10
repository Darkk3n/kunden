import { ChangeEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Container, Form, Grid, Header, Segment } from "semantic-ui-react";

const RegisterComponent = () => {
   const registerUser = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      bornDate: '',
      sex: ''
   };
   const [registerData, setRegisterData] = useState(registerUser);
   const [registerError, setRegisterError] = useState({
      valid: true,
      message: ''
   })

   const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setRegisterData({ ...registerData, [name]: value });
   }

   const sexOptions = [
      { key: 'H', value: 'H', text: 'Hombre' },
      { key: 'M', value: 'M', text: 'Mujer' }
   ]

   const handleSubmit = () => {
      //Front-end validations
      const res = validFields();
      if (!res)
         return;
   }

   const validFields = (): boolean => {
      const mailFormat = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
      if (registerData.password !== registerData.confirmPassword) {
         setRegisterError({ valid: false, message: 'Las contraseñas no coinciden' })
         return false;
      }
      if (!registerData.email.toLowerCase().match(mailFormat)) {
         console.log(registerData.email);
         setRegisterError({ valid: false, message: 'El correo electrónico esta en formato incorrecto.' })
         return false;
      }

      return true;
   }

   return <div className="container">
      <Container style={{ marginTop: '7em' }} >
         <Segment clearing>
            <Grid centered columns={2}>
               <Form onSubmit={handleSubmit} autoComplete='off'>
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
                  <br />
                  {!registerError.valid && <Header as='h5' content={registerError.message} />}

               </Form>
            </Grid>
         </Segment>
      </Container>
   </div>
}

export default RegisterComponent;