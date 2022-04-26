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
import CustomerAdress from "../../app/models/customerAdress";
import { useStore } from "../../app/stores/store";
import CustomerAddressFields from "./CustomerAddressFields";
import CustomerFormFields from "./CustomerFormFields";


const CustomerForm = () => {
   const history = useHistory();
   const { customerStore } = useStore();
   const { loadCustomer, createCustomer, updateCustomer, loading, submitting } = customerStore;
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
      customerAdresses: []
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

   useEffect(() => {
      if (irn)
         loadCustomer(irn, true).then(c => setCustomer(c!));
   }, [irn, loadCustomer])

   const handleFormSubmit = (cust: Customer) => {
      let foo = cust as any;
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
            address1: foo.address1,
            address2: foo.address2,
            address3: foo.address3,
            city: foo.city,
            postalCode: foo.postalCode,
            state: foo.state,
            irn: uuid(),
            customerIRN: newCustomer.irn
         };
         newCustomer.customerAdresses.push(address);
         createCustomer(newCustomer).then(() => history.push('/customers'));
      }
      else {
         if (cust.customerAdresses === null)
            cust.customerAdresses = []
         if (cust.customerAdresses.length === 0) {
            let address: CustomerAdress = {
               address1: foo.address1,
               address2: foo.address2,
               address3: foo.address3,
               city: foo.city,
               postalCode: foo.postalCode,
               state: foo.state,
               irn: uuid(),
               customerIRN: cust.irn
            };
            cust.customerAdresses.push(address);
         }
         else {
            let existingAddress = cust.customerAdresses[0];
            existingAddress.address1 = foo.address1;
            existingAddress.address2 = foo.address2;
            existingAddress.address3 = foo.address3;
            existingAddress.city = foo.city;
            existingAddress.postalCode = foo.postalCode;
            existingAddress.state = foo.state;
         }
         updateCustomer(cust).then(() => history.push('/customers'));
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