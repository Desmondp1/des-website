export default function LightTrailDivider({ className = '' }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div className="light-trail" />
      <div
        className="absolute top-0 left-0 h-px w-32 bg-cobalt opacity-60"
        style={{
          animation: 'lightTrail 3s ease-in-out infinite',
        }}
      />
    </div>
  );
}