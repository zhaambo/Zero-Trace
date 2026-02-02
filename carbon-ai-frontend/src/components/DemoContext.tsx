'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiClient } from '@/lib/api-client';
import type { BackendStatus } from '@/types';

type UserRole = 'Fleet Manager' | 'Driver' | 'City Planner';

interface DemoContextType {
    role: UserRole;
    setRole: (role: UserRole) => void;
    driverId: number;
    setDriverId: (id: number) => void;
    tripId: number;
    setTripId: (id: number) => void;
    backendStatus: BackendStatus;
    useSampleValues: () => void;
    refreshBackendStatus: () => Promise<void>;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

interface DemoProviderProps {
    children: ReactNode;
}

export function DemoProvider({ children }: DemoProviderProps) {
    const [role, setRole] = useState<UserRole>('Fleet Manager');
    const [driverId, setDriverId] = useState<number>(1);
    const [tripId, setTripId] = useState<number>(1);
    const [backendStatus, setBackendStatus] = useState<BackendStatus>({ status: 'offline' });

    const refreshBackendStatus = async () => {
        const status = await apiClient.checkStatus();
        setBackendStatus(status);
    };

    const useSampleValues = () => {
        setDriverId(12);
        setTripId(42);
    };

    // Check backend status on mount and periodically
    useEffect(() => {
        refreshBackendStatus();
        const interval = setInterval(refreshBackendStatus, 30000); // Every 30 seconds
        return () => clearInterval(interval);
    }, []);

    return (
        <DemoContext.Provider
            value={{
                role,
                setRole,
                driverId,
                setDriverId,
                tripId,
                setTripId,
                backendStatus,
                useSampleValues,
                refreshBackendStatus,
            }}
        >
            {children}
        </DemoContext.Provider>
    );
}

export function useDemoContext() {
    const context = useContext(DemoContext);
    if (context === undefined) {
        throw new Error('useDemoContext must be used within a DemoProvider');
    }
    return context;
}
