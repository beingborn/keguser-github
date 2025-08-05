'use client';
import { createContext, useContext, useState } from 'react';

export const SidebarContext = createContext();

export const SidebarProvider = ({ children, data }) => {
    const [depth1, setDepth1] = useState(null);
    const [depth2, setDepth2] = useState(null);

    return <SidebarContext.Provider value={{ data, depth1, depth2, setDepth1, setDepth2 }}>{children}</SidebarContext.Provider>;
};
export const useSidebarContext = () => useContext(SidebarContext);
