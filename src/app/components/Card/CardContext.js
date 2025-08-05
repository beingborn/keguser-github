'use client';

import { createContext, useContext } from 'react';

export const CardContext = createContext();

/**
 * variant = '공통 스타일'
 * page = '페이지별 스타일'
 */

export const CardProvider = ({ variant = 'default', page, children }) => {
    return <CardContext.Provider value={{ variant, page }}>{children}</CardContext.Provider>;
};

export const useCardContext = () => useContext(CardContext);
