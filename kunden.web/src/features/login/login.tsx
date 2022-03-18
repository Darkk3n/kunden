import { ErrorMessage, Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";
import { Button, Container, Grid, Header, Label, Segment } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenTextInput from "../../app/common/form/KundenTextInput";
import { useStore } from "../../app/stores/store";
import './login.css';

const LoginForm = () => {
   const { authStore } = useStore();
   const { login, loading } = authStore;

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

   return <div className="segment">
      <Container style={{ marginTop: '15em' }}>
         <Segment clearing >
            <Header as='h1' textAlign='center'>Kunden</Header>
            <Header as='h2' textAlign='center'>Registrar o Iniciar Sesión</Header>
            <br />
            <Grid centered columns={4}>
               <Formik
                  enableReinitialize
                  initialValues={{ email: '', password: '', error: null }}
                  onSubmit={(values, { setErrors }) => {
                     login(values)
                        .catch(error => setErrors({ error: error.response.data }));
                  }}
                  validationSchema={validationSchem}>
                  {({ handleSubmit, errors }) => (
                     <Form className='ui form' onSubmit={handleSubmit}>
                        <KundenTextInput name='email' placeholder="Usuario" />
                        <KundenTextInput name='password' placeholder="Contraseña" type='password' />
                        <ErrorMessage
                           name='error' render={() => <Label style={{ marginBottom: 15 }} basic color='red' content={errors.error} />} />
                        <Button loading={loading} floated='right' positive type='submit' content='Iniciar Sesión' />
                        <Button as={Link} to='/register' floated='left' type='button' content='Registrar' />
                     </Form>
                  )}
               </Formik>
            </Grid>
         </Segment>
      </Container>
   </div >
}

export default observer(LoginForm);