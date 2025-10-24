import React from "react";
import "../App.css";

const Modal = ({ show, onClose }) => {
  if (!show) return null;

  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <div className="popup">
        <button className="close-btn" onClick={onClose}>
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.875 10.875L0.75 0.75"
              stroke="#8C94A3"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0.75 10.875L10.875 0.75"
              stroke="#8C94A3"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <h2>Edit Section Name</h2>
        <div className="divider"></div>
        <label>Section</label>
        <input type="text" placeholder="Write your section name here..." />
        <div className="buttons-space">
          <button className="cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="save">Save Changes</button>
        </div>
      </div>
    </>
  );
};

export default Modal;
