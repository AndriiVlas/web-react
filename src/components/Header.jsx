import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router'
import { toggleTheme } from '../features/theme/themeSlice';

export default function Header() {
    const mode = useSelector((state) => state.theme.mode);
    const dispatch = useDispatch();

    useEffect(() => {
        document.documentElement.dataset.theme = mode;
    }, [mode]);

    const baseClass = "nav__link";

    function getNavLinkClass({isActive, isPending}) {
        let classes = baseClass;
        if (isPending) {
            classes += " nav__link--pending";
        }
        if (isActive) {
            classes += " nav__link--active";
        }
        return classes;
    }

    return (
        <header className="header">
            <h1 className="flex justify-between text-(--brand) pl-5 my-4 text-xl">Лабораторна робота № 13</h1>
            <div className="flex justify-between space-x-6">
                <nav className="nav gap-3" aria-label="Головна навігація">
                    <NavLink className={getNavLinkClass} to="/" end>Головна</NavLink>
                    <NavLink className={getNavLinkClass} to="/about">Про нас</NavLink>
                    <NavLink className={getNavLinkClass} to="/contacts">Контакти</NavLink>
                </nav>
                <button id="theme-toggle"
                    className="
                        p-4 mr-5 mb-3 rounded-full
                        bg-(--surface) hover:bg-(--brand-100)
                        text-(--fg-muted) hover:text-(--fg)
                        transition duration-300 ease-in-out
                        focus:outline-none focus:ring-2 focus:ring-(--fg)
                        border-0 cursor-pointer"
                    type="button"
                    aria-label="Переключити тему"
                    onClick={() => dispatch(toggleTheme())}>
                    {mode === 'light' ? 
                    (<svg id="sun-icon" className="h-8 w-8 block dark:block" xmlns="http://www.w3.org/2000/svg"
                    fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4
                    12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16.5
                    12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                    </svg>) :
                    (<svg id="moon-icon" className="h-8 w-8 block dark:block" xmlns="http://www.w3.org/2000/svg"
                    fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118
                    15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.585.732-3.755A9.726 9.726 0 002.25 12c0 5.385 4.365 9.75
                    9.75 9.75s9.75-4.365 9.75-9.75c0-.85-.147-1.67-.418-2.438z" />
                    </svg>)}
                </button>
            </div>
        </header>
    )
}