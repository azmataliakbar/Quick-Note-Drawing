import React from 'react';

interface FontSizeControlProps {
  size: number;
  onSizeChange: (size: number) => void;
}

export const FontSizeControl: React.FC<FontSizeControlProps> = ({ size, onSizeChange }) => {
  return (
    <div className="mb-4">
      <label
        htmlFor="font-size"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Font Size: {size}px
      </label>
      <input
        id="font-size"
        type="range"
        min="12"
        max="24"
        value={size}
        onChange={(e) => onSizeChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
      />
    </div>
  );
};
