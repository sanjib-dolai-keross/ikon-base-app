import React from 'react'
import ProbesTable from './components/Probe-Table/probeTable';
import { HeartbeatProvider } from './components/HeartbeatContext';
function menu() {
  return (
    <div>
       <HeartbeatProvider>
      <ProbesTable />
      </HeartbeatProvider>
    </div>
  );
}

export default menu