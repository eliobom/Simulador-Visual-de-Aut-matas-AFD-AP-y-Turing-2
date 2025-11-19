import { Play, Pause, RotateCcw, PlayCircle } from 'lucide-react';
import { SimulationTrace } from '../types/automata';

interface SimulationPanelProps {
  trace: SimulationTrace | null;
  currentStep: number;
  onStepChange: (step: number) => void;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  isPlaying: boolean;
}

export function SimulationPanel({
  trace,
  currentStep,
  onStepChange,
  onPlay,
  onPause,
  onReset,
  isPlaying,
}: SimulationPanelProps) {
  if (!trace) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center text-gray-500">
          <PlayCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Ingrese una cadena y ejecute la simulación</p>
        </div>
      </div>
    );
  }

  const step = trace.steps[currentStep];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">Simulación</h3>
        <div
          className={`px-4 py-2 rounded-lg font-semibold ${
            trace.result === 'accepted'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {trace.result === 'accepted' ? 'ACEPTADA' : 'RECHAZADA'}
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <span className="text-sm font-medium text-gray-700">Cadena de entrada:</span>
          <div className="mt-1 font-mono text-lg bg-gray-50 px-3 py-2 rounded border">
            {trace.inputString || '(vacío)'}
          </div>
        </div>

        {step.stack && (
          <div>
            <span className="text-sm font-medium text-gray-700">Pila:</span>
            <div className="mt-1 flex flex-col-reverse gap-1 bg-gray-50 px-3 py-2 rounded border min-h-[100px]">
              {step.stack.length === 0 ? (
                <div className="text-gray-400 text-center">(vacío)</div>
              ) : (
                step.stack.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-blue-100 border border-blue-300 px-3 py-1 rounded font-mono text-center"
                  >
                    {item}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {step.tape && (
          <div>
            <span className="text-sm font-medium text-gray-700">Cinta:</span>
            <div className="mt-1 flex gap-1 overflow-x-auto bg-gray-50 px-3 py-2 rounded border">
              {step.tape.map((symbol, idx) => (
                <div
                  key={idx}
                  className={`min-w-[40px] h-10 flex items-center justify-center border-2 font-mono ${
                    idx === step.currentPosition
                      ? 'bg-yellow-100 border-yellow-500'
                      : 'bg-white border-gray-300'
                  }`}
                >
                  {symbol}
                </div>
              ))}
            </div>
            <div className="mt-1 text-sm text-gray-600">
              Posición del cabezal: {step.currentPosition}
            </div>
          </div>
        )}

        <div>
          <span className="text-sm font-medium text-gray-700">Estado actual:</span>
          <div className="mt-1 text-lg font-semibold text-blue-600">{step.currentState}</div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Paso {currentStep + 1} de {trace.steps.length}</span>
        </div>

        <input
          type="range"
          min="0"
          max={trace.steps.length - 1}
          value={currentStep}
          onChange={(e) => onStepChange(Number(e.target.value))}
          className="w-full"
        />

        <div className="flex gap-2">
          <button
            onClick={onReset}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reiniciar
          </button>

          <button
            onClick={() => onStepChange(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ← Anterior
          </button>

          {isPlaying ? (
            <button
              onClick={onPause}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              <Pause className="w-4 h-4" />
              Pausar
            </button>
          ) : (
            <button
              onClick={onPlay}
              disabled={currentStep === trace.steps.length - 1}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" />
              Reproducir
            </button>
          )}

          <button
            onClick={() => onStepChange(Math.min(trace.steps.length - 1, currentStep + 1))}
            disabled={currentStep === trace.steps.length - 1}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}
