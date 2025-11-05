import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

class Car extends React.Component {
  constructor() {
    super();
    this.state = { color: "BLUE", brand: "Ford" };
  }

  render() {
    return (
      <h1>My car is a {this.state.color} {this.state.brand}!</h1>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Car />
  </StrictMode>
);