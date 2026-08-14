import React from 'react';
import { C } from '../styles/design-tokens';

interface SearchBarProps {
  search: string;
  onSearchChange: (val: string) => void;
  categories: string[];
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  placeholder?: string;
}

export default function SearchBar({
  search,
  onSearchChange,
  categories,
  activeCategory,
  onCategoryChange,
  placeholder = 'Search...',
}: SearchBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        marginBottom: 36,
      }}
    >
      {/* Search Input */}
      <div style={{ position: 'relative', width: '100%', maxWidth: 540 }}>
        <input
          type="text"
          className="form-input"
          placeholder={placeholder}
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
          style={{
            paddingLeft: 42,
            paddingRight: search ? 36 : 16,
            height: 48,
            borderRadius: 12,
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          }}
        />
        <svg
          style={{
            position: 'absolute',
            left: 14,
            top: 14,
            width: 20,
            height: 20,
            color: C.textDim,
            pointerEvents: 'none',
          }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>

        {search && (
          <button
            onClick={() => onSearchChange('')}
            style={{
              position: 'absolute',
              right: 12,
              top: 13,
              width: 22,
              height: 22,
              borderRadius: '50%',
              background: '#e5e5e5',
              border: 'none',
              color: '#737373',
              fontSize: 12,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Filter Category Pills */}
      {categories.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '7px 16px',
                  borderRadius: 100,
                  border: `1px solid ${isActive ? '#1a1a1a' : C.border}`,
                  backgroundColor: isActive ? '#1a1a1a' : '#ffffff',
                  color: isActive ? '#ffffff' : C.textMuted,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  letterSpacing: '0.02em',
                }}
                className={!isActive ? 'hover:border-neutral-500 hover:text-black' : ''}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
