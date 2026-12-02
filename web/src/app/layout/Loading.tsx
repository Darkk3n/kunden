import { Dimmer, Loader } from "semantic-ui-react";

interface Props {
   inverted?: boolean,
   content?: string
}

const Loading = ({ inverted = true, content = 'Loading...' }: Props) => {
   return <>
      <Dimmer active={true} inverted={inverted}>
         <Loader size='large' content={content} />
      </Dimmer>
   </>
}

export default Loading;