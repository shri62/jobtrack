// one job search card on the dashboard
import { Link } from 'react-router-dom';

const SearchCard = ({ search, onEdit, onDelete }) => {
  // turn the saved date into a readable one, e.g. 07/12/2026
  const created = new Date(search.createdAt).toLocaleDateString();

  return (
    <article className="card search-card">
      <h2>{search.name}</h2>
      {search.description && <p className="muted">{search.description}</p>}
      <p className="small">Created {created}</p>

      <div className="card-actions">
        <Link to={`/searches/${search._id}`} className="btn">
          Open
        </Link>
        <button className="btn btn-light" onClick={() => onEdit(search)}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(search)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default SearchCard;
