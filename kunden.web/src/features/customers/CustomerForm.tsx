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
import { Customer, CustomerFormInput } from "../../app/models/customer";
import CustomerAdress from "../../app/models/customerAdress";
import { useStore } from "../../app/stores/store";
import CustomerAddressFields from "./CustomerAddressFields";
import CustomerFormFields from "./CustomerFormFields";


const CustomerForm = () => {
   const history = useHistory();
   const { customerStore } = useStore();
   const { loadCustomer, createCustomer, updateCustomer, loading, submitting } = customerStore;
   const { irn } = useParams<{ irn: string }>();

   const [customer, setCustomer] = useState<CustomerFormInput>({
      irn: '',
      ine: '',
      curp: '',
      rfc: '',
      firstName: '',
      lastName: '',
      bornDate: null,
      activeflag: true,
      addressirn: '',
      customerIRN: '',
      address1: '',
      address2: '',
      address3: '',
      city: '',
      state: '',
      postalCode: ''
   });

   const validations = Yup.object({
      ine: Yup.string().required('Campo requerido'),
      curp: Yup.string().required('Campo requerido'),
      rfc: Yup.string().required('Campo requerido'),
      firstName: Yup.string().required('Campo requerido'),
      lastName: Yup.string().required('Campo requerido'),
      bornDate: Yup.date().required('Campo requerido').nullable(),
      address1: Yup.string().required('Campo requerido'),
      address2: Yup.string().required('Campo requerido'),
      address3: Yup.string().required('Campo requerido'),
      city: Yup.string().required('Campo requerido'),
      state: Yup.string().required('Campo requerido'),
      postalCode: Yup.string().required('Campo requerido')
   })

   const [value, setValue] = useState(0); // integer state

   const forceUpdate = () => {
      console.log('paso aquí')
      setValue(value => value + 1); // update the state to force render
   }

   useEffect(() => {
      if (irn) {
         loadCustomer(irn, true)
            .then(c => {
               customer.firstName = c.firstName;
               customer.lastName = c.lastName;
               customer.ine = c.ine;
               customer.curp = c.curp;
               customer.rfc = c.rfc;
               customer.bornDate = c.bornDate;
               let address = c.customerAdresses[0];
               customer.address1 = address.address1;
               customer.address2 = address.address2;
               customer.address3 = address.address3;
               customer.city = address.city;
               customer.state = address.state;
               customer.postalCode = address.postalCode;
            });
         forceUpdate();
      }
   }, [irn, loadCustomer, customer])

   const handleFormSubmit = (cust: CustomerFormInput) => {
      if (cust.irn.length === 0) {
         let newCustomer: Customer = {
            irn: uuid(),
            firstName: cust.firstName,
            lastName: cust.lastName,
            ine: cust.ine,
            curp: cust.curp,
            rfc: cust.rfc,
            bornDate: cust.bornDate,
            activeflag: true,
            customerAdresses: []
         };
         let address: CustomerAdress = {
            address1: cust.address1,
            address2: cust.address2,
            address3: cust.address3,
            city: cust.city,
            postalCode: cust.postalCode,
            state: cust.state,
            irn: uuid(),
            customerIRN: newCustomer.irn
         };
         newCustomer.customerAdresses.push(address);
         createCustomer(newCustomer).then(() => history.push('/customers'));
      }
      else {

         // updateCustomer(cust).then(() => history.push('/customers'));
      }
   }

   const panes = [
      { menuItem: 'General', render: () => <Tab.Pane><CustomerFormFields /></Tab.Pane> },
      { menuItem: 'Dirección', render: () => <Tab.Pane><CustomerAddressFields /></Tab.Pane> },
   ]

   if (loading) return <Loading content='Cargando Cliente...' />

   if (submitting) return <Loading content='Guardando cambios...' />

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
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px' }}>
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
                        content={< GiIcons.GiCancel size={20} />}
                        title='Cancelar' />
                  </div>
                  <Tab menu={{ fluid: true, tabular: true, pointing: true }} panes={panes} />
                  {/* <ErrorMessage
                     name='error' render={() => <Label style={{ marginBotom: 10 }} basic color='red' content={errors.error} />} /> */}

               </Form>
            )}
         </Formik >
      </Segment >
   )
}

export default observer(CustomerForm);