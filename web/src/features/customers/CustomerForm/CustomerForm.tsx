import { Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import * as AiIcons from 'react-icons/ai';
import * as GiIcons from 'react-icons/gi';
import { useHistory, useParams } from "react-router-dom";
import { Button, Confirm, Header, Segment, Tab } from "semantic-ui-react";
import { v4 as uuid } from 'uuid';
import * as Yup from 'yup';
import Loading from "../../../app/layout/Loading";
import { Customer, CustomerFormInput } from "../../../app/models/customer";
import CustomerAdress from "../../../app/models/customerAdress";
import { useStore } from "../../../app/stores/store";
import CustomerAddressFields from "./CustomerAddressFields";
import './CustomerForm.css';
import CustomerFormFields from "./CustomerFormFields";
import CustomerScoreFields from "./CustomerScoreFields";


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
      postalCode: '',
      customerRates: []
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
      city: Yup.string().required('Campo requerido'),
      state: Yup.string().required('Campo requerido'),
      postalCode: Yup.string()
         .matches(/^[0-9]+$/, "Solo son permitidos números")
         .length(5, 'Código postal debe contener 5 caracteres')
         .required('Campo requerido')
   })

   useEffect(() => {
      if (irn) {
         loadCustomer(irn, true).then(c => setCustomer(c));
      }
   }, [irn, loadCustomer])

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
         let existingCust: Customer = {
            irn: cust.irn,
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
            irn: cust.addressirn,
            customerIRN: existingCust.irn
         };
         existingCust.customerAdresses.push(address);
         updateCustomer(existingCust).then(() => history.push('/customers'));
      }
   }

   const panes = [
      { menuItem: 'General', render: () => <Tab.Pane ><CustomerFormFields /></Tab.Pane> },
      { menuItem: 'Dirección', render: () => <Tab.Pane  ><CustomerAddressFields /></Tab.Pane> },
   ]

   if (irn) {
      panes.push({ menuItem: 'Calificaciones', render: () => <Tab.Pane  ><CustomerScoreFields ratings={customer.customerRates} /></Tab.Pane> })
   }

   const [confirm, setConfirm] = useState<boolean>(false);

   const show = () => setConfirm(true);
   const close = () => setConfirm(false);

   if (loading) return <Loading content='Cargando Cliente...' />

   if (submitting) return <Loading content='Guardando cambios...' />
   return (
      <Segment clearing>
         {
            !irn
               ? <Header className="form-header" as='h2' textAlign='center' content='Nuevo cliente' />
               : <Header className="form-header" as='h2' textAlign='center' content='Editar cliente' />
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
                        floated='right'
                        type='button'
                        content={< GiIcons.GiCancel size={20} />}
                        title='Cancelar'
                        onClick={show} />
                  </div>
                  <Tab menu={{ fluid: true, tabular: true, pointing: true }} panes={panes} />
                  {/* <ErrorMessage
                     name='error' render={() => <Label style={{ marginBotom: 10 }} basic color='red' content={errors.error} />} /> */}
                  <Confirm open={confirm} onCancel={close} onConfirm={() => history.push('/customers')} cancelButton='Cancelar' content='¿Seguro que quiere salir sin guardar cambios?' size="mini" />
               </Form>
            )}
         </Formik >
      </Segment >
   )
}

export default observer(CustomerForm);