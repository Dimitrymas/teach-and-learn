import {createContext} from "react"


export type Theme = "dark" | "light" | "system"

type IThemeProviderContext = {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const initialState: IThemeProviderContext = {
    theme: "system",
    setTheme: () => null,
}

export const ThemeProviderContext = createContext<IThemeProviderContext>(initialState)