export default function Card({ backgroundColor, children }) {
  return (
    <div
      style={{ backgroundColor: backgroundColor }}
    >
      {children}
    </div>
  );
}