import { Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";
import { Header, Segment } from "semantic-ui-react";
import { v4 as uuid } from 'uuid';
import * as Yup from 'yup';
import Loading from "../../app/layout/Loading";
import { Customer } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";
import CustomerFormFields from "./CustomerFormFields";

const CustomerForm = () => {
   const history = useHistory();
   const { customerStore } = useStore();
   const { loadCustomer, createCustomer, updateCustomer, loading } = customerStore;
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
         loadCustomer(irn, true).then(c => setCustomer(c!));
   }, [irn, loadCustomer])

   const handleFormSubmit = (cust: Customer) => {
      if (cust.irn.length === 0) {
         let newCustomer = {
            ...cust,
            irn: uuid()
         };
         createCustomer(newCustomer).then(() => history.push('/customers'));
      }
      updateCustomer(cust).then(() => history.push('/customers'));
   }

   if (loading) return <Loading content='Cargando Cliente...' />

   return (
      <Segment clearing>
         {
            !irn
               ? <Header as='h2' textAlign='center' content='Nuevo cliente' />
               : <Header as='h2' textAlign='center' content='Editar cliente' />
         }
         <Formik
            validationSchema={validations}
            enableReinitialize
            initialValues={customer}
            onSubmit={values => handleFormSubmit(values)}>
            {({ handleSubmit, isValid, isSubmitting, dirty, errors }) => (
               <Form onSubmit={handleSubmit} className='ui form' autoComplete='off'>
                  <CustomerFormFields isValid={isValid} isSubmitting={isSubmitting} dirty={dirty} loading={loading} errors={errors} />
               </Form>
            )}
         </Formik >
      </Segment >
   )
}

export default observer(CustomerForm);