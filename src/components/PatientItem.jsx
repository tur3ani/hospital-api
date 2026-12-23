import './css/PatientItem.css';

function PatientItem({ patient, index, deletePatient }) {

    return (
        <div className="patient-item">

            <div className="patient-info">

                <strong>
                    {index + 1}. {patient.patientName}
                </strong>

                <span>
                    Age: {patient.age}
                </span>

                <span>
                    Department: {patient.department}
                </span>

            </div>

            <button onClick={() => deletePatient(index)}>
                Delete
            </button>

        </div>
    );
}

export default PatientItem;