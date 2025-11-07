import React, { useState } from 'react';
import UserList from './UserList';
import UserDetail from './UserDetail';

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [selectedUserId, setSelectedUserId] = useState(null);

  const handleUserClick = (userId) => {
    setSelectedUserId(userId);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedUserId(null);
  };

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {currentView === 'list' ? (
        <UserList onUserClick={handleUserClick} />
      ) : (
        <UserDetail 
          userId={selectedUserId} 
          onBack={handleBackToList} 
        />
      )}
    </div>
  );
}

export default App;