import React from "react";
import * as BsIcons from 'react-icons/bs';
import * as IoIcons from 'react-icons/io';
import './Searcher.css';

interface Props {
   searchClick: () => void,
   setQuery: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const Searcher = ({ searchClick, setQuery }: Props) => {
   return (
      <form onSubmit={searchClick}>
         <div className='search-header'>
            <BsIcons.BsSearch size={15} />
            <input title='Use palaras o nombres completos. Por ejemplo: 1.- John Doe 2.- Doe' onChange={e => setQuery(e)}></input>
            <IoIcons.IoMdMic size={20} />
         </div >
      </form>
   )
}

export default Searcher;