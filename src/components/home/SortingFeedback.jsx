import Icon from "../common/Icon";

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
      <Icon
        name={isSuccess ? "check-circle-fill" : "info"}
        className={`mt-1 flex-shrink-0 ${isSuccess ? "text-success" : "text-warning"}`}
      />
      <span>{feedback.message}</span>
    </div>
  );
}
