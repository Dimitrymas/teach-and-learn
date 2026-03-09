import {ThemeProviderContext} from '@/components/ThemeProvider/context'
import {ThemeToggleContent} from "@/components/ThemeToggleContent.tsx";
import {Button} from '@/components/ui/button'
import {DropdownMenuItem} from "@/components/ui/dropdown-menu.tsx";
import {FC, useContext} from 'react'

interface ThemeToggleProps {
    mobile?: boolean
}

export const ThemeToggle: FC<ThemeToggleProps> = ({mobile}: ThemeToggleProps) => {
    const {theme, setTheme} = useContext(ThemeProviderContext)

    if (mobile) {
        return (
            <DropdownMenuItem className="flex" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
                <ThemeToggleContent text={theme === 'light' ? 'Dark Mode' : 'Light Mode'}/>
            </DropdownMenuItem>
        )
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            aria-label="Toggle theme"
            className={mobile ? "h-5" : undefined}
        >
            <ThemeToggleContent/>
        </Button>
    )
}
