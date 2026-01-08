import React, { useState } from 'react';
import '../styles/Contact.css';

function Contact() {
  const [state, setState] = useState({
    fname: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setState({ ...state, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(state));
    setState({ fname: '', email: '', message: '' });
  };

  return (
    <div className="contact page">
      <div className="contactInner">
        <div
          className="leftSide"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1512820790803-83ca734da794)'
          }}
        ></div>

        <div className="rightSide">
          <h1>Contact Us</h1>
          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              name="fname"
              value={state.fname}
              onChange={handleChange}
              required
            />

            <label>Email</label>
            <input
              name="email"
              value={state.email}
              onChange={handleChange}
              required
            />

            <label>Message</label>
            <textarea
              name="message"
              value={state.message}
              onChange={handleChange}
              required
            />

            <button className="btn" type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
