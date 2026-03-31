'use client';

import { Input } from '@/shadcn/ui/input';
import React, { useState } from 'react';

interface LogEntry {
  logTimestamp: string;
  logText: string;
  logType : 'DEBUG' |'ERROR' | string;
}

interface LogTableProps {
  data: LogEntry[];
}

const LogTable: React.FC<LogTableProps> = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter((entry) =>
    entry?.logText.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="">

      <div className="overflow-auto">
        <table className="min-w-full text-sm border">
          <thead>
            <tr className=" text-left bg-gray-100 dark:bg-gray-800">
              <th className="p-2 border-b">Date</th>
              {/* <th className="p-2 border-b">Time</th> */}
              <th className="p-2 border-b">Message</th>
              <th className="p-2 border-b w-[15rem]">
                    <Input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search logs..."
                    className="bg-white "
                    />
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((entry, index) => (
                <tr key={index} className={`border-b ${
                      entry.logType === 'ERROR' ? 'text-red-600 font-semibold' : ''
                    }`}>
                  <td className="p-2 whitespace-nowrap">{entry.logTimestamp}</td>
                  {/* <td className="p-2 whitespace-nowrap">{entry.logTimestamp}</td> */}
                  <td
                    className={`p-2 whitespace-pre-wrap `}
                  >
                    {"[" +entry.logType + "]  " +entry.logText}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-4 text-center text-gray-400">
                  No matching logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LogTable;
