import { createContext, useContext } from 'react';
import { resumeData } from '../data/resumeData';

const PortfolioDataContext = createContext({ data: resumeData });

export function PortfolioDataProvider({ children }) {
  return (
    <PortfolioDataContext.Provider value={{ data: resumeData }}>
      {children}
    </PortfolioDataContext.Provider>
  );
}

export function usePortfolioData() {
  return useContext(PortfolioDataContext);
}
