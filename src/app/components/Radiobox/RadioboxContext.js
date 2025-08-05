import { createContext } from 'react';
import { useContext } from 'react';

export const RadioboxContext = createContext();
export const useRadioboxContext = () => useContext(RadioboxContext);
