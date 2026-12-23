import PatientItem from './PatientItem';
import './css/PatientList.css';

function PatientList({ patients, deletePatient }) {

    return (
        <div className="patient-list">
            <h2>Patients</h2>

            {patients.length === 0 ? (
                <p>No patients yet.</p>
            ) : (
                patients.map((patient, index) => (
                    <PatientItem
                        key={index}
                        patient={patient}
                        index={index}
                        deletePatient={deletePatient}
                    />
                ))
            )}
        </div>
    );
}

export default PatientList;