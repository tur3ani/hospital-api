import { useState } from 'react';
import './App.css';
import PatientForm from './components/PatientForm';
import PatientList from './components/PatientList';

function App() {
    const [patients, setPatients] = useState([]);

    const addPatient = (patient) => {
        setPatients([...patients, patient]);
    };

    const deletePatient = (indexToDelete) => {

    const updatedPatients = patients.filter(
        (_, index) => index !== indexToDelete
    );

    setPatients(updatedPatients);
};

    return (
        <div className="app-container">

            <h1>Hospital Patient Manager</h1>

            <PatientForm addPatient={addPatient} />
            <PatientList
                patients={patients}
                deletePatient={deletePatient}
            />

        </div>
    );
}

export default App;