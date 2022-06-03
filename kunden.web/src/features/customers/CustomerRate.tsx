import { Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import * as AiIcons from 'react-icons/ai';
import * as GiIcons from 'react-icons/gi';
import { Link } from "react-router-dom";
import { Button, Header, Rating, RatingProps, Segment } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenDateInput from "../../app/common/form/KundenDateInput";
import KundenSelectInput from "../../app/common/form/KundenSelectInput";
import KundenTextArea from "../../app/common/form/KundenTextArea";
import Loading from "../../app/layout/Loading";
import { CustomerRateInput, CustomerSelect } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";

const CustomerRate = () => {
   const { customerStore, customerScoreStore } = useStore();
   const { customers, getAllCustomers } = customerStore;
   const { createRate, submitting } = customerScoreStore;

   useEffect(() => {
      if (customers.length <= 1) {
         getAllCustomers();
      }
   }, [customers.length, getAllCustomers])

   const validations = Yup.object({
      customerirn: Yup.string().required('Campo requerido'),
      eventDate: Yup.date().required('Campo requerido').nullable(),
      comments: Yup
         .string()
         .max(255, 'La longitud máxima de los comentarios es de 255 caracteres')
         .required('Campo requerido')
   })


   const initialCustomerScore = {
      customerirn: '',
      eventDate: null,
      rate: 0,
      comments: ''
   }

   const [score, setScore] = useState(0);

   const options: CustomerSelect[] = [];

   customers.forEach(c => {
      let opt = { key: c.irn, value: c.irn, text: c.firstName + ' ' + c.lastName } as CustomerSelect;
      options.push(opt);
   })

   const handleFormSubmit = (rateInput: CustomerRateInput) => {
      rateInput.rate = score;
      console.log(rateInput);
      createRate(rateInput);
   }

   const handleRate = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, { rating }: RatingProps) => {
      e.preventDefault();
      setScore(rating as number);
   }

   if (submitting) return <Loading content='Guardando calificación...' />
   return (
      <Segment clearing>
         <Formik
            initialValues={initialCustomerScore}
            validationSchema={validations}
            onSubmit={values => handleFormSubmit(values)}>
            {({ handleSubmit, isValid, isSubmitting, dirty, errors }) => (
               <Form onSubmit={handleSubmit} className='ui form' autoComplete='off'>
                  <Header as='h1' content='Calificación' textAlign="center" />
                  <label>Cliente *</label>
                  <KundenSelectInput placeholder="Cliente" name="customerirn" options={options} />
                  <label>Fecha *</label>
                  <KundenDateInput
                     placeholderText="Fecha"
                     name='eventDate'
                     dateFormat='dd/MM/yyyy'
                  />
                  <label>Calificación</label>
                  <br />
                  <Rating value={initialCustomerScore.rate} clearable size="huge" maxRating={5} icon='star' onRate={handleRate} />
                  <br />
                  <br />
                  <label>Comentarios *</label>
                  <KundenTextArea placeholder="Comentarios" name="comments" rows={5} />
                  <br />
                  <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '10px' }}>
                     <Button
                        loading={submitting}
                        floated='left'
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
                        floated='left'
                        type='button'
                        content={< GiIcons.GiCancel size={20} />}
                        title='Cancelar' />
                  </div>
               </Form>
            )}
         </Formik>
      </Segment>
   )
}

export default observer(CustomerRate);