function CircularProgressBar({ progress, size = 120, strokeWidth = 8, responsiveSize = "120px" }) {
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={responsiveSize} // dynamic: e.g. "95vh", "80%", etc.
      height={responsiveSize}
      className="-rotate-90"
    >
      {/* Background Circle */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        stroke="#ffffff66"
        fill="none"
        strokeWidth={strokeWidth / 3}
      />

      {/* Progress Circle */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        stroke="white"
        fill="none"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
      />

      {/* Centered Text */}
      <text
        x={center}
        y={center}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={size * 0.2}
        fill="white"
        transform={`rotate(90, ${center}, ${center})`}
      >
        {`${Math.round(progress)}%`}
      </text>
    </svg>
  );
}

export default CircularProgressBar;