export default function SortingFeedback({ feedback }) {
  if (!feedback) return null;

  const isSuccess = feedback.type === "success";

  return (
    <div
      className={`sorting-feedback ${
        isSuccess ? "sorting-feedback--success" : "sorting-feedback--error"
      }`}
      role="status"
      aria-live="polite"
    >
      <i
        className={`bi ${
          isSuccess ? "bi-check-circle-fill text-success" : "bi-info-circle-fill text-warning"
        } mt-1 flex-shrink-0`}
        aria-hidden="true"
      />
      <span>{feedback.message}</span>
    </div>
  );
}
