import { Plus, Trash2, Download, Upload, Save } from 'lucide-react';
import { AutomataType } from '../types/automata';

interface ToolbarProps {
  type: AutomataType;
  onTypeChange: (type: AutomataType) => void;
  onAddTransition: () => void;
  onClear: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onSave?: () => void;
  canAddTransition: boolean;
}

export function Toolbar({
  type,
  onTypeChange,
  onAddTransition,
  onClear,
  onExport,
  onImport,
  onSave,
  canAddTransition,
}: ToolbarProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
      e.target.value = '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Tipo:</label>
          <select
            value={type}
            onChange={(e) => onTypeChange(e.target.value as AutomataType)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="dfa">AFD (Autómata Finito)</option>
            <option value="pda">AP (Autómata con Pila)</option>
            <option value="turing">MT (Máquina de Turing)</option>
          </select>
        </div>

        <div className="flex-1 flex gap-2 justify-end flex-wrap">
          <button
            onClick={onAddTransition}
            disabled={!canAddTransition}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Agregar transición"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Transición</span>
          </button>

          {onSave && (
            <button
              onClick={onSave}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              title="Guardar"
            >
              <Save className="w-4 h-4" />
              <span className="hidden sm:inline">Guardar</span>
            </button>
          )}

          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
            title="Exportar"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Exportar</span>
          </button>

          <label className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors cursor-pointer">
            <Upload className="w-4 h-4" />
            <span className="hidden sm:inline">Importar</span>
            <input
              type="file"
              accept=".json"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <button
            onClick={onClear}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            title="Limpiar todo"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Limpiar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
