
'use client';
import { createContext } from 'react';
import { useAppData } from './app-data';

// This is a placeholder context. The real value is provided by the hook.
export const AppDataContext = createContext<ReturnType<typeof useAppData> | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
    const data = useAppData();
    return (
        <AppDataContext.Provider value={data}>
            {children}
        </AppDataContext.Provider>
    );
}
