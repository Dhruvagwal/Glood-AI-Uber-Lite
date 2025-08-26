export function Label({ children, className = "", ...props }) {
  return (
    <label className={`mb-1 block text-sm font-medium ${className}`} {...props}>
      {children}
    </label>
  );
}
