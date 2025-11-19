import { useState } from 'react';
import { Play } from 'lucide-react';

interface InputPanelProps {
  onSimulate: (input: string) => void;
  disabled?: boolean;
}

export function InputPanel({ onSimulate, disabled }: InputPanelProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSimulate(input);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cadena de entrada:
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ingrese la cadena a validar..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
            disabled={disabled}
          />
          <p className="mt-1 text-xs text-gray-500">
            Deje vacío para probar con cadena vacía
          </p>
        </div>

        <button
          type="submit"
          disabled={disabled}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-4 h-4" />
          Ejecutar Simulación
        </button>
      </form>
    </div>
  );
}
