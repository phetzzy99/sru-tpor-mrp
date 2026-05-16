"use client";

type State = { ok?: boolean; message?: string; error?: string } | undefined;

export function StatusMessage({ state }: { state: State }) {
  if (!state) return null;
  if (state.error) {
    return (
      <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 border border-red-200">
        <i className="fas fa-exclamation-circle mr-2" />
        {state.error}
      </div>
    );
  }
  if (state.ok && state.message) {
    return (
      <div className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700 border border-green-200">
        <i className="fas fa-check-circle mr-2" />
        {state.message}
      </div>
    );
  }
  return null;
}
