import React, { useState, useContext } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Earthquake } from '../types/Earthquake';
import { SelectedEarthquakeContext } from '../context/SelectedEarthquakeContext';

interface Props {
  data: Earthquake[];
}

const ChartPanel: React.FC<Props> = ({ data }) => {
  const { selected, setSelected } = useContext(SelectedEarthquakeContext);
  const [xAxis, setXAxis] = useState<keyof Earthquake>('longitude');
  const [yAxis, setYAxis] = useState<keyof Earthquake>('latitude');

  // Function to color points by magnitude
  const getColorByMagnitude = (mag: number) => {
    if (mag < 3) return '#3b82f6'; // blue
    if (mag < 5) return '#f59e0b'; // orange
    return '#ef4444'; // red
  };

  return (
    <div>
      {/* Axis selectors */}
      <div className="flex gap-4 mb-4">
        <select
          value={xAxis}
          onChange={(e) => setXAxis(e.target.value as keyof Earthquake)}
          className="border p-1 rounded"
        >
          {['latitude', 'longitude', 'depth', 'mag'].map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
        <select
          value={yAxis}
          onChange={(e) => setYAxis(e.target.value as keyof Earthquake)}
          className="border p-1 rounded"
        >
          {['latitude', 'longitude', 'depth', 'mag'].map((key) => (
            <option key={key} value={key}>{key}</option>
          ))}
        </select>
      </div>

      {/* Scatter chart */}
      <ResponsiveContainer width="100%" height={600}>
        <ScatterChart>
          <CartesianGrid />
          <XAxis type="number" dataKey={xAxis} name={xAxis} />
          <YAxis type="number" dataKey={yAxis} name={yAxis} />
          <Tooltip />
          <Scatter
            data={data}
            onClick={(entry) => setSelected(entry as Earthquake)}
            shape={(props) => {
              const { cx, cy, payload } = props;
              const isSelected = selected === payload;
              const color = isSelected
                ? '#f87171' // bright red for selected
                : getColorByMagnitude(payload.mag);
              return <circle cx={cx} cy={cy} r={isSelected ? 8 : 5} fill={color} />;
            }}
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ChartPanel;
