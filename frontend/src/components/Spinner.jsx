// a loading circle with a message
const Spinner = ({ text = 'Loading...' }) => (
  <div className="spinner-wrap" role="status">
    <div className="spinner" />
    <p>{text}</p>
  </div>
);

export default Spinner;
