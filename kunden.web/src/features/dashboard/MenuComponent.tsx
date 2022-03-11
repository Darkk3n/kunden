import { useState } from "react";
import { Icon, Menu } from "semantic-ui-react";

const MenuComponent = () => {
   const [activeMenu, setActiveMenu] = useState('');

   const handleMenuClick = (component: string) => {


   }
   return (
      <>
         <Menu vertical style={{ width: '100%' }}>
            <Menu.Item link onClick={() => handleMenuClick('home')}>Empresa
               <Icon name='home' size='large' />
            </Menu.Item>
            <Menu.Item link content='Clientes' >Clientes
               <Icon name='users' size='large' />
            </Menu.Item>
            <Menu.Item link content='Buscador'  >Buscador
               <Icon name='search' size='large' />
            </Menu.Item>
            <Menu.Item link content='Configuración'>Configuración
               <Icon name='setting' size='large' />
            </Menu.Item>
            <Menu.Item link content='Cerrar Sesión'>Cerrar Sesión
               <Icon name='sign-out' size='large' />
            </Menu.Item>
         </Menu>
      </>
   )
}

export default MenuComponent;