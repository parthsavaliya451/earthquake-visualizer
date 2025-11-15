import React, { useContext, useRef, useEffect } from 'react';
import type { Earthquake } from '../types/Earthquake';
import { SelectedEarthquakeContext } from '../context/SelectedEarthquakeContext';

interface Props {
  data: Earthquake[];
}

const DataPanel: React.FC<Props> = ({ data }) => {
  const { selected, setSelected } = useContext(SelectedEarthquakeContext);
  const tableRef = useRef<HTMLTableElement>(null);

  const columns = [
    'time','latitude','longitude','depth','mag','magType','nst','gap','dmin','rms',
    'net','id','updated','place','type','horizontalError','depthError','magError',
    'magNst','status','locationSource','magSource'
  ];

  useEffect(() => {
    if (selected && tableRef.current) {
      const index = data.indexOf(selected);
      const row = tableRef.current.rows[index + 1];
      row?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }
  }, [selected]);

  return (
    <div className="w-full h-full overflow-auto border border-gray-300">
      {/* Responsive wrapper */}
      <div className="min-w-full overflow-x-auto">
        <table ref={tableRef} className="min-w-[1200px] md:min-w-full border-collapse border border-gray-300">
          <thead className="bg-gray-200 sticky top-0 z-10">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="border p-2 text-left text-xs sm:text-sm md:text-base whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => {
              const isSelected = selected === row;
              return (
                <tr
                  key={idx}
                  className={`cursor-pointer hover:bg-gray-100 ${
                    isSelected ? 'bg-gradient-to-r from-red-200 to-red-100' : ''
                  }`}
                  onClick={() => setSelected(row)}
                >
                  {columns.map((col) => (
                    <td
                      key={col}
                      className="border p-1 text-xs sm:text-sm md:text-sm whitespace-nowrap"
                    >
                      {row[col as keyof Earthquake]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataPanel;
