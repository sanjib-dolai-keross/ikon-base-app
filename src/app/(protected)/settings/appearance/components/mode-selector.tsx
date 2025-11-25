"use client"
import React from 'react'

interface ModeSelectorProps {
    mode: 'light' | 'dark' | 'blue-dark';
    isActive: boolean;
    onClick: () => void;
    customColors?: {
        primary: string;
        secondary: string;
        tertiary: string;
    };
}

function ModeSelector({ mode, isActive, onClick, customColors }: ModeSelectorProps) {
    const getBackgroundColor = () => {
        if (mode === 'blue-dark' && customColors) return customColors.primary;
        if (mode === 'dark') return '#050505';
        return '#cbd5e1';
    };

    const getItemColor = () => {
        if (mode === 'blue-dark' && customColors) return customColors.secondary;
        if (mode === 'dark') return '#171717';
        return '#cbd5e1';
    };

    const getLabel = () => {
        if (mode === 'blue-dark') return 'Custom';
        if (mode === 'dark') return 'Dark';
        return 'Light';
    };

    return (
        <div className='flex flex-col gap-2 w-[250px]'>
            <div
                className={`flex justify-between w-full p-2 cursor-pointer rounded-lg transition-all ${isActive ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-muted-foreground/50'
                    }`}
                onClick={onClick}
            >
                <div
                    className="flex flex-col items-center gap-3 rounded-md p-3 w-full"
                    style={{ backgroundColor: getBackgroundColor() }}
                >
                    {[1, 2, 3].map((v) =>
                        <div className='flex items-center gap-3 bg-white w-full p-2 rounded-md' key={v}>
                            <div
                                className="w-7 h-7 rounded-full"
                                style={{ backgroundColor: getItemColor() }}
                            ></div>
                            <div className='flex flex-col flex-grow gap-1'>
                                <div
                                    className="h-3 rounded-xl w-[80%]"
                                    style={{ backgroundColor: getItemColor() }}
                                ></div>
                                <div
                                    className="h-3 rounded-xl"
                                    style={{ backgroundColor: getItemColor() }}
                                ></div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className='flex items-center justify-center font-medium'>
                {getLabel()}
            </div>
        </div>
    )
}

export default ModeSelector