import { State } from '../types/automata';
import { Trash2, Circle } from 'lucide-react';

interface StatePanelProps {
  state: State;
  onUpdate: (updates: Partial<State>) => void;
  onDelete: () => void;
}

export function StatePanel({ state, onUpdate, onDelete }: StatePanelProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Circle className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-800">Estado {state.label}</h3>
        </div>
        <button
          onClick={onDelete}
          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Eliminar estado"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Etiqueta
          </label>
          <input
            type="text"
            value={state.label}
            onChange={(e) => onUpdate({ label: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isInitial"
            checked={state.isInitial}
            onChange={(e) => onUpdate({ isInitial: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="isInitial" className="text-sm font-medium text-gray-700">
            Estado Inicial
          </label>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isFinal"
            checked={state.isFinal}
            onChange={(e) => onUpdate({ isFinal: e.target.checked })}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="isFinal" className="text-sm font-medium text-gray-700">
            Estado Final (Aceptación)
          </label>
        </div>
      </div>
    </div>
  );
}
