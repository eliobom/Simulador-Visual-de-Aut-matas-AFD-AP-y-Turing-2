import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
import { Canvas } from './components/Canvas';
import { StatePanel } from './components/StatePanel';
import { TransitionPanel } from './components/TransitionPanel';
import { Toolbar } from './components/Toolbar';
import { InputPanel } from './components/InputPanel';
import { SimulationPanel } from './components/SimulationPanel';
import { State, Transition, AutomataType, AutomataDefinition, SimulationTrace, DFATransition, PDATransition, TuringTransition } from './types/automata';
import { exportAutomata, importAutomata } from './utils/fileHandlers';
import { simulateDFA } from './simulators/dfaSimulator';
import { simulatePDA } from './simulators/pdaSimulator';
import { simulateTuring } from './simulators/turingSimulator';


function App() {
  const [type, setType] = useState<AutomataType>('dfa');
  const [states, setStates] = useState<State[]>([]);
  const [transitions, setTransitions] = useState<Transition[]>([]);
  const [selectedStateId, setSelectedStateId] = useState<string | undefined>();
  const [selectedTransitionId, setSelectedTransitionId] = useState<string | undefined>();
  const [trace, setTrace] = useState<SimulationTrace | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isPlaying && trace && currentStep < trace.steps.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setIsPlaying(false);
    }
  }, [isPlaying, currentStep, trace]);

  const handleStateAdd = (position: { x: number; y: number }) => {
    const newState: State = {
      id: `q${states.length}`,
      label: `q${states.length}`,
      position,
      isInitial: states.length === 0,
      isFinal: false,
    };
    setStates([...states, newState]);
  };

  const handleStateClick = (stateId: string) => {
    setSelectedStateId(stateId);
    setSelectedTransitionId(undefined);
  };

  const handleStateUpdate = (stateId: string, updates: Partial<State>) => {
    setStates(
      states.map((state) => {
        if (state.id === stateId) {
          if (updates.isInitial) {
            return { ...state, ...updates };
          }
          return { ...state, ...updates };
        }
        if (updates.isInitial && state.isInitial) {
          return { ...state, isInitial: false };
        }
        return state;
      })
    );
  };

  const handleStateMove = (stateId: string, position: { x: number; y: number }) => {
    setStates(
      states.map((state) => (state.id === stateId ? { ...state, position } : state))
    );
  };

  const handleStateDelete = (stateId: string) => {
    setStates(states.filter((s) => s.id !== stateId));
    setTransitions(transitions.filter((t) => t.from !== stateId && t.to !== stateId));
    setSelectedStateId(undefined);
  };

  const handleAddTransition = () => {
    if (states.length < 2) {
      alert('Necesita al menos 2 estados para crear una transición');
      return;
    }

    const newTransition: Transition = {
      id: `t${transitions.length}`,
      from: states[0].id,
      to: states[1].id,
      ...(type === 'dfa'
        ? { symbol: '' }
        : type === 'pda'
        ? { inputSymbol: '', popSymbol: '', pushSymbol: '' }
        : { readSymbol: '', writeSymbol: '', direction: 'R' as const }),
    } as Transition;

    setTransitions([...transitions, newTransition]);
    setSelectedTransitionId(newTransition.id);
    setSelectedStateId(undefined);
  };

  const handleTransitionUpdate = (transitionId: string, updates: Partial<Transition>) => {
    setTransitions(
      transitions.map((t) => (t.id === transitionId ? { ...t, ...updates } : t))
    );
  };

  const handleTransitionDelete = (transitionId: string) => {
    setTransitions(transitions.filter((t) => t.id !== transitionId));
    setSelectedTransitionId(undefined);
  };

  const handleClear = () => {
    if (confirm('¿Está seguro de que desea limpiar todo?')) {
      setStates([]);
      setTransitions([]);
      setSelectedStateId(undefined);
      setSelectedTransitionId(undefined);
      setTrace(null);
      setCurrentStep(0);
    }
  };

  const handleExport = () => {
    const definition: AutomataDefinition = {
      type,
      states,
      transitions,
      alphabet: [],
    };

    const filename = `automata_${type}_${Date.now()}.json`;
    exportAutomata(definition, filename);
  };

  const handleImport = async (file: File) => {
    try {
      const definition = await importAutomata(file);
      setType(definition.type);
      setStates(definition.states);
      setTransitions(definition.transitions);
      setSelectedStateId(undefined);
      setSelectedTransitionId(undefined);
      setTrace(null);
      alert('Autómata importado correctamente');
    } catch (error) {
      alert((error as Error).message);
    }
  };

  const handleSimulate = (input: string) => {
    if (states.length === 0) {
      alert('Debe agregar estados antes de simular');
      return;
    }

    const initialState = states.find((s) => s.isInitial);
    if (!initialState) {
      alert('Debe marcar un estado como inicial');
      return;
    }

    let simulationTrace: SimulationTrace;

    if (type === 'dfa') {
      simulationTrace = simulateDFA(states, transitions as DFATransition[], input);
    } else if (type === 'pda') {
      simulationTrace = simulatePDA(states, transitions as PDATransition[], input);
    } else {
      simulationTrace = simulateTuring(states, transitions as TuringTransition[], input);
    }

    setTrace(simulationTrace);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const selectedState = states.find((s) => s.id === selectedStateId);
  const selectedTransition = transitions.find((t) => t.id === selectedTransitionId);

  const activeStateId = trace?.steps[currentStep]?.currentState;
  const activeTransitionId = undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Simulador Visual de Autómatas
              </h1>
              <p className="text-white/90 text-lg">
                Construye y simula AFD, Autómatas con Pila y Máquinas de Turing
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          <Toolbar
            type={type}
            onTypeChange={setType}
            onAddTransition={handleAddTransition}
            onClear={handleClear}
            onExport={handleExport}
            onImport={handleImport}
            canAddTransition={states.length >= 2}
          />

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <div className="xl:col-span-3 space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-200">
                <Canvas
                  states={states}
                  transitions={transitions}
                  type={type}
                  onStateAdd={handleStateAdd}
                  onStateClick={handleStateClick}
                  onStateMove={handleStateMove}
                  selectedStateId={selectedStateId}
                  activeStateId={activeStateId}
                  activeTransitionId={activeTransitionId}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputPanel
                  onSimulate={handleSimulate}
                  disabled={states.length === 0}
                />

                <SimulationPanel
                  trace={trace}
                  currentStep={currentStep}
                  onStepChange={setCurrentStep}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onReset={() => setCurrentStep(0)}
                  isPlaying={isPlaying}
                />
              </div>
            </div>

            <div className="space-y-6">
              {selectedState && (
                <StatePanel
                  state={selectedState}
                  onUpdate={(updates) => handleStateUpdate(selectedState.id, updates)}
                  onDelete={() => handleStateDelete(selectedState.id)}
                />
              )}

              {selectedTransition && (
                <TransitionPanel
                  type={type}
                  states={states}
                  fromState={selectedTransition.from}
                  toState={selectedTransition.to}
                  transitionData={selectedTransition}
                  onUpdate={(updates) =>
                    handleTransitionUpdate(selectedTransition.id, updates)
                  }
                  onDelete={() => handleTransitionDelete(selectedTransition.id)}
                  onFromStateChange={(stateId) =>
                    handleTransitionUpdate(selectedTransition.id, { from: stateId })
                  }
                  onToStateChange={(stateId) =>
                    handleTransitionUpdate(selectedTransition.id, { to: stateId })
                  }
                />
              )}

              {!selectedState && !selectedTransition && (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-lg p-6 border border-blue-200">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    Guía Rápida
                  </h3>
                  <ul className="space-y-3 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Clic en el canvas para agregar estados
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Arrastra estados para moverlos
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Selecciona un estado para editarlo
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Usa el botón Transición para crear conexiones
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      Ingresa una cadena y ejecuta la simulación
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
