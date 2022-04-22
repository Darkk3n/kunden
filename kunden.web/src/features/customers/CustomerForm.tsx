import { Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import * as AiIcons from 'react-icons/ai';
import * as GiIcons from 'react-icons/gi';
import { Link, useHistory, useParams } from "react-router-dom";
import { Button, Header, Segment, Tab } from "semantic-ui-react";
import { v4 as uuid } from 'uuid';
import * as Yup from 'yup';
import Loading from "../../app/layout/Loading";
import { Customer } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";
import CustomerAddressFields from "./CustomerAddressFields";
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
      ine: Yup.string().required('Campo requerido'),
      curp: Yup.string().required('Campo requerido'),
      rfc: Yup.string().required('Campo requerido'),
      firstName: Yup.string().required('Campo requerido'),
      lastName: Yup.string().required('Campo requerido'),
      bornDate: Yup.date().required('Campo obligatorio').nullable(),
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

   const panes = [
      { menuItem: 'General', render: () => <Tab.Pane><CustomerFormFields /></Tab.Pane> },
      { menuItem: 'Dirección', render: () => <Tab.Pane><CustomerAddressFields /></Tab.Pane> },
   ]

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
                  <Tab menu={{ fluid: true, vertical: true, tabular: true, pointing: true }} panes={panes} />
                  {/* <ErrorMessage
                     name='error' render={() => <Label style={{ marginBotom: 10 }} basic color='red' content={errors.error} />} /> */}
                  <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                     <Button
                        loading={loading}
                        floated='right'
                        positive
                        type='submit'
                        size='mini'
                        content={<AiIcons.AiFillCheckCircle size={20} />}
                        disabled={isSubmitting || !dirty || !isValid}
                        title='Envíar' />
                     <Button
                        size='mini'
                        negative
                        as={Link}
                        to='/customers'
                        floated='right'
                        type='button'
                        content={<GiIcons.GiCancel size={20} />}
                        title='Cancelar' />
                  </div>
               </Form>
            )}
         </Formik >
      </Segment >
   )
}

export default observer(CustomerForm);