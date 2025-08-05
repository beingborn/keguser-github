'use client';

import { createContext, useContext } from 'react';

export const SurveyContext = createContext();

export const SurveyProvider = ({ children, layoutType }) => {
    return <SurveyContext.Provider value={{ layoutType }}>{children}</SurveyContext.Provider>;
};
export const useSurveyContext = () => useContext(SurveyContext);
