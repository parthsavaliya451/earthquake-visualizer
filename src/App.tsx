import React, { useEffect, useState } from 'react';
import axios from 'axios';
import type { Earthquake } from './types/Earthquake';
import ChartPanel from './components/ChartPanel';
import DataPanel from './components/DataPanel';
import { SelectedEarthquakeProvider } from './context/SelectedEarthquakeContext';

const App = () => {
  const [data, setData] = useState<Earthquake[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.csv'
        );
        const csv = res.data.split('\n');
        const headers = csv[0].split(',');

        const earthquakes = csv.slice(1).map((row) => {
          const values = row.split(',');
          const eq: any = {};
          headers.forEach((h, i) => {
            eq[h] = isNaN(Number(values[i])) ? values[i] : Number(values[i]);
          });
          return eq as Earthquake;
        });
        setData(earthquakes);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-10 text-lg font-semibold">Loading...</div>;

  return (
    <SelectedEarthquakeProvider>
      <div className="container-fluid h-screen">
        <div className="row h-100">
          {/* Chart Panel */}
          <div className="col-12 col-md-6 p-4 border-b md:border-b-0 md:border-r">
            <ChartPanel data={data} />
          </div>

          {/* Data Panel */}
          <div className="col-12 col-md-6 p-4 overflow-auto">
            <DataPanel data={data} />
          </div>
        </div>
      </div>
    </SelectedEarthquakeProvider>
  );
};

export default App;
