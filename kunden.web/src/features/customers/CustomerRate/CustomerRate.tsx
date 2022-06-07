import { Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import * as AiIcons from 'react-icons/ai';
import { Button, Confirm, Header, Rating, RatingProps } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenDateInput from "../../../app/common/form/KundenDateInput";
import KundenTextArea from "../../../app/common/form/KundenTextArea";
import { CustomerRateInput, CustomerSelect } from "../../../app/models/customer";
import { useStore } from "../../../app/stores/store";


interface Props {
   customerirn: string
}

const CustomerRate = ({ customerirn }: Props) => {
   const { customerStore, customerScoreStore, modalStore } = useStore();
   const { customers, getAllCustomers } = customerStore;
   const { createRate, submitting } = customerScoreStore;

   useEffect(() => {
      if (customers.length === 0) {
         getAllCustomers();
      }
   }, [customers.length, getAllCustomers])

   const validations = Yup.object({
      eventDate: Yup.date()
         .required('Campo requerido')
         .max(new Date(), 'No es posible seleccionar fechas futuras')
         .nullable(),
      comments: Yup.string()
         .min(20, 'La longiutd minima de los comentarios es de 20 caracteres')
         .max(255, 'La longitud máxima de los comentarios es de 255 caracteres')
         .required('Campo requerido')
   })


   const initialCustomerScore = {
      customerirn: customerirn,
      eventDate: new Date(),
      rate: 1,
      comments: ''
   }

   const [confirm, setConfirm] = useState<boolean>(false);

   const show = () => setConfirm(true);
   const close = () => setConfirm(false);

   const [score, setScore] = useState(1);

   const options: CustomerSelect[] = [];

   customers.forEach(c => {
      let opt = { key: c.irn, value: c.irn, text: c.firstName + ' ' + c.lastName } as CustomerSelect;
      options.push(opt);
   })

   const handleFormSubmit = (rateInput: CustomerRateInput) => {
      rateInput.rate = score;
      createRate(rateInput).then(r => modalStore.closeModal());
   }

   const handleRate = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, { rating }: RatingProps) => {
      e.preventDefault();
      setScore(rating as number);
   }

   return (
      <>
         <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <AiIcons.AiOutlineCloseCircle size={20} onClick={show} />
         </div>
         <Formik
            enableReinitialize
            initialValues={initialCustomerScore}
            validationSchema={validations}
            onSubmit={values => handleFormSubmit(values)}>
            {({ handleSubmit, isValid, isSubmitting, dirty, errors }) => (
               <Form onSubmit={handleSubmit} className='ui form' autoComplete='off'>
                  <Header as='h1' content='Calificación' textAlign="center" />
                  <label style={{ fontWeight: 'bold' }}>Fecha *</label>
                  <KundenDateInput
                     placeholderText="Fecha"
                     name='eventDate'
                     dateFormat='dd/MM/yyyy'
                  />
                  <label style={{ fontWeight: 'bold' }}>Calificación *</label>
                  <br />
                  <Rating
                     value={score}
                     defaultRating={1}
                     size="huge"
                     maxRating={5}
                     icon='star'
                     onRate={handleRate} />
                  <br />
                  <br />
                  <KundenTextArea placeholder="Comentarios" name="comments" rows={5} label='Comentarios *' />
                  <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '10px' }}>
                     <Button
                        loading={submitting}
                        floated='left'
                        positive
                        type='submit'
                        fluid
                        content='Guardar'
                        disabled={isSubmitting || !dirty || !isValid} />
                  </div>
                  <Confirm open={confirm} onCancel={close} onConfirm={() => modalStore.closeModal()} cancelButton='Cancelar' content='¿Seguro que quiere salir sin guardar cambios?' />
               </Form>
            )}
         </Formik>
      </>
   )
}

export default observer(CustomerRate);