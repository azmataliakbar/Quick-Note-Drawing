import React from 'react';

interface Theme {
  name: string;
  gradient: string;
  primary: string;
}

interface ThemeSelectorProps {
  themes: Theme[];
  selectedTheme: Theme;
  onThemeSelect: (theme: Theme) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  themes,
  selectedTheme,
  onThemeSelect
}) => {
  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-3">Theme</label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {themes.map((theme) => (
          <button
            key={theme.name}
            onClick={() => onThemeSelect(theme)}
            className={`h-12 rounded-lg transition-all duration-200 hover:scale-105 ${
              selectedTheme.name === theme.name 
                ? 'ring-2 ring-gray-800 scale-105' 
                : 'hover:ring-2 hover:ring-gray-400'
            }`}
            style={{ background: theme.gradient }}
            aria-label={`Select ${theme.name} theme`}
          >
            <span className="text-white text-xs font-medium drop-shadow-sm">
              {theme.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};