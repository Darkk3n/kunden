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
         .required('Campo requerido'),
      password: Yup
         .string()
         .min(8, 'La contraseña debe contener al menos 8 caracteres')
         .required('Campo requerido')
   })

   return (
      <>
         <Formik
            initialValues={{ email: '', password: '', error: null }}
            onSubmit={(values, { setErrors }) => {
               login(values)
                  .catch(error => setErrors({ error: error.response.data }));
            }}
            validationSchema={validationSchem}>
            {({ handleSubmit, isSubmitting, errors }) => (
               <Form id='login-form' className='ui form' onSubmit={handleSubmit}>
                  <Header as='h1' textAlign='center' >Kunden</Header>
                  <label className='field-label'>Usuario</label>
                  <KundenTextInput name='email' placeholder="Usuario" />
                  <label className='field-label'>Contraseña</label>
                  <KundenTextInput name='password' placeholder="Contraseña" type='password' />
                  <ErrorMessage
                     name='error' render={() => <Label style={{ marginBottom: 15, display: 'flex', justifyContent: 'center' }} basic color='red' content={errors.error} />} />
                  <Button inverted id='login-submit' loading={isSubmitting} floated='right' type='submit' content='Iniciar Sesión' fluid />
                  <Button id='register-button' positive onClick={() => modalStore.openModal(<Register />)} floated='left' content='Registrarse' fluid />
               </Form>
            )}
         </Formik>
         <Header size="tiny" textAlign='center' content='JanusLabs - Copyright &copy; 2022' />
      </>
   )
}

export default observer(LoginForm);