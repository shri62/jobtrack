// one application card on the board
const ApplicationCard = ({ application, statuses, onStatusChange, onEdit, onDelete }) => {
  // only show the link if it is a real web address
  const hasLink = application.jobUrl && application.jobUrl.startsWith('http');

  return (
    <article className="card app-card">
      <h3>{application.company}</h3>
      <p className="muted">{application.position}</p>

      {application.description && <p className="notes">{application.description}</p>}

      {hasLink && (
        <a href={application.jobUrl} target="_blank" rel="noreferrer">
          View job posting
        </a>
      )}

      <label className="status-select">
        Stage
        <select
          value={application.status}
          onChange={(e) => onStatusChange(application, e.target.value)}
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <div className="card-actions">
        <button className="btn btn-light" onClick={() => onEdit(application)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(application)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default ApplicationCard;
