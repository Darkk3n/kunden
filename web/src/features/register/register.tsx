import { format } from "date-fns";
import { ErrorMessage, Formik } from "formik";
import { observer } from "mobx-react-lite";
import * as AiIcons from 'react-icons/ai';
import { Button, Form, Header, Label } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenDateInput from "../../app/common/form/KundenDateInput";
import KundenSelectInput from "../../app/common/form/KundenSelectInput";
import KundenTextInput from "../../app/common/form/KundenTextInput";
import { RegisterUser } from "../../app/models/registerUser";
import { useStore } from "../../app/stores/store";

const RegisterComponent = () => {
   const { authStore, modalStore } = useStore();

   const sexOptions = [
      { key: 'H', value: 1, text: 'Hombre' },
      { key: 'M', value: 2, text: 'Mujer' }
   ]

   const validations = Yup.object().shape({
      firstName: Yup
         .string()
         .required('Campo requerido'),
      lastName: Yup
         .string()
         .required('Campo requerido'),
      email: Yup
         .string()
         .email('Correo electronico invalido')
         .required('Campo requerido'),
      password: Yup
         .string()
         .min(8, 'La contraseña debe contener al menos 8 caracteres')
         .required('Campo requerido'),
      confirmPassword: Yup.string()
         .min(8, 'La contraseña debe contener al menos 8 caracteres')
         .oneOf([Yup.ref('password'), null], "Las contraseñas no coinciden")
         .required('Campo requerido'),
      bornDate: Yup
         .date()
         .required('Campo requerido').nullable(),
      sex: Yup
         .number()
         .required('Campo requerido')
   })
   const initialValue = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      bornDate: null,
      sex: 0,
      error: null
   }

   return (
      <>
         <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <AiIcons.AiOutlineCloseCircle size={20} onClick={modalStore.closeModal} />
         </div>
         <Formik
            enableReinitialize
            initialValues={initialValue}
            validationSchema={validations}
            onSubmit={(values, { setErrors }) => {
               let newUser: RegisterUser = {
                  firstName: values.firstName,
                  lastName: values.lastName,
                  email: values.email,
                  password: values.password,
                  bornDate: new Date(format(values.bornDate!, 'MM/dd/yyyy')),
                  sex: values.sex
               };
               authStore
                  .register(newUser)
                  .catch(error => setErrors({
                     error: error.response?.status === 400 ? error.response.data : 'No se pudo completar el registro.'
                  }))
            }}>
            {({ handleSubmit, errors }) => (
               <Form className='ui form' onSubmit={handleSubmit}>
                  <Header size="large" textAlign='center'>Kunden - Registro</Header>
                  <label>Nombre(s)</label>
                  <KundenTextInput placeholder='Nombre(s)' name='firstName' />
                  <label>Apellidos</label>
                  <KundenTextInput placeholder='Apellidos' name='lastName' />
                  <label>Email</label>
                  <KundenTextInput placeholder='Email' name='email' />
                  <label>Contraseña</label>
                  <KundenTextInput type='password' placeholder='Contraseña' name='password' />
                  <label>Confirmar Contraseña</label>
                  <KundenTextInput type='password' placeholder='Confirmar Contraseña' name='confirmPassword' />
                  <label>Fecha de Nacimiento</label>
                  <KundenDateInput name='bornDate' placeholderText='Fecha de nacimiento' dateFormat="yyyy/MM/dd" />
                  <label>Sexo</label>
                  <KundenSelectInput placeholder="Sexo" options={sexOptions} name='sex' />
                  <ErrorMessage
                     name='error' render={() => <Label style={{ marginBotom: 10 }} basic color='red' content={errors.error} />} />
                  <Button id='register-submit' floated='right' positive type='submit' content='Registrar' fluid />
               </Form>
            )}
         </Formik>
      </>
   )
}

export default observer(RegisterComponent);