import { createContext } from 'react';
import { useContext } from 'react';

export const CheckboxContext = createContext();
export const useCheckboxContext = () => useContext(CheckboxContext);
