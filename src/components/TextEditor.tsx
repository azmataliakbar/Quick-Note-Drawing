import React from 'react';

interface TextEditorProps {
  text: string;
  setText: (text: string) => void;
  textColor: string;
  fontSize: number;
}

export const TextEditor: React.FC<TextEditorProps> = ({
  text,
  setText,
  textColor,
  fontSize
}) => {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">Text Notes</h3>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Start typing your notes here..."
        className="w-full h-32 p-4 border-2 border-gray-300 rounded-lg resize-none focus:border-blue-500 focus:outline-none transition-colors"
        style={{ 
          color: textColor,
          fontSize: `${fontSize}px`,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontWeight: 'bold'
        }}
      />
    </div>
  );
};