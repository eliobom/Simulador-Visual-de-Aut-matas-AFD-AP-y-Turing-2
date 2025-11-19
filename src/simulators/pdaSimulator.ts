import { State, PDATransition, SimulationTrace, SimulationStep } from '../types/automata';

export function simulatePDA(
  states: State[],
  transitions: PDATransition[],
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
  const stack: string[] = ['Z'];
  let position = 0;

  steps.push({
    currentState,
    stack: [...stack],
    currentPosition: position,
    symbol: '',
    accepted: false,
    finished: false,
  });

  while (position <= inputString.length) {
    if (position === inputString.length) {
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

    const symbol = inputString[position];
    const topStack = stack.length > 0 ? stack[stack.length - 1] : '';

    const possibleTransitions = transitions.filter(
      (t) =>
        t.from === currentState &&
        (t.inputSymbol === symbol || t.inputSymbol === 'ε') &&
        (t.popSymbol === topStack || t.popSymbol === 'ε')
    );

    if (possibleTransitions.length === 0) {
      steps[steps.length - 1].finished = true;
      return {
        steps,
        result: 'rejected',
        inputString,
      };
    }

    const transition = possibleTransitions[0];

    if (transition.popSymbol !== 'ε' && stack.length > 0) {
      stack.pop();
    }

    if (transition.pushSymbol !== 'ε') {
      for (let i = transition.pushSymbol.length - 1; i >= 0; i--) {
        stack.push(transition.pushSymbol[i]);
      }
    }

    currentState = transition.to;
    if (transition.inputSymbol !== 'ε') {
      position++;
    }

    steps.push({
      currentState,
      stack: [...stack],
      currentPosition: position,
      symbol: transition.inputSymbol === 'ε' ? 'ε' : symbol,
      accepted: false,
      finished: false,
    });
  }

  return {
    steps,
    result: 'rejected',
    inputString,
  };
}
