import { Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { Link, useHistory, useParams } from "react-router-dom";
import { Button, Header, Segment } from "semantic-ui-react";
import { v4 as uuid } from 'uuid';
import * as Yup from 'yup';
import KundenDateInput from "../../app/common/form/KundenDateInput";
import KundenTextInput from "../../app/common/form/KundenTextInput";
import Loading from "../../app/layout/Loading";
import { Customer } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";

const CustomerForm = () => {
   const history = useHistory();
   const { customerStore } = useStore();
   const { loadCustomer, createCustomer, loading } = customerStore;
   const { irn } = useParams<{ irn: string }>();

   const [customer, setCustomer] = useState<Customer>({
      irn: '',
      ine: '',
      curp: '',
      rfc: '',
      firstName: '',
      lastName: '',
      bornDate: null,
      activeflag: true,
      customeraddresses: []
   });

   const validations = Yup.object({
      ine: Yup.string().required('INE es un campo obligatorio'),
      curp: Yup.string().required('CURP es un campo obligatorio'),
      rfc: Yup.string().required('RFC es un campo obligatorio'),
      firstName: Yup.string().required('Nombre es un campo obligatorio'),
      lastName: Yup.string().required('Apellidos es un campo obligatorio'),
      bornDate: Yup.date().required('Fecha de Nacimiento es un campo obligatorio').nullable(),
   })

   useEffect(() => {
      if (irn)
         loadCustomer(irn).then(c => setCustomer(c!));
   }, [irn, loadCustomer])

   const handleFormSubmit = (customer: Customer) => {
      if (customer.irn.length === 0) {
         let newCustomer = {
            ...customer,
            irn: uuid()
         };
         createCustomer(newCustomer).then(() => history.push('/customers'));
      }
   }

   if (loading) return <Loading content='Loading Customer...' />

   return (
      <Segment clearing>
         <Header content='Create Customer' sub />
         <Formik
            validationSchema={validations}
            enableReinitialize
            initialValues={customer}
            onSubmit={values => handleFormSubmit(customer)}>
            {({ handleSubmit, isValid, isSubmitting, dirty }) => (
               <Form className='ui form' onSubmit={handleSubmit}>
                  <KundenTextInput name='firstName' placeholder='Nombre' />
                  <KundenTextInput name='lastName' placeholder='Apellido(s)' />
                  <KundenTextInput name='ine' placeholder='INE' />
                  <KundenTextInput name='rfc' placeholder='RFC' />
                  <KundenTextInput name='curp' placeholder='Nombre' />
                  <KundenDateInput
                     placeholderText="Fecha de Nacimiento"
                     name='bornDate'
                     dateFormat='dd/MM/yyyy'
                  />
                  <Button
                     loading={loading}
                     floated='right'
                     positive
                     type='button'
                     content='Submit'
                     disabled={isSubmitting || !dirty || !isValid} />
                  <Button as={Link} to='/customers' floated='right' type='button' content='Cancel' />
               </Form>
            )}
         </Formik>
      </Segment>
   )
}

export default observer(CustomerForm);