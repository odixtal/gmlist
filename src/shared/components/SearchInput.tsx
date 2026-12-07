import type { ChangeEvent } from 'react';

interface SearchInputProps {
    value: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void;
    disabled?: boolean;
    placeholder?: string;
}

export function SearchInput({ value, onChange, placeholder, disabled }: SearchInputProps) {
    return (
        <input
            type="search"
            aria-label="Поиск игр"
            disabled={disabled}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="search-input"
        />
    );
}