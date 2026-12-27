export default function ToastStack({ toasts }) {
  return (
    <div id="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast toast-${t.type} ${t.visible ? 'is-visible' : ''}`}
        >
          <span className="toast-dot" />
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
