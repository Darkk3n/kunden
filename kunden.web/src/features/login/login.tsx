import { ErrorMessage, Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import { Button, Header, Label } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenTextInput from "../../app/common/form/KundenTextInput";
import { useStore } from "../../app/stores/store";
import Register from "../register/register";
import './login.css';

const LoginForm = () => {
   const { authStore, modalStore } = useStore();
   const { login } = authStore;

   const validationSchem = Yup.object({
      email: Yup
         .string()
         .email('Correo electronico invalido')
         .required('Usuario es un campo requerido'),
      password: Yup
         .string()
         .min(8, 'La contraseña debe contener al menos 8 caracteres')
         .required('Contraseña es un campo requerido')
   })

   return (
      <Formik
         initialValues={{ email: '', password: '', error: null }}
         onSubmit={(values, { setErrors }) => {
            login(values)
               .catch(error => setErrors({ error: error.response.data }));
         }}
         validationSchema={validationSchem}>
         {({ handleSubmit, isSubmitting, errors }) => (
            <Form className='ui form' onSubmit={handleSubmit}>
               <Header as='h1' textAlign='center' inverted>Kunden - Iniciar Sesión</Header>
               <label>Usuario</label>
               <KundenTextInput name='email' placeholder="Usuario" />
               <label>Contraseña</label>
               <KundenTextInput name='password' placeholder="Contraseña" type='password' />
               <ErrorMessage
                  name='error' render={() => <Label style={{ marginBottom: 15, display: 'flex', justifyContent: 'center' }} basic color='red' content={errors.error} />} />
               <Button id='login-submit' loading={isSubmitting} floated='right' positive type='submit' content='Iniciar Sesión' />
               <Button onClick={() => modalStore.openModal(<Register />)} floated='left' content='Registrarse' />
            </Form>
         )}
      </Formik>
   )
}

export default observer(LoginForm);