import React, { useState } from "react";
import axios from "axios";
import './AppointmentForm.css';

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    patientName: "",
    dateTime: "",
    appointmentType: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Sending data:", formData); // 👈 Check what you're sending

    try {
      const response = await axios.post(
        "http://localhost:5000/createAppointment",
        {
          patientName: formData.patientName,
         dateTime: formData.dateTime,
          appointmentType: formData.appointmentType,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Response:", response.data);
      alert("Appointment created successfully!");
      setFormData({ patientName: "", dateTime: "", appointmentType: "" });
    } catch (error) {
      console.error(" Error creating appointment:", error);
      alert("Failed to create appointment.");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h1>New Appointment</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Patient Name:</label>
          <input
            type="text"
            name="patientName"
            value={formData.patientName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Date & Time:</label>
          <input
            type="datetime-local"
            name="dateTime"
            value={formData.dateTime}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Appointment Type:</label>
          <input
            type="text"
            name="appointmentType"
            value={formData.appointmentType}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Book Appointment</button>
      </form>
    </div>
  );
};

export default AppointmentForm;
