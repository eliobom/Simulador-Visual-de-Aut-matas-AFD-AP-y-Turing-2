export type AutomataType = 'dfa' | 'pda' | 'turing';

export interface Position {
  x: number;
  y: number;
}

export interface State {
  id: string;
  label: string;
  position: Position;
  isInitial: boolean;
  isFinal: boolean;
}

export interface DFATransition {
  id: string;
  from: string;
  to: string;
  symbol: string;
}

export interface PDATransition {
  id: string;
  from: string;
  to: string;
  inputSymbol: string;
  popSymbol: string;
  pushSymbol: string;
}

export interface TuringTransition {
  id: string;
  from: string;
  to: string;
  readSymbol: string;
  writeSymbol: string;
  direction: 'L' | 'R';
}

export type Transition = DFATransition | PDATransition | TuringTransition;

export interface AutomataDefinition {
  type: AutomataType;
  states: State[];
  transitions: Transition[];
  alphabet: string[];
}

export interface SimulationStep {
  currentState: string;
  currentPosition?: number;
  tape?: string[];
  stack?: string[];
  symbol?: string;
  accepted: boolean;
  finished: boolean;
}

export interface SimulationTrace {
  steps: SimulationStep[];
  result: 'accepted' | 'rejected';
  inputString: string;
}
