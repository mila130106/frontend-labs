export function AsyncStatus({
  status,
  loadingText = "Завантажуємо дані...",
  errorTitle = "Не вдалося виконати запит.",
  errorMessage,
  onRetry,
  successText,
}) {
  if (status === "loading") {
    return (
      <div role="status" className="alert alert-info">
        <span className="loading loading-spinner loading-sm" aria-hidden="true" />
        <span>{loadingText}</span>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div role="alert" className="alert alert-error">
        <div className="flex flex-1 flex-col gap-1">
          <span className="font-semibold">{errorTitle}</span>
          {errorMessage && <span className="text-sm">{errorMessage}</span>}
        </div>
        {typeof onRetry === "function" && (
          <button type="button" className="btn btn-sm" onClick={onRetry}>
            Повторити
          </button>
        )}
      </div>
    );
  }

  if (status === "success" && successText) {
    return (
      <div role="status" className="alert alert-success">
        <span>{successText}</span>
      </div>
    );
  }

  return null;
}