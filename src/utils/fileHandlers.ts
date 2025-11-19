import { AutomataDefinition } from '../types/automata';

export function exportAutomata(definition: AutomataDefinition, filename: string): void {
  const dataStr = JSON.stringify(definition, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function importAutomata(file: File): Promise<AutomataDefinition> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        if (!data.type || !data.states || !data.transitions || !data.alphabet) {
          throw new Error('Formato de archivo inválido');
        }

        if (!['dfa', 'pda', 'turing'].includes(data.type)) {
          throw new Error('Tipo de autómata no válido');
        }

        resolve(data as AutomataDefinition);
      } catch (error) {
        reject(new Error('Error al leer el archivo: ' + (error as Error).message));
      }
    };

    reader.onerror = () => {
      reject(new Error('Error al leer el archivo'));
    };

    reader.readAsText(file);
  });
}
