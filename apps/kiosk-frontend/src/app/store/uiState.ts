// Simple UI state for global toasts/modals if needed later
type Toast = { id: string; text: string; tone?: 'info'|'warning'|'error' };

class UIState {
  private toasts: Toast[] = [];
  private listeners = new Set<(t: Toast[]) => void>();

  push(text: string, tone: Toast['tone'] = 'info') {
    const t = { id: Math.random().toString(36).slice(2), text, tone };
    this.toasts = [...this.toasts, t];
    this.emit();
    return t.id;
  }
  remove(id: string) {
    this.toasts = this.toasts.filter(t => t.id !== id);
    this.emit();
  }
  subscribe(fn: (t: Toast[]) => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  private emit() { this.listeners.forEach(fn => fn([...this.toasts])); }
}

export const uiState = new UIState();
