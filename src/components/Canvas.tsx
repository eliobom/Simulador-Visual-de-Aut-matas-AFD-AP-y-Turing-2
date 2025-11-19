import { useRef, useEffect, useState } from 'react';
import { State, Transition, AutomataType, DFATransition, PDATransition, TuringTransition } from '../types/automata';

interface CanvasProps {
  states: State[];
  transitions: Transition[];
  type: AutomataType;
  onStateAdd: (position: { x: number; y: number }) => void;
  onStateClick: (stateId: string) => void;
  onStateMove: (stateId: string, position: { x: number; y: number }) => void;
  selectedStateId?: string;
  activeStateId?: string;
  activeTransitionId?: string;
}

export function Canvas({
  states,
  transitions,
  type,
  onStateAdd,
  onStateClick,
  onStateMove,
  selectedStateId,
  activeStateId,
  activeTransitionId,
}: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [draggingState, setDraggingState] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    transitions.forEach((transition) => {
      const fromState = states.find((s) => s.id === transition.from);
      const toState = states.find((s) => s.id === transition.to);

      if (!fromState || !toState) return;

      const isActive = transition.id === activeTransitionId;
      ctx.strokeStyle = isActive ? '#2563eb' : '#64748b';
      ctx.lineWidth = isActive ? 4 : 2;
      ctx.setLineDash(isActive ? [5, 5] : []);

      if (fromState.id === toState.id) {
        const x = fromState.position.x;
        const y = fromState.position.y - 40;
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.stroke();

        // Background for label
        const label = getTransitionLabel(transition, type);
        const labelWidth = ctx.measureText(label).width;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(x - labelWidth/2 - 4, y - 30, labelWidth + 8, 16);
        ctx.strokeStyle = isActive ? '#2563eb' : '#64748b';
        ctx.lineWidth = 1;
        ctx.strokeRect(x - labelWidth/2 - 4, y - 30, labelWidth + 8, 16);

        ctx.fillStyle = isActive ? '#2563eb' : '#374151';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(label, x, y - 22);
      } else {
        const angle = Math.atan2(
          toState.position.y - fromState.position.y,
          toState.position.x - fromState.position.x
        );

        const fromX = fromState.position.x + Math.cos(angle) * 30;
        const fromY = fromState.position.y + Math.sin(angle) * 30;
        const toX = toState.position.x - Math.cos(angle) * 30;
        const toY = toState.position.y - Math.sin(angle) * 30;

        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.lineTo(toX, toY);
        ctx.stroke();

        const arrowSize = 12;
        ctx.beginPath();
        ctx.moveTo(toX, toY);
        ctx.lineTo(
          toX - arrowSize * Math.cos(angle - Math.PI / 6),
          toY - arrowSize * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
          toX - arrowSize * Math.cos(angle + Math.PI / 6),
          toY - arrowSize * Math.sin(angle + Math.PI / 6)
        );
        ctx.closePath();
        ctx.fillStyle = isActive ? '#2563eb' : '#64748b';
        ctx.fill();

        const midX = (fromX + toX) / 2;
        const midY = (fromY + toY) / 2;
        const label = getTransitionLabel(transition, type);
        const labelWidth = ctx.measureText(label).width;

        // Background for label
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(midX - labelWidth/2 - 4, midY - 10, labelWidth + 8, 16);
        ctx.strokeStyle = isActive ? '#2563eb' : '#64748b';
        ctx.lineWidth = 1;
        ctx.strokeRect(midX - labelWidth/2 - 4, midY - 10, labelWidth + 8, 16);

        ctx.fillStyle = isActive ? '#2563eb' : '#1e293b';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(label, midX, midY + 2);
      }

      ctx.setLineDash([]);
    });

    states.forEach((state) => {
      const isSelected = state.id === selectedStateId;
      const isActive = state.id === activeStateId;

      // Shadow for depth
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      ctx.beginPath();
      ctx.arc(state.position.x, state.position.y, 30, 0, Math.PI * 2);

      // Gradient fill
      const gradient = ctx.createRadialGradient(
        state.position.x - 10, state.position.y - 10, 0,
        state.position.x, state.position.y, 30
      );
      if (isActive) {
        gradient.addColorStop(0, '#93c5fd');
        gradient.addColorStop(1, '#3b82f6');
      } else if (isSelected) {
        gradient.addColorStop(0, '#a5b4fc');
        gradient.addColorStop(1, '#6366f1');
      } else {
        gradient.addColorStop(0, '#f8fafc');
        gradient.addColorStop(1, '#e2e8f0');
      }
      ctx.fillStyle = gradient;
      ctx.fill();

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      ctx.strokeStyle = isActive ? '#1d4ed8' : isSelected ? '#4338ca' : '#475569';
      ctx.lineWidth = isActive || isSelected ? 3 : 2;
      ctx.stroke();

      if (state.isFinal) {
        ctx.beginPath();
        ctx.arc(state.position.x, state.position.y, 25, 0, Math.PI * 2);
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.label, state.position.x, state.position.y);

      if (state.isInitial) {
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(state.position.x - 50, state.position.y);
        ctx.lineTo(state.position.x - 30, state.position.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(state.position.x - 30, state.position.y);
        ctx.lineTo(state.position.x - 35, state.position.y - 5);
        ctx.lineTo(state.position.x - 35, state.position.y + 5);
        ctx.closePath();
        ctx.fillStyle = '#059669';
        ctx.fill();
      }
    });
  }, [states, transitions, selectedStateId, activeStateId, activeTransitionId, type]);

  const getTransitionLabel = (transition: Transition, type: AutomataType): string => {
    if (type === 'dfa') {
      return (transition as DFATransition).symbol || '';
    } else if (type === 'pda') {
      const t = transition as PDATransition;
      return `${t.inputSymbol},${t.popSymbol}→${t.pushSymbol}`;
    } else {
      const t = transition as TuringTransition;
      return `${t.readSymbol}→${t.writeSymbol},${t.direction}`;
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedState = states.find((state) => {
      const dx = x - state.position.x;
      const dy = y - state.position.y;
      return Math.sqrt(dx * dx + dy * dy) <= 30;
    });

    if (clickedState) {
      onStateClick(clickedState.id);
    } else {
      onStateAdd({ x, y });
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedState = states.find((state) => {
      const dx = x - state.position.x;
      const dy = y - state.position.y;
      return Math.sqrt(dx * dx + dy * dy) <= 30;
    });

    if (clickedState) {
      setDraggingState(clickedState.id);
      setDragOffset({
        x: x - clickedState.position.x,
        y: y - clickedState.position.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!draggingState) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - dragOffset.x;
    const y = e.clientY - rect.top - dragOffset.y;

    onStateMove(draggingState, { x, y });
  };

  const handleMouseUp = () => {
    setDraggingState(null);
  };

  return (
    <div className="relative w-full h-96 md:h-[600px] bg-gray-50 border-2 border-gray-300 rounded-lg overflow-hidden">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="w-full h-full cursor-crosshair"
        onClick={handleCanvasClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={(e) => {
          e.preventDefault();
          // Zoom functionality can be added here
        }}
      />
    </div>
  );
}
