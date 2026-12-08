// shows an error in red. shows nothing if there is no error
const ErrorMessage = ({ message }) => {
  if (!message) return null;
  return <p className="error" role="alert">{message}</p>;
};

export default ErrorMessage;
