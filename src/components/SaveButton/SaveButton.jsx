import "./save-button.css";

export function SaveButton({ children, ...rest}) {
  return (
    <div className="save-button-wrapper">
      <button className="save-button" {...rest}>
        {children}
      </button>
    </div>
  );
}
