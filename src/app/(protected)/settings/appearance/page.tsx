"use client"

import { Button } from 'ikoncomponents'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from 'ikoncomponents'
import React, { useEffect, useState } from 'react'
import { useFont } from 'ikoncomponents'
import { useRadius } from 'ikoncomponents'
import { useTheme } from 'next-themes'
import ModeSelector from './components/mode-selector'

type FontName = "Poppins" | "Oswald" | "Outfit";

export default function Appearance() {
    const { font, setFont } = useFont();
    const { radius, setRadius } = useRadius();
    const { setTheme, theme, resolvedTheme } = useTheme();

    const [primaryColor, setPrimaryColor] = useState('#0f172b');
    const [secondaryColor, setSecondaryColor] = useState('#1b2336');
    const [tertiaryColor, setTertiaryColor] = useState('#010416');

    const [primaryChartColor, setChartPrimaryColor] = useState('#00bc7d');
    const [secondaryChartColor, setChartSecondaryColor] = useState('#fd9a00');
    const [tertiaryChartColor, setChartTertiaryColor] = useState('#ad46ff');

    const activeTheme = theme === "system" ? resolvedTheme : theme;

    const getLuminance = (hexColor: string): number => {
        const rgb = parseInt(hexColor.slice(1), 16);
        const r = (rgb >> 16) & 0xff;
        const g = (rgb >> 8) & 0xff;
        const b = (rgb >> 0) & 0xff;

        const [rs, gs, bs] = [r, g, b].map(c => {
            c = c / 255;
            return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });

        return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };

    const getContrastColor = (bgColor: string): string => {
        const luminance = getLuminance(bgColor);
        return luminance > 0.25 ? '#000000' : '#ffffff';
    };

    const applySavedColors = (p: string, s: string, t: string) => {
        document.documentElement.style.setProperty('--background', p);
        document.documentElement.style.setProperty('--secondary', s);
        document.documentElement.style.setProperty('--card', s);
        document.documentElement.style.setProperty('--popover', s);
        document.documentElement.style.setProperty('--muted', s);
        document.documentElement.style.setProperty('--sidebar', s);
        document.documentElement.style.setProperty('--btn-secondary', s);
        document.documentElement.style.setProperty('--accent', t);
        document.documentElement.style.setProperty('--sidebar-primary', t);
        document.documentElement.style.setProperty('--sidebar-accent', t);

        document.documentElement.style.setProperty('--foreground', getContrastColor(p));
        document.documentElement.style.setProperty('--secondary-foreground', getContrastColor(s));
        document.documentElement.style.setProperty('--card-foreground', getContrastColor(s));
        document.documentElement.style.setProperty('--popover-foreground', getContrastColor(s));
        document.documentElement.style.setProperty('--muted-foreground', getContrastColor(s));
        document.documentElement.style.setProperty('--sidebar-foreground', getContrastColor(s));
        document.documentElement.style.setProperty('--accent-foreground', getContrastColor(t));
        document.documentElement.style.setProperty('--sidebar-primary-foreground', getContrastColor(t));
        document.documentElement.style.setProperty('--sidebar-accent-foreground', getContrastColor(t));
    };

    const resetColors = () => {
        document.documentElement.style.removeProperty('--background');
        document.documentElement.style.removeProperty('--secondary');
        document.documentElement.style.removeProperty('--card');
        document.documentElement.style.removeProperty('--popover');
        document.documentElement.style.removeProperty('--muted');
        document.documentElement.style.removeProperty('--sidebar');
        document.documentElement.style.removeProperty('--btn-secondary');
        document.documentElement.style.removeProperty('--accent');
        document.documentElement.style.removeProperty('--sidebar-primary');
        document.documentElement.style.removeProperty('--sidebar-accent');

        document.documentElement.style.removeProperty('--foreground');
        document.documentElement.style.removeProperty('--secondary-foreground');
        document.documentElement.style.removeProperty('--card-foreground');
        document.documentElement.style.removeProperty('--popover-foreground');
        document.documentElement.style.removeProperty('--muted-foreground');
        document.documentElement.style.removeProperty('--sidebar-foreground');
        document.documentElement.style.removeProperty('--accent-foreground');
        document.documentElement.style.removeProperty('--sidebar-primary-foreground');
        document.documentElement.style.removeProperty('--sidebar-accent-foreground');

        document.documentElement.style.removeProperty('--chart-1');
        document.documentElement.style.removeProperty('--chart-2');
        document.documentElement.style.removeProperty('--chart-3');
        document.documentElement.style.removeProperty('--chart-4');
        document.documentElement.style.removeProperty('--chart-5');
    };

    const applyChartColors = (p: string, s: string, t: string) => {
        document.documentElement.style.setProperty('--chart-1', p);
        document.documentElement.style.setProperty('--chart-2', s);
        document.documentElement.style.setProperty('--chart-3', t);
        document.documentElement.style.setProperty('--chart-4', p);
        document.documentElement.style.setProperty('--chart-5', s);

    }

    useEffect(() => {
        const pColor = localStorage.getItem("primary") || primaryColor;
        const sColor = localStorage.getItem("secondary") || secondaryColor;
        const tColor = localStorage.getItem("tertiary") || tertiaryColor;

        const pChartColor = localStorage.getItem("primaryChart") || primaryChartColor;
        const sChartColor = localStorage.getItem("secondaryChart") || secondaryChartColor;
        const tChartColor = localStorage.getItem("tertiaryChart") || tertiaryChartColor;

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPrimaryColor(pColor);
        setSecondaryColor(sColor);
        setTertiaryColor(tColor);

        setChartPrimaryColor(pChartColor)
        setChartSecondaryColor(sChartColor)
        setChartTertiaryColor(tChartColor)

        if (activeTheme === "blue-dark") {
            document.documentElement.classList.add('blue-dark');
            applySavedColors(pColor, sColor, tColor);
            applyChartColors(pChartColor, sChartColor, tChartColor)
        } else {
            document.documentElement.classList.remove('blue-dark');
            resetColors();
        }
    }, [activeTheme]);

    const handleThemeChange = (newTheme: 'light' | 'dark' | 'blue-dark') => {
        setTheme(newTheme);
    };

    const handleColorChange = (color: string, type: 'primary' | 'secondary' | 'tertiary') => {
        if (activeTheme !== 'blue-dark') return;

        if (type === 'primary') {
            setPrimaryColor(color);
            localStorage.setItem("primary", color);
        } else if (type === 'secondary') {
            setSecondaryColor(color);
            localStorage.setItem("secondary", color);
        } else if (type === 'tertiary') {
            setTertiaryColor(color);
            localStorage.setItem("tertiary", color);
        }

        applySavedColors(
            type === 'primary' ? color : primaryColor,
            type === 'secondary' ? color : secondaryColor,
            type === 'tertiary' ? color : tertiaryColor
        );
    };

    const handleChartColorChange = (color: string, type: 'primary' | 'secondary' | 'tertiary') => {
        if (activeTheme !== 'blue-dark') return;

        if (type === 'primary') {
            setChartPrimaryColor(color);
            localStorage.setItem("primaryChart", color);
        } else if (type === 'secondary') {
            setChartSecondaryColor(color);
            localStorage.setItem("secondaryChart", color);
        } else if (type === 'tertiary') {
            setChartTertiaryColor(color);
            localStorage.setItem("tertiaryChart", color);
        }

        applyChartColors(
            type === 'primary' ? color : primaryChartColor,
            type === 'secondary' ? color : secondaryChartColor,
            type === 'tertiary' ? color : tertiaryChartColor
        );
    };






    return (
        <div className="py-4 space-y-4 w-full">
            <h1>Customize the appearance of the app and automatically switch between day and night themes</h1>

            <div className='grid grid-cols-2 gap-4' >
                <div className='space-y-2'>
                    <p className='font-semibold'>Font</p>

                    <Select
                        value={font}
                        onValueChange={(val: FontName) => setFont(val)}
                    >
                        <SelectTrigger className="w-3/4">
                            <SelectValue placeholder="Select font" />
                        </SelectTrigger>
                        <SelectContent className="w-full max-h-60 overflow-y-auto">
                            <SelectItem key="poppins" value="Poppins">
                                <span style={{ fontFamily: 'var(--font-poppins)' }}>
                                    Poppins
                                </span>
                            </SelectItem>
                            <SelectItem key="oswald" value="Oswald">
                                <span style={{ fontFamily: 'var(--font-oswald)' }}>
                                    Oswald
                                </span>
                            </SelectItem>
                            <SelectItem key="outfit" value="Outfit">
                                <span style={{ fontFamily: 'var(--font-outfit)' }}>
                                    Outfit
                                </span>
                            </SelectItem>
                        </SelectContent>
                    </Select>
                    <p>Select the font that you want to see in the application</p>
                </div>

                <div className='space-y-2'>
                    <p className='font-semibold'>Radius</p>
                    <div className='flex flex-row'>
                        <Button
                            variant={radius === 0 ? "default" : "ghost"}
                            className='border rounded-tr-none rounded-br-none py-1 px-4'
                            onClick={() => setRadius(0)}
                        >
                            0
                        </Button>
                        <Button
                            variant={radius === 0.25 ? "default" : "ghost"}
                            className='border rounded-none py-1 px-4'
                            onClick={() => setRadius(0.25)}
                        >
                            0.25
                        </Button>
                        <Button
                            variant={radius === 0.5 ? "default" : "ghost"}
                            className='border rounded-none py-1 px-4'
                            onClick={() => setRadius(0.5)}
                        >
                            0.5
                        </Button>
                        <Button
                            variant={radius === 0.75 ? "default" : "ghost"}
                            className='border rounded-none py-1 px-4'
                            onClick={() => setRadius(0.75)}
                        >
                            0.75
                        </Button>
                        <Button
                            variant={radius === 1 ? "default" : "ghost"}
                            className='border rounded-tl-none rounded-bl-none py-1 px-4'
                            onClick={() => setRadius(1)}
                        >
                            1
                        </Button>
                    </div>
                    <p>Select the radius that you want to see in the application</p>
                </div>

            </div>

            <div className='space-y-2'>
                <p className='font-semibold'>Theme</p>
                <p>Select the theme mode of the application</p>
                <div className="flex flex-col md:flex-row gap-3">
                    <ModeSelector
                        mode="light"
                        isActive={activeTheme === 'light'}
                        onClick={() => handleThemeChange('light')}
                    />
                    <ModeSelector
                        mode="dark"
                        isActive={activeTheme === 'dark'}
                        onClick={() => handleThemeChange('dark')}
                    />
                    <ModeSelector
                        mode="blue-dark"
                        isActive={activeTheme === 'blue-dark'}
                        onClick={() => handleThemeChange('blue-dark')}
                        customColors={{
                            primary: primaryColor,
                            secondary: secondaryColor,
                            tertiary: tertiaryColor
                        }}
                    />
                </div>
            </div>

            {activeTheme === 'blue-dark' ? <div className='space-y-2'>
                <p className='font-semibold'>Custom Theme</p>
                <div className='grid grid-cols-2 gap-4'>
                    <div className='space-y-2'>
                        <p>Select the colors for the custom theme</p>
                        <div className='border-2 p-3 space-y-2 rounded-lg'>
                            <div className='flex items-center gap-2 border p-3 bg-white text-black rounded-lg'>
                                <input
                                    type="color"
                                    value={primaryColor}
                                    onChange={(e) => handleColorChange(e.target.value, 'primary')}
                                    className="w-7 h-7 rounded-full cursor-pointer border border-border p-0 appearance-none"
                                />
                                <p>Primary</p>
                            </div>
                            <div className='flex items-center gap-2 border p-3 bg-white text-black rounded-lg'>
                                <input
                                    type="color"
                                    value={secondaryColor}
                                    onChange={(e) => handleColorChange(e.target.value, 'secondary')}
                                    className="w-7 h-7 rounded-full cursor-pointer border border-border p-0 appearance-none"
                                />
                                <p>Secondary</p>
                            </div>
                            <div className='flex items-center gap-2 border p-3 bg-white text-black rounded-lg'>
                                <input
                                    type="color"
                                    value={tertiaryColor}
                                    onChange={(e) => handleColorChange(e.target.value, 'tertiary')}
                                    className="w-7 h-7 rounded-full cursor-pointer border border-border p-0 appearance-none"
                                />
                                <p>Tertiary</p>
                            </div>
                        </div>
                    </div>

                    <div className='space-y-2'>
                        <p>Select the colors for the charts</p>
                        <div className='border-2 p-3 space-y-2 rounded-lg'>
                            <div className='flex items-center gap-2 border p-3 bg-white text-black rounded-lg'>
                                <input
                                    type="color"
                                    value={primaryChartColor}
                                    onChange={(e) => handleChartColorChange(e.target.value, 'primary')}
                                    className="w-7 h-7 rounded-full cursor-pointer border border-border p-0 appearance-none"
                                />
                                <p>Primary</p>
                            </div>
                            <div className='flex items-center gap-2 border p-3 bg-white text-black rounded-lg'>
                                <input
                                    type="color"
                                    value={secondaryChartColor}
                                    onChange={(e) => handleChartColorChange(e.target.value, 'secondary')}
                                    className="w-7 h-7 rounded-full cursor-pointer border border-border p-0 appearance-none"
                                />
                                <p>Secondary</p>
                            </div>
                            <div className='flex items-center gap-2 border p-3 bg-white text-black rounded-lg'>
                                <input
                                    type="color"
                                    value={tertiaryChartColor}
                                    onChange={(e) => handleChartColorChange(e.target.value, 'tertiary')}
                                    className="w-7 h-7 rounded-full cursor-pointer border border-border p-0 appearance-none"
                                />
                                <p>Tertiary</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div> : <></>}

        </div>
    )
}