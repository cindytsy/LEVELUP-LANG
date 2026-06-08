function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="loading" role="status">
      <div className="spinner" />
      <span>{message}</span>
    </div>
  );
}

export default LoadingSpinner;
