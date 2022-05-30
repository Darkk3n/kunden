import { Form, Formik } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import * as AiIcons from 'react-icons/ai';
import * as GiIcons from 'react-icons/gi';
import { Link } from "react-router-dom";
import { Button, Header, Rating, RatingProps, Segment, TextArea } from "semantic-ui-react";
import * as Yup from 'yup';
import KundenDateInput from "../../app/common/form/KundenDateInput";
import KundenSelectInput from "../../app/common/form/KundenSelectInput";
import { CustomerScoreInput, CustomerSelect } from "../../app/models/customer";
import { useStore } from "../../app/stores/store";

const CustomerScore = () => {
   const { customerStore } = useStore();
   const { customers, loading, getAllCustomers } = customerStore;

   useEffect(() => {
      if (customers.length <= 1) {
         getAllCustomers();
      }
   }, [customers.length, getAllCustomers])

   const validations = Yup.object({
      customerirn: Yup.string().required('Campo requerido'),
      date: Yup.date().required('Campo requerido').nullable(),
      rating: Yup.number().required('Campo requerido'),
      comments: Yup.string().required('Campo requerido')
   })

   const [score, setScore] = useState<CustomerScoreInput>({
      customerirn: '',
      date: null,
      ratings: 0,
      comments: ''
   });

   const options: CustomerSelect[] = [];

   customers.forEach(c => {
      let opt = { key: c.irn, value: c.irn, text: c.firstName + ' ' + c.lastName } as CustomerSelect;
      options.push(opt);
   })

   const handleFormSubmit = (scoreInput: CustomerScoreInput) => {
      console.log(scoreInput)
      console.log(score)
   }
   const handleRate = (e: React.MouseEvent<HTMLDivElement, MouseEvent>, { rating }: RatingProps) => {
      e.preventDefault();
      setScore(prevState => ({
         ...prevState,
         ratings: rating
      }));
      console.log(rating);
      console.log(score);
   }

   return (
      <Segment clearing>
         <Formik
            initialValues={score}
            // validationSchema={validations}
            onSubmit={values => handleFormSubmit(values)}>
            {({ handleSubmit, isValid, isSubmitting, dirty, errors }) => (
               <Form onSubmit={handleSubmit} className='ui form' autoComplete='off'>
                  <Header as='h1' content='Calificación' textAlign="center" />
                  <label>Cliente</label>
                  <KundenSelectInput placeholder="Cliente" name="customerirn" options={options} />
                  <label>Fecha</label>
                  <KundenDateInput
                     placeholderText="Fecha"
                     name='date'
                     dateFormat='dd/MM/yyyy'
                  />
                  <label>Calificación</label>
                  <br />
                  <Rating value={score.ratings} clearable size="huge" maxRating={5} icon='star' onRate={handleRate} />
                  <br />
                  <br />
                  <label>Comentarios</label>
                  <TextArea placeholder='Comentarios' name='comments' />
                  <br />
                  <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '10px' }}>
                     <Button
                        loading={loading}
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

export default observer(CustomerScore);