import React, { createContext, useContext, useState } from 'react';

const TestAuthContext = createContext();

export const MockAuthProvider = ({
  children,
  initialAuth = { user: null },
}) => {
  const [authState, setAuthState] = useState(initialAuth);

  return (
    <TestAuthContext.Provider value={{ ...authState, setAuthState }}>
      {children}
    </TestAuthContext.Provider>
  );
};

// Hook khusus testing
export const useTestAuth = () => useContext(TestAuthContext);
