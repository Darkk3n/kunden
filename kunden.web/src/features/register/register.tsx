import { format } from "date-fns";
import { Formik } from "formik";
import { observer } from "mobx-react-lite";
import { Link, useHistory } from "react-router-dom";
import { Button, Container, Form, Grid, Header, Segment } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenDateInput from "../../app/common/form/KundenDateInput";
import KundenSelectInput from "../../app/common/form/KundenSelectInput";
import KundenTextInput from "../../app/common/form/KundenTextInput";
import { RegisterUser } from "../../app/models/registerUser";
import { useStore } from "../../app/stores/store";

const RegisterComponent = () => {
   const { authStore } = useStore();
   const history = useHistory();

   const sexOptions = [
      { key: 'H', value: 1, text: 'Hombre' },
      { key: 'M', value: 2, text: 'Mujer' }
   ]

   const validations = Yup.object().shape({
      firstName: Yup
         .string()
         .required('Nombre es un campo requerido'),
      lastName: Yup
         .string()
         .required('Apellidos es un campo requerido'),
      email: Yup
         .string()
         .email('Correo electronico invalido')
         .required('Correo electronico es un campo requerido'),
      password: Yup
         .string()
         .min(8, 'La contraseña debe contener al menos 8 caracteres')
         .required('La contraseña es requerida'),
      confirmPassword: Yup.string()
         .min(8, 'La contraseña debe contener al menos 8 caracteres')
         .oneOf([Yup.ref('password'), null], "Las contraseñas no coinciden")
         .required('Confirme la contraseña'),
      bornDate: Yup
         .date()
         .required('Fecha de nacimiento es un campo requerido').nullable(),
      sex: Yup
         .number()
         .required('Sexo es un campo requerido')
   })
   const initialValue: RegisterUser = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      bornDate: null,
      sex: 0
   }
   const submit = (registration: RegisterUser) => {
      let newUser: RegisterUser = {
         firstName: registration.firstName,
         lastName: registration.lastName,
         email: registration.email,
         password: registration.password,
         bornDate: new Date(format(registration.bornDate!, 'MM/dd/yyyy')),
         sex: registration.sex
      }
      authStore.register(newUser);
   }

   return <div className="container">
      <Container style={{ marginTop: '7em' }} >
         <Segment clearing>
            <Grid centered columns={2}>
               <Formik
                  enableReinitialize
                  initialValues={initialValue}
                  validationSchema={validations}
                  onSubmit={(values) => submit(values)}>
                  {({ handleSubmit, errors }) => (
                     <Form className='ui form' onSubmit={handleSubmit}>
                        <Header size="large">Registro</Header>
                        <KundenTextInput placeholder='Nombre(s)' name='firstName' />
                        <KundenTextInput placeholder='Apellidos' name='lastName' />
                        <KundenTextInput placeholder='Email' name='email' />
                        <KundenTextInput type='password' placeholder='Contraseña' name='password' />
                        <KundenTextInput type='password' placeholder='Confirmar Contraseña' name='confirmPassword' />
                        <KundenDateInput name='bornDate' placeholderText='Fecha de nacimiento' dateFormat="dd/MM/yyyy" />
                        <KundenSelectInput placeholder="Sexo" options={sexOptions} name='sex' />
                        <Button floated='right' positive type='submit' content='Registrar' />
                        <Button as={Link} to='/' floated='left' negative type='button' content='Cancelar' />
                     </Form>
                  )}
               </Formik>
            </Grid>
         </Segment>
      </Container>
   </div>
}

export default observer(RegisterComponent);