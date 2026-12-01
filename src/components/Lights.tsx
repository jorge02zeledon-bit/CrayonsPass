export default function Lights({ count = 28 }: { count?: number }) {
  return (
    <div className="lights" aria-hidden="true">
      <ul>
        {Array.from({ length: count }).map((_, i) => (
          <li key={i} />
        ))}
      </ul>
    </div>
  );
}
