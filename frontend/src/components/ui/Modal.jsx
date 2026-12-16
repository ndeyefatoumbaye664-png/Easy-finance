export function Modal({
  backdropClassName,
  panelClassName,
  onBackdropClick,
  stopPropagation = false,
  children,
}) {
  const handlePanelClick = stopPropagation
    ? (event) => event.stopPropagation()
    : undefined;

  return (
    <div className={backdropClassName} onClick={onBackdropClick}>
      <div className={panelClassName} onClick={handlePanelClick}>
        {children}
      </div>
    </div>
  );
}
