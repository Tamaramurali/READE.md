
// frontend/src/App.tsx
import React, { useState, useEffect } from 'react';
// import L from 'leaflet'; // Placeholder for map component
// import * as d3 from 'd3'; // Placeholder for D3 component
// import * as THREE from 'three'; // Placeholder for Three.js component

const App = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow p-4">
        <h1 className="text-2xl font-bold text-gray-800">Mineral Plant Designer</h1>
      </header>
      <main className="p-8">
        <ProjectWizard />
      </main>
    </div>
  );
};

const ProjectWizard = () => {
  const [step, setStep] = useState(1);
  const [projectId, setProjectId] = useState<number | null>(null);

  const handleProjectCreate = async () => {
      // Mock API call
      console.log("Creating project...");
      setTimeout(() => {
          setProjectId(1);
          setStep(2);
      }, 500);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-xl font-semibold mb-4">Project Wizard - Step {step}</h2>
      {step === 1 && (
        <div>
          <h3 className="font-medium">Site & Plant Basics</h3>
          {/* Form fields for name, tph, plant type */}
          <button onClick={handleProjectCreate} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">
            Create Project & Continue
          </button>
        </div>
      )}
      {step === 2 && projectId && <OreInputForm projectId={projectId} onComplete={() => setStep(3)} />}
      {step === 3 && projectId && <ResultsDashboard projectId={projectId} />}
    </div>
  );
};

const OreInputForm = ({ projectId, onComplete }: { projectId: number; onComplete: () => void }) => {
    // Form state for Wi, Ai, etc.
    const handleSubmit = () => {
        // Mock API call to POST /api/projects/:id/ore
        console.log(`Submitting ore data for project ${projectId}...`);
        onComplete();
    };

    return (
        <div>
            <h3 className="font-medium">Ore Characterization</h3>
            {/* Form fields */}
            <button onClick={handleSubmit} className="bg-green-500 text-white px-4 py-2 rounded mt-4">
                Save & Run Calculation
            </button>
        </div>
    );
};

const ResultsDashboard = ({ projectId }: { projectId: number }) => {
    const [results, setResults] = useState<any>(null);

    useEffect(() => {
        // Mock API call to GET /api/projects/:id/results
        fetch(`/api/projects/${projectId}/results`)
          .then(res => res.json())
          .then(data => setResults(data));
    }, [projectId]);

    if (!results) return <div>Loading results...</div>;

    return (
        <div>
            <h3 className="text-xl font-semibold mb-4">Results Dashboard</h3>
            <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded shadow">
                    <h4 className="font-bold">Energy</h4>
                    <p>{results.energy_report.specific_energy_kWh_per_t.toFixed(2)} kWh/t</p>
                </div>
                <div className="p-4 bg-gray-50 rounded shadow">
                    <h4 className="font-bold">Water Makeup</h4>
                    <p>{results.water_balance.makeup_water_m3_per_hr.toFixed(2)} m³/hr</p>
                </div>
                 <div className="p-4 bg-gray-50 rounded shadow">
                    <h4 className="font-bold">Media Wear</h4>
                    <p>{results.consumables_report.media_consumption_kg_per_t.toFixed(4)} kg/t</p>
                </div>
            </div>

            <div className="mt-8">
                <h4 className="font-bold">Flowsheet (SVG Placeholder)</h4>
                <div className="w-full h-64 bg-gray-200 border rounded flex items-center justify-center">
                    SVG Diagram Here
                </div>
            </div>

             <div className="mt-8">
                <h4 className="font-bold">3D Plant Massing (Three.js Placeholder)</h4>
                <div className="w-full h-64 bg-gray-200 border rounded flex items-center justify-center">
                    3D Viewport Here
                </div>
            </div>
        </div>
    );
};

export default App;
