import { State, AutomataType } from '../types/automata';
import { ArrowRight, Trash2 } from 'lucide-react';

interface TransitionPanelProps {
  type: AutomataType;
  states: State[];
  fromState: string;
  toState: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transitionData: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onUpdate: (data: any) => void;
  onDelete: () => void;
  onFromStateChange: (stateId: string) => void;
  onToStateChange: (stateId: string) => void;
}

export function TransitionPanel({
  type,
  states,
  fromState,
  toState,
  transitionData,
  onUpdate,
  onDelete,
  onFromStateChange,
  onToStateChange,
}: TransitionPanelProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ArrowRight className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-800">Transición</h3>
        </div>
        <button
          onClick={onDelete}
          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Eliminar transición"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Desde Estado
            </label>
            <select
              value={fromState}
              onChange={(e) => onFromStateChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {states.map((state) => (
                <option key={state.id} value={state.id}>
                  {state.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Hacia Estado
            </label>
            <select
              value={toState}
              onChange={(e) => onToStateChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {states.map((state) => (
                <option key={state.id} value={state.id}>
                  {state.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {type === 'dfa' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Símbolo de Entrada
            </label>
            <input
              type="text"
              maxLength={1}
              value={transitionData.symbol || ''}
              onChange={(e) => onUpdate({ symbol: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="a, b, 0, 1..."
            />
          </div>
        )}

        {type === 'pda' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Símbolo de Entrada
              </label>
              <input
                type="text"
                maxLength={1}
                value={transitionData.inputSymbol || ''}
                onChange={(e) => onUpdate({ ...transitionData, inputSymbol: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="a, b, ε..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Símbolo a Desapilar (Pop)
              </label>
              <input
                type="text"
                maxLength={1}
                value={transitionData.popSymbol || ''}
                onChange={(e) => onUpdate({ ...transitionData, popSymbol: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Z, A, ε..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Símbolo a Apilar (Push)
              </label>
              <input
                type="text"
                value={transitionData.pushSymbol || ''}
                onChange={(e) => onUpdate({ ...transitionData, pushSymbol: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Z, AA, ε..."
              />
            </div>
          </>
        )}

        {type === 'turing' && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Símbolo Leído
              </label>
              <input
                type="text"
                maxLength={1}
                value={transitionData.readSymbol || ''}
                onChange={(e) => onUpdate({ ...transitionData, readSymbol: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0, 1, _..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Símbolo Escrito
              </label>
              <input
                type="text"
                maxLength={1}
                value={transitionData.writeSymbol || ''}
                onChange={(e) => onUpdate({ ...transitionData, writeSymbol: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="0, 1, _..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dirección del Cabezal
              </label>
              <select
                value={transitionData.direction || 'R'}
                onChange={(e) => onUpdate({ ...transitionData, direction: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="L">Izquierda (L)</option>
                <option value="R">Derecha (R)</option>
              </select>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
