export default function Loader() {
  return (
    <svg
      viewBox="0 0 40 40"
      height="30"
      width="30"
      className="overflow-visible animate-[spin_0.8s_linear_infinite]"
    >
      {/* Track */}
      <circle
        cx="20"
        cy="20"
        r="17.5"
        pathLength="100"
        strokeWidth="5"
        fill="none"
        className="stroke-white opacity-10 transition-colors duration-500"
      />
      {/* Car */}
      <circle
        cx="20"
        cy="20"
        r="17.5"
        pathLength="100"
        strokeWidth="5"
        fill="none"
        className="stroke-white transition-colors duration-500"
        style={{
          strokeDasharray: "25, 75",
          strokeDashoffset: "0",
          strokeLinecap: "round",
        }}
      />
    </svg>
  );
}
