import { State, DFATransition, SimulationTrace, SimulationStep } from '../types/automata';

export function simulateDFA(
  states: State[],
  transitions: DFATransition[],
  inputString: string
): SimulationTrace {
  const steps: SimulationStep[] = [];

  const initialState = states.find((s) => s.isInitial);
  if (!initialState) {
    return {
      steps: [],
      result: 'rejected',
      inputString,
    };
  }

  let currentState = initialState.id;

  steps.push({
    currentState,
    symbol: '',
    accepted: false,
    finished: false,
  });

  for (let i = 0; i < inputString.length; i++) {
    const symbol = inputString[i];

    const transition = transitions.find(
      (t) => t.from === currentState && t.symbol === symbol
    );

    if (!transition) {
      steps.push({
        currentState,
        symbol,
        accepted: false,
        finished: true,
      });
      return {
        steps,
        result: 'rejected',
        inputString,
      };
    }

    currentState = transition.to;

    steps.push({
      currentState,
      symbol,
      accepted: false,
      finished: false,
    });
  }

  const finalState = states.find((s) => s.id === currentState);
  const isAccepted = finalState?.isFinal || false;

  steps[steps.length - 1].accepted = isAccepted;
  steps[steps.length - 1].finished = true;

  return {
    steps,
    result: isAccepted ? 'accepted' : 'rejected',
    inputString,
  };
}
