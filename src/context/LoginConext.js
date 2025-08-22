import axios from "axios";
import { createContext, useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "../api";

export const LoginContext = createContext();

export const LoginContextProvider = ({ children, value }) => {

  const [userLogged, setuserLogged] = useState('');

  useEffect(() => {
    obterPerfil()
  }, [userLogged])

  const obterPerfil = async () => {
    const token = localStorage.getItem('accessToken')
    if (!token) {
      console.log('Não existe token')
    } else {
      try {
        const res = await api.get('/auth/perfil');
        setuserLogged(res.data)
      } catch (error) {
        console.log(error.response)
        return  null;
      }
    }
  };

  return (
    <LoginContext.Provider value={{ userLogged }}>
      {children}
      <ToastContainer width='auto' position="top-center" />
    </LoginContext.Provider>
  )
}