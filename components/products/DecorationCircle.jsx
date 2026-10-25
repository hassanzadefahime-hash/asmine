export default function DecorationCircle({
    size = "clamp(2vh,2vw,3vh)",
    className = "",
  }) {
    return (
      <div
        className={`aspect-square rounded-full bg-[#774a54] shadow-circle shadow-box ${className}`}
        style={{ width: size }}
        aria-hidden="true"
      />
    );
  }
  