import React, { Component } from "react";
import StudentForm from "./StudentForm";

class App extends Component {
  render() {
    return (
      <div className="container">
        <h1>Student Registration Form</h1>
        <StudentForm />
      </div>
    );
  }
}

export default App;