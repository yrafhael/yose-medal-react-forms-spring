import React, { useRef, useState } from "react";

function NewCountry(props) {
  const dialogRef = useRef(null);
  const [countryName, setCountryName] = useState("");
  const [error, setError] = useState("");

  const openDialog = () => {
    dialogRef.current.showModal();
  };

  const closeDialog = () => {
    dialogRef.current.close();
    setCountryName("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = countryName.trim();

    if (!trimmedName) {
      setError("Country name is required.");
      return;
    }

    props.onAddCountry(trimmedName);
    closeDialog();
  };

  return (
    <div className="new-country-container">
      <button onClick={openDialog}>Add Country</button>

      <dialog ref={dialogRef} className="country-dialog">
        <form onSubmit={handleSubmit}>
          <h2>Add New Country</h2>

          <label htmlFor="countryName">Country Name</label>
          <input
            id="countryName"
            type="text"
            value={countryName}
            onChange={(e) => setCountryName(e.target.value)}
          />

          {error && <p className="error-text">{error}</p>}

          <div className="dialog-buttons">
            <button type="submit">Add</button>
            <button type="button" onClick={closeDialog}>
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}

export default NewCountry;