import { State, TuringTransition, SimulationTrace, SimulationStep } from '../types/automata';

export function simulateTuring(
  states: State[],
  transitions: TuringTransition[],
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
  let tape: string[] = inputString.split('');
  if (tape.length === 0) {
    tape = ['_'];
  }
  let headPosition = 0;

  steps.push({
    currentState,
    tape: [...tape],
    currentPosition: headPosition,
    symbol: '',
    accepted: false,
    finished: false,
  });

  const maxSteps = 1000;
  let stepCount = 0;

  while (stepCount < maxSteps) {
    stepCount++;

    const currentSymbol = tape[headPosition] || '_';

    const transition = transitions.find(
      (t) => t.from === currentState && t.readSymbol === currentSymbol
    );

    if (!transition) {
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

    tape[headPosition] = transition.writeSymbol;

    if (transition.direction === 'L') {
      headPosition--;
      if (headPosition < 0) {
        tape.unshift('_');
        headPosition = 0;
      }
    } else {
      headPosition++;
      if (headPosition >= tape.length) {
        tape.push('_');
      }
    }

    currentState = transition.to;

    steps.push({
      currentState,
      tape: [...tape],
      currentPosition: headPosition,
      symbol: currentSymbol,
      accepted: false,
      finished: false,
    });
  }

  steps[steps.length - 1].finished = true;
  return {
    steps,
    result: 'rejected',
    inputString,
  };
}
