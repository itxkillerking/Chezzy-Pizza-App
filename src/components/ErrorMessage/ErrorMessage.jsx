import { MdErrorOutline } from 'react-icons/md';
import Button from '../Button/Button';
import './ErrorMessage.css';

// Reusable error display — shown when an API request fails
function ErrorMessage({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="error-container">
      <MdErrorOutline className="error-icon" />
      <p className="error-text">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}

export default ErrorMessage;
