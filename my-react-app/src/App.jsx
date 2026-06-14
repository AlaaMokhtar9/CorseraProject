import React, { useReducer, useState } from "react";

// ---------------- API Simulation ----------------

const fetchAPI = (date) => {
  const seed = new Date(date).getDate();

  const allTimes = [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
  ];

  return allTimes.filter((_, index) => (seed + index) % 2 === 0);
};

const submitAPI = (formData) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(true), 1200);
  });
};

// ---------------- Reducer ----------------

export const initializeTimes = () =>
  fetchAPI(new Date().toISOString().split("T")[0]);

export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      return fetchAPI(action.date);
    default:
      return state;
  }
};

// ---------------- App ----------------

export default function App() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );

  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: 1,
    occasion: "",
  });

  const [errors, setErrors] = useState({});

  const validate = (data) => {
    const newErrors = {};

    if (!data.date) newErrors.date = "Date is required";
    if (!data.time) newErrors.time = "Time is required";

    if (!data.guests || data.guests < 1 || data.guests > 10) {
      newErrors.guests = "Guests must be between 1 and 10";
    }

    if (!data.occasion) {
      newErrors.occasion = "Occasion is required";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    setFormData(updatedData);

    if (name === "date") {
      dispatch({
        type: "UPDATE_TIMES",
        date: value,
      });
    }

    setErrors(validate(updatedData));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    const success = await submitAPI(formData);

    setLoading(false);

    if (success) {
      setConfirmed(true);
    }
  };

  const isFormValid =
    Object.keys(validate(formData)).length === 0;

  // ---------------- Confirmation Screen ----------------

  if (confirmed) {
    return (
      <div style={styles.page}>
        <header style={styles.header}>
          <h1>Little Lemon</h1>
        </header>

        <main style={styles.confirmation}>
          <h2>🎉 Booking Confirmed!</h2>

          <p>
            Thank you for your reservation.
          </p>

          <div style={styles.summary}>
            <p>
              <strong>Date:</strong>{" "}
              {formData.date}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {formData.time}
            </p>

            <p>
              <strong>Guests:</strong>{" "}
              {formData.guests}
            </p>

            <p>
              <strong>Occasion:</strong>{" "}
              {formData.occasion}
            </p>
          </div>

          <button
            style={styles.button}
            onClick={() => window.location.reload()}
          >
            Make Another Reservation
          </button>
        </main>
      </div>
    );
  }

  // ---------------- Booking Page ----------------

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1>Little Lemon</h1>

        <nav>
          <a href="#booking" style={styles.navLink}>
            Reserve Table
          </a>
        </nav>
      </header>

      <section style={styles.hero}>
        <h2>Reserve a Table</h2>

        <p>
          Experience authentic Mediterranean
          cuisine at Little Lemon.
        </p>
      </section>

      <main id="booking" style={styles.container}>
        <form
          onSubmit={handleSubmit}
          style={styles.form}
          noValidate
        >
          <h2>Book Your Table</h2>

          {/* Date */}

          <label htmlFor="date">
            Reservation Date
          </label>

          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            aria-label="Reservation Date"
            aria-invalid={!!errors.date}
            style={{
              ...styles.input,
              borderColor: errors.date
                ? "red"
                : "#ccc",
            }}
          />

          {errors.date && (
            <span style={styles.error}>
              {errors.date}
            </span>
          )}

          {/* Time */}

          <label htmlFor="time">
            Reservation Time
          </label>

          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            aria-label="Reservation Time"
            aria-invalid={!!errors.time}
            style={{
              ...styles.input,
              borderColor: errors.time
                ? "red"
                : "#ccc",
            }}
          >
            <option value="">
              Select Time
            </option>

            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>

          {errors.time && (
            <span style={styles.error}>
              {errors.time}
            </span>
          )}

          {/* Guests */}

          <label htmlFor="guests">
            Number of Guests
          </label>

          <input
            id="guests"
            type="number"
            min="1"
            max="10"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            aria-label="Number of Guests"
            aria-invalid={!!errors.guests}
            style={{
              ...styles.input,
              borderColor: errors.guests
                ? "red"
                : "#ccc",
            }}
          />

          {errors.guests && (
            <span style={styles.error}>
              {errors.guests}
            </span>
          )}

          {/* Occasion */}

          <label htmlFor="occasion">
            Occasion
          </label>

          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            aria-label="Occasion"
            aria-invalid={!!errors.occasion}
            style={{
              ...styles.input,
              borderColor: errors.occasion
                ? "red"
                : "#ccc",
            }}
          >
            <option value="">
              Select Occasion
            </option>

            <option value="Birthday">
              Birthday
            </option>

            <option value="Anniversary">
              Anniversary
            </option>

            <option value="Engagement">
              Engagement
            </option>
          </select>

          {errors.occasion && (
            <span style={styles.error}>
              {errors.occasion}
            </span>
          )}

          <button
            type="submit"
            disabled={!isFormValid || loading}
            style={{
              ...styles.button,
              opacity:
                !isFormValid || loading
                  ? 0.6
                  : 1,
            }}
          >
            {loading
              ? "Submitting..."
              : "Reserve Table"}
          </button>
        </form>
      </main>

      <footer style={styles.footer}>
        © 2026 Little Lemon Restaurant
      </footer>
    </div>
  );
}

// ---------------- Styles ----------------

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    background: "#EDEFEE",
  },

  header: {
    background: "#495E57",
    color: "white",
    padding: "1rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  navLink: {
    color: "#F4CE14",
    textDecoration: "none",
    fontWeight: "bold",
  },

  hero: {
    textAlign: "center",
    background: "#F4CE14",
    padding: "3rem 1rem",
    color: "#333333",
  },

  container: {
    display: "flex",
    justifyContent: "center",
    padding: "2rem",
  },

  form: {
    display: "grid",
    gap: "12px",
    width: "100%",
    maxWidth: "500px",
    background: "white",
    padding: "2rem",
    borderRadius: "12px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.1)",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "2px solid #ccc",
  },

  button: {
    background: "#495E57",
    color: "white",
    border: "none",
    padding: "14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  error: {
    color: "red",
    fontSize: "0.85rem",
  },

  footer: {
    textAlign: "center",
    padding: "1rem",
    background: "#495E57",
    color: "white",
    marginTop: "2rem",
  },

  confirmation: {
    maxWidth: "600px",
    margin: "60px auto",
    textAlign: "center",
    background: "white",
    padding: "2rem",
    borderRadius: "12px",
  },

  summary: {
    textAlign: "left",
    margin: "20px 0",
  },
};