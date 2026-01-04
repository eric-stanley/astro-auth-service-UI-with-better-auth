import React, { createContext, useContext, useEffect, useState } from "react"

export type Theme = "default" | "dark" | "violet" | "emerald"

interface ThemeProviderProps {
    children: React.ReactNode
    defaultTheme?: Theme
    storageKey?: string
}

interface ThemeProviderState {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
    theme: "default",
    setTheme: () => null,
}

const ThemeContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
    children,
    defaultTheme = "default",
    storageKey = "vite-ui-theme",
}: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window !== "undefined" && localStorage.getItem(storageKey)) {
            return localStorage.getItem(storageKey) as Theme
        }
        return defaultTheme
    })

    useEffect(() => {
        const root = window.document.documentElement

        // Remove old themes
        root.classList.remove("dark", "violet", "emerald")

        // Add new theme
        if (theme !== "default") {
            root.classList.add(theme)
        }

        if (typeof window !== "undefined") {
            localStorage.setItem(storageKey, theme)
        }
    }, [theme, storageKey])

    const value = {
        theme,
        setTheme: (theme: Theme) => {
            setTheme(theme)
        },
    }

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)

    if (context === undefined)
        throw new Error("useTheme must be used within a ThemeProvider")

    return context
}
