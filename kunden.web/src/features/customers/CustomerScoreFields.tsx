import { observer } from "mobx-react-lite";
import React from "react";
import { Rating, Segment, TextArea } from "semantic-ui-react";
import KundenDateInput from "../../app/common/form/KundenDateInput";

const CustomerScoreFields = () => {
   return (
      <Segment secondary disabled>
         <label>Fecha</label>
         <KundenDateInput name='ratedate' />
         <label>Calificacion</label>
         <br />
         <Rating icon="star" size="huge" maxRating={5} />
         <br />
         <br />
         <label>Comentarios</label>
         <TextArea placeholder='Comentarios' name='comments' />
      </Segment>
   )
}

export default observer(CustomerScoreFields);