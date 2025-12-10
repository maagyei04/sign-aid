"use client"

import React, { createContext, useContext, useState } from "react"

type Role = "doctor" | "patient"

interface DashboardContextType {
    role: Role
    setRole: (role: Role) => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
    const [role, setRole] = useState<Role>("doctor")

    return (
        <DashboardContext.Provider value={{ role, setRole }}>
            {children}
        </DashboardContext.Provider>
    )
}

export function useDashboard() {
    const context = useContext(DashboardContext)
    if (context === undefined) {
        throw new Error("useDashboard must be used within a DashboardProvider")
    }
    return context
}
