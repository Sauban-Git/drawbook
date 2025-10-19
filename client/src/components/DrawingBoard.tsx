import React, { useRef, useState, useEffect } from "react";

const DrawingBoard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(4);

  // Stacks for undo and redo
  const undoStack = useRef<string[]>([]);
  const redoStack = useRef<string[]>([]);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    canvas.width = window.innerWidth * 0.8;
    canvas.height = window.innerHeight * 0.6;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctxRef.current = ctx;

    saveState(); // initial empty state
  }, []);

  // Save current canvas state
  const saveState = () => {
    if (!canvasRef.current) return;
    undoStack.current.push(canvasRef.current.toDataURL());
    // Clear redo stack on new action
    redoStack.current = [];
  };

  const restoreState = (dataUrl: string) => {
    if (!canvasRef.current || !ctxRef.current) return;
    const img = new Image();
    img.src = dataUrl;
    img.onload = () => {
      ctxRef.current!.clearRect(
        0,
        0,
        canvasRef.current!.width,
        canvasRef.current!.height,
      );
      ctxRef.current!.drawImage(img, 0, 0);
    };
  };

  const undo = () => {
    if (undoStack.current.length > 1) {
      const lastState = undoStack.current.pop()!;
      redoStack.current.push(lastState);
      const prevState = undoStack.current[undoStack.current.length - 1];
      restoreState(prevState);
    }
  };

  const redo = () => {
    if (redoStack.current.length > 0) {
      const nextState = redoStack.current.pop()!;
      restoreState(nextState);
      undoStack.current.push(nextState);
    }
  };

  const startDrawing = (x: number, y: number) => {
    if (!ctxRef.current) return;
    ctxRef.current.beginPath();
    ctxRef.current.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (x: number, y: number) => {
    if (!isDrawing || !ctxRef.current) return;
    ctxRef.current.lineTo(x, y);
    ctxRef.current.stroke();
  };

  const stopDrawing = () => {
    if (!ctxRef.current || !canvasRef.current) return;
    ctxRef.current.closePath();
    setIsDrawing(false);
    saveState(); // save canvas state after each stroke
  };

  const clearCanvas = () => {
    if (!canvasRef.current || !ctxRef.current) return;
    ctxRef.current.clearRect(
      0,
      0,
      canvasRef.current.width,
      canvasRef.current.height,
    );
    saveState();
  };

  const saveImage = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = "drawing.png";
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) =>
    startDrawing(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) =>
    draw(e.nativeEvent.offsetX, e.nativeEvent.offsetY);

  // Touch events
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    startDrawing(touch.clientX - rect.left, touch.clientY - rect.top);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    draw(touch.clientX - rect.left, touch.clientY - rect.top);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <h1 className="text-3xl font-semibold mb-4 text-gray-800">
        🎨 Drawing Board
      </h1>

      <canvas
        ref={canvasRef}
        className="border-2 border-gray-800 rounded-xl shadow-md bg-white cursor-crosshair touch-none"
        onMouseDown={handleMouseDown}
        onMouseUp={stopDrawing}
        onMouseMove={handleMouseMove}
        onMouseLeave={stopDrawing}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={stopDrawing}
      />

      <div className="flex flex-wrap items-center gap-4 mt-5">
        <label className="text-gray-700 font-medium">Color:</label>
        <input
          type="color"
          value={color}
          onChange={(e) => {
            setColor(e.target.value);
            if (ctxRef.current) ctxRef.current.strokeStyle = e.target.value;
          }}
          className="w-10 h-10 rounded-lg border border-gray-300 cursor-pointer"
        />

        <label className="text-gray-700 font-medium">Brush:</label>
        <input
          type="range"
          min={1}
          max={20}
          value={lineWidth}
          onChange={(e) => {
            setLineWidth(parseInt(e.target.value));
            if (ctxRef.current)
              ctxRef.current.lineWidth = parseInt(e.target.value);
          }}
          className="w-32"
        />

        <button
          onClick={undo}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          Undo
        </button>

        <button
          onClick={redo}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          Redo
        </button>

        <button
          onClick={clearCanvas}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          Clear
        </button>

        <button
          onClick={saveImage}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow transition"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default DrawingBoard;
