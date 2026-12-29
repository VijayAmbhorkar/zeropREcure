import { Link } from "react-router-dom";

export default function RecoveryOutput({ stream }) {
  const { output } = stream;

  return (
    <div className="mrf-output-card">
      <div className="row g-3 align-items-center">
        <div className="col-12 col-sm-4 col-lg-3">
          <div className="mrf-output-card__media">
            <img
              src={output.image}
              alt={output.imageAlt}
              width="640"
              height="360"
              loading="lazy"
              decoding="async"
              className="mrf-output-card__img"
            />
          </div>
        </div>

        <div className="col-12 col-sm-8 col-lg-6">
          <span className="mrf-output-card__badge">{output.badge}</span>
          <h3 className="mrf-output-card__title">{output.title}</h3>
          <p className="mrf-output-card__summary">{output.summary}</p>
          <div className="mrf-output-card__tags">
            {output.tags.map((tag) => (
              <span key={tag} className="mrf-output-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="col-12 col-lg-3 d-flex justify-content-lg-end">
          <Link
            to={`/where-waste-goes?stream=${stream.id}`}
            className="btn mrf-explore-btn d-inline-flex align-items-center justify-content-center gap-2"
            data-cursor="link"
          >
            <span>Explore the Full Process</span>
            <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
