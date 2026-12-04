'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface CustomSelectOption {
  value: string;
  label: string;
  group?: string;
  disabled?: boolean;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: CustomSelectOption[];
  placeholder?: string;
  id?: string;
  ariaLabel?: string;
  hasError?: boolean;
  className?: string;
  variant?: 'light' | 'dark';
  accentColor?: string;
}

export function CustomSelect({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  id,
  ariaLabel,
  hasError = false,
  className = '',
  variant = 'light',
  accentColor = '#2EC4D6',
}: CustomSelectProps) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const listboxId = `${selectId}-listbox`;

  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);
  const isDark = variant === 'dark';

  // Close when clicking outside
  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', closeOnOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
    };
  }, [isOpen]);

  // Sync highlighted index when opened
  useEffect(() => {
    if (isOpen) {
      const idx = options.findIndex((opt) => opt.value === value);
      setHighlightedIndex(idx >= 0 ? idx : 0);
    }
  }, [isOpen, value, options]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (isOpen && listboxRef.current && highlightedIndex >= 0) {
      const listElement = listboxRef.current;
      const itemElement = listElement.querySelector<HTMLElement>(
        `[data-option-index="${highlightedIndex}"]`
      );
      if (itemElement) {
        itemElement.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex, isOpen]);

  const selectOption = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const moveOptionWithKeyboard = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        break;

      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) => {
          let next = prev + 1;
          while (next < options.length && options[next].disabled) {
            next++;
          }
          return next < options.length ? next : prev;
        });
        break;

      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => {
          let next = prev - 1;
          while (next >= 0 && options[next].disabled) {
            next--;
          }
          return next >= 0 ? next : prev;
        });
        break;

      case 'Enter':
      case ' ':
        e.preventDefault();
        if (
          highlightedIndex >= 0 &&
          highlightedIndex < options.length &&
          !options[highlightedIndex].disabled
        ) {
          selectOption(options[highlightedIndex].value);
        }
        break;

      case 'Tab':
        setIsOpen(false);
        break;

      default:
        break;
    }
  };

  // Group options if groups are defined
  const grouped = options.reduce<Record<string, CustomSelectOption[]>>((acc, opt) => {
    const grp = opt.group || '__default__';
    if (!acc[grp]) acc[grp] = [];
    acc[grp].push(opt);
    return acc;
  }, {});

  const hasGroups = Object.keys(grouped).some((k) => k !== '__default__');

  const buildOption = (option: CustomSelectOption, optionIndex: number) => {
    const isSelected = option.value === value;
    const isHighlighted = optionIndex === highlightedIndex;

    const optionStyle: React.CSSProperties | undefined = isDark
      ? isSelected
        ? { backgroundColor: `${accentColor}28`, color: '#F6F9FB' }
        : undefined
      : undefined;

    return (
      <li
        key={option.value}
        id={`${selectId}-opt-${option.value}`}
        role="option"
        aria-selected={isSelected}
        aria-disabled={option.disabled}
        data-option-index={optionIndex}
        onClick={() => {
          if (!option.disabled) {
            selectOption(option.value);
          }
        }}
        onMouseEnter={() => setHighlightedIndex(optionIndex)}
        style={optionStyle}
        className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer select-none ${
          isDark
            ? isSelected
              ? 'font-semibold text-[#F6F9FB]'
              : isHighlighted
                ? 'bg-[#163A5F] text-[#F6F9FB]'
                : 'text-[#F6F9FB]/85 hover:bg-[#163A5F]'
            : isSelected
              ? 'bg-[#DFF4F1] text-[#0A2540] font-semibold'
              : isHighlighted
                ? 'bg-[#EDF3F7] text-[#0A2540]'
                : 'text-[#0A2540]/85 hover:bg-[#EDF3F7]'
        } ${option.disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
      >
        <span className="truncate">{option.label}</span>
        {isSelected && (
          <Check
            className="h-4 w-4 shrink-0"
            style={{ color: isDark ? accentColor : '#158C9B' }}
          />
        )}
      </li>
    );
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full text-start ${className}`}
      onKeyDown={moveOptionWithKeyboard}
    >
      <button
        ref={triggerRef}
        type="button"
        id={selectId}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        aria-invalid={hasError}
        onClick={() => setIsOpen((prev) => !prev)}
        style={
          isOpen
            ? { borderColor: accentColor }
            : undefined
        }
        className={`group flex w-full items-center justify-between gap-3 border px-4 text-sm transition-[border-color,background-color,box-shadow] duration-150 focus:outline-none ${
          isDark
            ? `min-h-[46px] rounded-lg bg-[#0A2540] text-[#F6F9FB] focus:ring-1 focus:ring-[#F6F9FB]/25 ${
                hasError
                  ? 'border-[#F2A7A0]'
                  : isOpen
                    ? 'shadow-[0_0_0_1px_rgba(246,249,251,0.12)]'
                    : 'border-[#F6F9FB]/18 hover:border-[#F6F9FB]/35'
              }`
            : `h-12 rounded-xl focus:ring-2 focus:ring-[#2EC4D6]/40 ${
                hasError
                  ? 'border-red-400 bg-red-50/20 text-[#0A2540]'
                  : isOpen
                    ? 'border-[#2EC4D6] bg-[#F6F9FB] text-[#0A2540] shadow-sm'
                    : 'border-[#0A2540]/16 bg-[#EDF3F7]/50 text-[#0A2540] hover:border-[#0A2540]/30 hover:bg-[#EDF3F7]/80'
              }`
        }`}
      >
        <span
          className={`truncate font-medium ${
            isDark
              ? selectedOption
                ? 'text-[#F6F9FB]'
                : 'text-[#F6F9FB]/45'
              : selectedOption
                ? 'text-[#0A2540]'
                : 'text-[#0A2540]/50'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          } ${
            isDark
              ? 'text-[#F6F9FB]/65 group-hover:text-[#F6F9FB]'
              : 'text-[#0A2540]/60 group-hover:text-[#0A2540]'
          }`}
          style={isOpen ? { color: accentColor } : undefined}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className={`absolute inset-x-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-xl border ${
            isDark
              ? 'border-[#F6F9FB]/18 bg-[#0E2D4C] shadow-[0_22px_48px_-12px_rgba(4,14,26,0.75)]'
              : 'border-[#0A2540]/14 bg-[#F6F9FB] shadow-[0_16px_36px_-12px_rgba(10,37,64,0.18)]'
          }`}
        >
          <ul
            ref={listboxRef}
            id={listboxId}
            role="listbox"
            tabIndex={-1}
            className="sana-no-scrollbar max-h-64 overflow-y-auto p-1.5 focus:outline-none"
          >
            {hasGroups
              ? Object.entries(grouped).map(([groupName, groupOptions]) => (
                  <li key={groupName} role="presentation" className="py-1">
                    {groupName !== '__default__' && (
                      <div
                        className={`px-3 py-1.5 text-[11px] font-bold tracking-wide border-b mb-1 ${
                          isDark
                            ? 'text-[#F3D9C8] border-[#F6F9FB]/10'
                            : 'text-[#158C9B] border-[#0A2540]/8'
                        }`}
                      >
                        {groupName}
                      </div>
                    )}
                    <ul role="presentation" className="space-y-0.5">
                      {groupOptions.map((option) =>
                        buildOption(option, options.indexOf(option))
                      )}
                    </ul>
                  </li>
                ))
              : options.map((option, idx) => buildOption(option, idx))}
          </ul>
        </div>
      )}
    </div>
  );
}
