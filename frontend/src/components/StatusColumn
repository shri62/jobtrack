// one column on the board, e.g. "Applied"
import ApplicationCard from './ApplicationCard';

const StatusColumn = ({ status, statuses, applications, onStatusChange, onEdit, onDelete }) => (
  <section className={`column column-${status.toLowerCase()}`}>
    <h2 className="column-title">
      {status} ({applications.length})
    </h2>

    {applications.length === 0 ? (
      <p className="column-empty">No applications</p>
    ) : (
      applications.map((app) => (
        <ApplicationCard
          key={app._id}
          application={app}
          statuses={statuses}
          onStatusChange={onStatusChange}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))
    )}
  </section>
);

export default StatusColumn;
