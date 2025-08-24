'use client';

import { Brush, Type, Download, FileText } from 'lucide-react';
import { useState, useRef } from 'react';
import { BrushSizeControl } from './components/BrushSizeControl';
import { ColorPalette } from './components/ColorPalette';
import { DrawingCanvas } from './components/DrawingCanvas';
import { FontSizeControl } from './components/FontSizeControl';
import { TextEditor } from './components/TextEditor';
import { ThemeSelector } from './components/ThemeSelector';

const drawingColors = [
  '#000000', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9', '#F8C471'
];

const textColors = [
  '#000000', '#2C3E50', '#E74C3C', '#3498DB', '#2ECC71', '#F39C12',
  '#9B59B6', '#1ABC9C', '#E67E22', '#34495E', '#E91E63', '#FF5722'
];

const themes = [
  { name: 'Forest', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', primary: '#4facfe' },
  { name: 'Aurora', gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', primary: '#a8edea' },
  { name: 'Sunset', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', primary: '#f093fb' },
  { name: 'Cosmic', gradient: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)', primary: '#d299c2' },
  { name: 'Tropical', gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)', primary: '#89f7fe' },
  { name: 'Lavender', gradient: 'linear-gradient(135deg, #ebbba7 0%, #cfc7f8 100%)', primary: '#ebbba7' },
  { name: 'Ocean', gradient: 'linear-gradient(135deg, #7d9be0 0%, #8a6bc9 100%)', primary: '#7d9be0' },
  { name: 'Peachy', gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', primary: '#ffecd2' }
];

function App() {
  const [drawingColor, setDrawingColor] = useState(drawingColors[0]);
  const [textColor, setTextColor] = useState(textColors[0]);
  const [brushSize, setBrushSize] = useState(3);
  const [fontSize, setFontSize] = useState(16);
  const [text, setText] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(themes[0]);
  const [activeTab, setActiveTab] = useState<'draw' | 'text'>('text');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Save as TXT file
  const saveAsTxt = () => {
    const noteContent = text;
    const blob = new Blob([noteContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quick-note-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Save as PNG file
  const saveAsPng = () => {
    if (activeTab === 'text') {
      // For text notes, create a styled image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      if (!ctx) return;
      
      // Set canvas dimensions
      canvas.width = 800;
      canvas.height = 600;
      
      // Draw background gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, selectedTheme.primary);
      gradient.addColorStop(1, selectedTheme.primary + '80');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw text content
      ctx.font = `${fontSize}px Inter, system-ui, -apple-system, sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textBaseline = 'top';
      
      // Wrap text to fit canvas
      const maxWidth = canvas.width - 40;
      const lineHeight = fontSize * 1.5;
      let y = 50;
      
      const words = text.split(' ');
      let line = '';
      
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        
        if (testWidth > maxWidth && i > 0) {
          ctx.fillText(line, 20, y);
          line = words[i] + ' ';
          y += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, 20, y);
      
      // Add timestamp
      ctx.font = '14px Inter, system-ui, -apple-system, sans-serif';
      ctx.fillStyle = '#000000';
      ctx.fillText(`Created: ${new Date().toLocaleString()}`, 20, canvas.height - 40);
      
      // Convert to image and download
      const imgData = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = imgData;
      a.download = `quick-note-${Date.now()}.png`;
      a.click();
    } else {
      // For drawings, save the canvas directly
      if (canvasRef.current) {
        const imgData = canvasRef.current.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = imgData;
        a.download = `quick-drawing-${Date.now()}.png`;
        a.click();
      }
    }
  };

  return (
    <div
      className="min-h-screen transition-all duration-500 ease-in-out"
      style={{ background: selectedTheme.gradient }}
    >
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg mb-2 animate-pulse">
            Quick Note
          </h1>
          
          <p className="text-white/80 text-lg drop-shadow-md">
            Capture your thoughts with text and drawings
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 mb-8">
            
            {/* Theme Selector */}
            <ThemeSelector 
              themes={themes}
              selectedTheme={selectedTheme}
              onThemeSelect={setSelectedTheme}
            />

            {/* Tab Navigation */}
            <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('text')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all duration-200 ${
                  activeTab === 'text'
                    ? 'bg-white shadow-md text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Type size={20} />
                <span className="font-medium">Text Notes</span>
              </button>
              <button
                onClick={() => setActiveTab('draw')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all duration-200 ${
                  activeTab === 'draw'
                    ? 'bg-white shadow-md text-blue-600'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <Brush size={20} />
                <span className="font-medium">Drawing</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Controls Panel */}
              <div className="lg:col-span-1 space-y-6">
                {activeTab === 'text' ? (
                  <>
                    <ColorPalette
                      colors={textColors}
                      selectedColor={textColor}
                      onColorSelect={setTextColor}
                      label="Text Color"
                    />
                    <FontSizeControl 
                      size={fontSize}
                      onSizeChange={setFontSize}
                    />
                  </>
                ) : (
                  <>
                    <ColorPalette
                      colors={drawingColors}
                      selectedColor={drawingColor}
                      onColorSelect={setDrawingColor}
                      label="Drawing Color"
                    />
                    <BrushSizeControl 
                      size={brushSize}
                      onSizeChange={setBrushSize}
                    />
                  </>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={saveAsTxt}
                    disabled={activeTab !== 'text'}
                    className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-colors shadow-lg ${
                      activeTab === 'text'
                        ? 'bg-blue-500 text-white hover:bg-blue-600'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    <FileText size={18} />
                    Save as TXT
                  </button>
                  <button
                    onClick={saveAsPng}
                    className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition-colors shadow-lg"
                  >
                    <Download size={18} />
                    Save as PNG
                  </button>
                </div>
              </div>

              {/* Content Panel */}
              <div className="lg:col-span-2">
                {activeTab === 'text' ? (
                  <TextEditor
                    text={text}
                    setText={setText}
                    textColor={textColor}
                    fontSize={fontSize}
                  />
                ) : (
                  <DrawingCanvas
                    color={drawingColor}
                    brushSize={brushSize}
                    ref={canvasRef}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center">
            <p className="text-white/90 text-sm drop-shadow-md">
              Designed By: <span className="font-bold text-white">Azmat Ali</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;