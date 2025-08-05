'use client';

import { createContext, useContext, useMemo, useState, useEffect } from 'react';

export const AccordionContext = createContext();

export const AccordionProvider = ({ children, variant = 'default' }) => {
    const [active, setActive] = useState([]);
    const [ids, setIds] = useState([]);

    const handleActive = id => {
        setActive(prev => {
            if (prev.includes(id)) {
                return prev.filter(i => i !== id); // Toggle Active
            } else {
                const newArray = prev.filter(i => i == id);
                return [...newArray, id]; // Add Active
            }
        });
    };

    return <AccordionContext.Provider value={{ active, setActive, handleActive, ids, setIds, variant }}>{children}</AccordionContext.Provider>;
};

export const useAccordionContext = () => useContext(AccordionContext);
