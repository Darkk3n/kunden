import { observer } from "mobx-react-lite";
import { ChangeEvent, SyntheticEvent, useState } from "react";
import { Link, useHistory } from "react-router-dom";
import { Button, Container, DropdownProps, Form, Grid, Header, Segment } from "semantic-ui-react";
import { RegisterUser } from "../../app/models/registerUser";
import { useStore } from "../../app/stores/store";

const RegisterComponent = () => {
   const defaultDate = new Date('2000-01-01');
   const registerUser = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      bornDate: new Date(defaultDate),
      sex: 0
   };
   const [registerData, setRegisterData] = useState(registerUser);
   const [registerError, setRegisterError] = useState({
      valid: true,
      message: ''
   })
   const { authStore } = useStore();
   const history = useHistory();

   const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setRegisterData({ ...registerData, [name]: value });
   }

   const handleSelectChange = (e: SyntheticEvent<HTMLElement>, { value }: DropdownProps) => {
      registerData.sex = value as number;
   }

   const sexOptions = [
      { key: 'H', value: 1, text: 'Hombre' },
      { key: 'M', value: 2, text: 'Mujer' }
   ]

   const handleSubmit = () => {
      //Front-end validations
      const res = validFields();
      if (!res)
         return;

      let newUser: RegisterUser = {
         firstName: registerData.firstName,
         lastName: registerData.lastName,
         email: registerData.email,
         password: registerData.password,
         bornDate: registerData.bornDate,
         sex: registerData.sex
      }
      authStore.register(newUser)
         // .then(r => history.push('/'))
         .catch(err => console.log(err));
   }

   const validFields = (): boolean => {
      const mailFormat = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
      if (registerData.firstName === '') {
         setRegisterError({ valid: false, message: 'Nombre es un campo requerido' })
         return false;
      }
      if (registerData.lastName === '') {
         setRegisterError({ valid: false, message: 'Apellidos es un campo requerido' })
         return false;
      }
      if (registerData.email === '') {
         setRegisterError({ valid: false, message: 'Email es un campo requerido' })
         return false;
      }
      if (registerData.password === '') {
         setRegisterError({ valid: false, message: 'Contraseña es un campo requerido' })
         return false;
      }
      if (registerData.confirmPassword === '') {
         setRegisterError({ valid: false, message: 'Confirme la contraseña' })
         return false;
      }
      if (registerData.sex === 0) {
         setRegisterError({ valid: false, message: 'Sexo es un campo requerido' })
         return false;
      }
      if (registerData.password !== registerData.confirmPassword) {
         setRegisterError({ valid: false, message: 'Las contraseñas no coinciden' })
         return false;
      }
      if (!registerData.email.toLowerCase().match(mailFormat)) {
         setRegisterError({ valid: false, message: 'El correo electrónico esta en formato incorrecto.' })
         return false;
      }
      console.log(`Born Date: ${registerData.bornDate}`);
      const bornDateStr = registerData.bornDate;
      console.log(`Default Date Str: ${defaultDate}`)
      if (bornDateStr === defaultDate) {
         setRegisterError({ valid: false, message: 'Fecha de Nacimiento es un campo requerido' })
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
                  <Form.Dropdown selection placeholder="Sexo" fluid options={sexOptions} className='dropdown' onChange={handleSelectChange} />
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

export default observer(RegisterComponent);