import React from 'react';

interface BrushSizeControlProps {
  size: number;
  onSizeChange: (size: number) => void;
}

export const BrushSizeControl: React.FC<BrushSizeControlProps> = ({ size, onSizeChange }) => {
  return (
    <div className="mb-4">
      <label
        htmlFor="brush-size"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Brush Size: {size}px
      </label>
      <input
        id="brush-size"
        type="range"
        min="1"
        max="20"
        value={size}
        onChange={(e) => onSizeChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
      />
    </div>
  );
};
