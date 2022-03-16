import { Form, Formik } from "formik";
import { ChangeEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Container, FormField, Grid, Header, Segment } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenTextInput from "../../app/common/form/KundenTextInput";
import { LoginUser } from "../../app/models/loginUser";
import { useStore } from "../../app/stores/store";
import './login.css';

const LoginForm = () => {
   // const history = useHistory();

   const [loginData, setLoginData] = useState<LoginUser>({
      email: '',
      password: '',
   });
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
      console.log(loginD);
      // login(loginD).then(() => history.push('/dashboard')).catch(r => console.log(r.error));
   }

   const validationSchem = Yup.object({
      email: Yup.string().required('Email is required'),
      password: Yup.string().required('Password is required')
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
                  initialValues={loginData}
                  onSubmit={values => console.log(values)}
                  validationSchema={validationSchem}>
                  {({ handleSubmit }) => (
                     <Form className='ui form' onSubmit={handleSubmit}>
                        <FormField>
                           <KundenTextInput name='email' placeholder="Usuario" />
                           <KundenTextInput name='password' placeholder="Contraseña" />
                        </FormField>
                        <Button loading={loading} floated='right' positive type='submit' content='Iniciar Sesión' />
                        <Button as={Link} to='/register' floated='left' type='button' content='Registrar' />
                     </Form>
                  )}
               </Formik>
            </Grid>
         </Segment>
      </Container>
   </div>
}

export default LoginForm;