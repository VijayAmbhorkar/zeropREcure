import inspectionDroneImg from "../../assets/images/drone/inspection-drone.webp";

export default function DroneAnimation({ isActive }) {
  return (
    <div
      className={`mrf-drone-layer ${isActive ? "is-flying" : ""}`}
      aria-hidden="true"
    >
      <div className="mrf-drone-orbit">
        <div className="mrf-drone-craft">
          <img
            src={inspectionDroneImg}
            alt=""
            width="762"
            height="500"
            loading="lazy"
            decoding="async"
            className="mrf-drone-img"
            draggable={false}
          />
          <span className="mrf-drone-beacon" />
        </div>
      </div>
    </div>
  );
}
