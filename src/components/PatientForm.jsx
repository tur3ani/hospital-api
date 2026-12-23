import { useState } from 'react';
import './css/PatientForm.css';

function PatientForm({ addPatient }) {

    const [patientName, setPatientName] = useState('');
    const [age, setAge] = useState('');
    const [department, setDepartment] = useState('');

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!patientName || !age || !department) {
            alert('All fields are required!');
            return;
        }

        addPatient({
            patientName,
            age,
            department
        });

        setPatientName('');
        setAge('');
        setDepartment('');
    };

    return (
        <form onSubmit={handleSubmit} className="patient-form">

            <input
                type="text"
                placeholder="Patient Name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
            />

            <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
            />

            <input
                type="text"
                placeholder="Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
            />

            <button type="submit">
                Add Patient
            </button>

        </form>
    );
}

export default PatientForm;