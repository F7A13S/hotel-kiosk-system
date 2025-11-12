// Minimal flow guard to ensure valid next steps
// Usage: flow.canGo('lookup', 'id')

export type Step =
  | 'welcome'
  | 'lookup'
  | 'id'
  | 'pay'
  | 'room-type'
  | 'assign'
  | 'success'
  | 'error';

const edges: Record<Step, Step[]> = {
  welcome: ['lookup'],
  lookup: ['id'],
  id: ['pay'],
  pay: ['room-type'],
  'room-type': ['assign'],
  assign: ['success', 'error'],
  success: ['welcome'],
  error: ['welcome'],
};

export const flow = {
  canGo(from: Step, to: Step) {
    return edges[from]?.includes(to) ?? false;
  },
  next(from: Step): Step | null {
    return edges[from]?.[0] ?? null;
  }
};
