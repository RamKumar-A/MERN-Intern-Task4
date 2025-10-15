import { useState } from 'react';
import LoginForm from './components/LoginForm';
import OnSuccess from './components/OnSuccess';
import Loading from './components/Loading';

function App() {
  const [onSuccess, setOnSuccess] = useState({
    data: {},
    isDialogOpen: false,
  });

  // loading state while fetching data
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen bg-gray-800 relative">
      <LoginForm setIsLoading={setIsLoading} setOnSuccess={setOnSuccess} />
      {!isLoading && onSuccess.isDialogOpen ? (
        <OnSuccess setOnSuccess={setOnSuccess} onSuccess={onSuccess} />
      ) : (
        isLoading && <Loading />
      )}
    </div>
  );
}

export default App;
