import { MouseEvent, useState } from "react";
import { Icon, Menu } from "semantic-ui-react";

const MenuComponent = () => {
   const [activeMenu, setActiveMenu] = useState('');

   const handleMenuClick = (e: MouseEvent<HTMLAnchorElement>) => {
      console.log(e.currentTarget.hostname, e.currentTarget.id, e.currentTarget.nodeValue)

   }
   return (
      <>
         <Menu vertical style={{ width: '100%', marginTop: '76px' }}>
            <Menu.Item link onClick={handleMenuClick}>Empresa
               <Icon name='home' size='large' />
            </Menu.Item>
            <Menu.Item link content='Clientes' >Clientes
               <Icon name='user circle' size='large' />
            </Menu.Item>
            <Menu.Item link content='Buscador'  >Buscador
               <Icon name='search' size='large' />
            </Menu.Item>
            <Menu.Item link content='Configuración'>Configuración
               <Icon name='setting' size='large' />
            </Menu.Item>
         </Menu>
      </>
   )
}

export default MenuComponent;