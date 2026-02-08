'use client';

import { useState, useRef, useEffect } from 'react';

interface DropdownOption {
    value: string;
    label: string;
}

interface CustomDropdownProps {
    options: DropdownOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    label?: string;
    optional?: boolean;
}

export default function CustomDropdown({
    options,
    value,
    onChange,
    placeholder = 'Select an option',
    label,
    optional = false
}: CustomDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find(opt => opt.value === value);

    const handleSelect = (optionValue: string) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    return (
        <div style={{ marginBottom: '24px', textAlign: 'left' }}>
            {label && (
                <label style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#333',
                    marginBottom: '8px'
                }}>
                    {label} {optional && <span style={{ color: '#999', fontWeight: '400' }}>(optional)</span>}
                </label>
            )}

            <div ref={dropdownRef} style={{ position: 'relative' }}>
                {/* Dropdown Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{
                        width: '100%',
                        padding: '16px 48px 16px 20px',
                        border: `2px solid ${isOpen ? '#ff4081' : '#ffc1d4'}`,
                        borderRadius: '24px',
                        fontSize: '16px',
                        fontWeight: '500',
                        background: isOpen ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.9)',
                        transition: 'all 0.3s ease',
                        outline: 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        color: value ? '#333' : '#999',
                        position: 'relative',
                        boxShadow: isOpen
                            ? '0 0 0 4px rgba(255, 64, 129, 0.1), 0 0 20px rgba(255, 64, 129, 0.2)'
                            : 'none'
                    }}
                    onMouseEnter={(e) => {
                        if (!isOpen) {
                            e.currentTarget.style.borderColor = '#ff9dbf';
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 1)';
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 64, 129, 0.15)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (!isOpen) {
                            e.currentTarget.style.borderColor = '#ffc1d4';
                            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }
                    }}
                >
                    {selectedOption ? selectedOption.label : placeholder}

                    {/* Arrow Icon */}
                    <span style={{
                        position: 'absolute',
                        right: '16px',
                        top: '50%',
                        transform: `translateY(-50%) rotate(${isOpen ? '180deg' : '0deg'})`,
                        transition: 'transform 0.3s ease',
                        fontSize: '20px',
                        color: '#ff4081'
                    }}>
                        ▼
                    </span>
                </button>

                {/* Dropdown Menu */}
                {isOpen && (
                    <div style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        left: 0,
                        right: 0,
                        background: 'white',
                        border: '2px solid #ff4081',
                        borderRadius: '20px',
                        boxShadow: '0 10px 40px rgba(255, 64, 129, 0.25)',
                        zIndex: 1000,
                        maxHeight: '280px',
                        overflowY: 'auto',
                        animation: 'slideDown 0.3s ease-out'
                    }}>
                        {options.map((option, index) => (
                            <div
                                key={option.value}
                                onClick={() => handleSelect(option.value)}
                                style={{
                                    padding: '14px 20px',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s ease',
                                    background: value === option.value ? '#fff5f7' : 'white',
                                    color: value === option.value ? '#f50057' : '#333',
                                    fontWeight: value === option.value ? '600' : '500',
                                    borderBottom: index < options.length - 1 ? '1px solid #ffe0e8' : 'none',
                                    fontSize: '15px'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = '#fff5f7';
                                    e.currentTarget.style.paddingLeft = '24px';
                                }}
                                onMouseLeave={(e) => {
                                    if (value !== option.value) {
                                        e.currentTarget.style.background = 'white';
                                    }
                                    e.currentTarget.style.paddingLeft = '20px';
                                }}
                            >
                                {option.label}
                                {value === option.value && (
                                    <span style={{
                                        float: 'right',
                                        color: '#ff4081',
                                        fontSize: '18px'
                                    }}>
                                        ✓
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add animation keyframes */}
            <style jsx>{`
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    );
}
