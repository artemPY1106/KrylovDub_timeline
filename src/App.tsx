import React from 'react';
import Timeline from './components/Timeline';
import { historicalPeriods } from './data/periods';

const App: React.FC = () => {
  return (
    <div className="app">
      <Timeline periods={historicalPeriods} />
    </div>
  );
};

export default App;