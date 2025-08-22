import React, { useEffect, useState } from 'react';
import Container from "../src/components/router/index";
import { LoginContextProvider } from "../src/context/LoginConext";
import Loading from '../src/components/Laoding/index';


function App() {
   const [carregando, setCarregando] = useState(true);
   setTimeout(() => {
      setCarregando(false)
   }, 3000)

   return (
      <LoginContextProvider>
         {carregando && <Loading />}
         <Container />
      </LoginContextProvider>
   );
}

export default App;
