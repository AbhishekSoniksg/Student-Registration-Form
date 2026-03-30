import React, { Component } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

class StudentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      submittedData: null
    };
  }

  render() {

    const initialValues = {
      name: "",
      email: "",
      qualification: ""
    };

    const validationSchema = Yup.object({
      name: Yup.string().required("Name is required"),
      email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
      qualification: Yup.string().required("Qualification is required")
    });

    const handleSubmit = (values, { resetForm }) => {
      this.setState({ submittedData: values });
      resetForm();
    };

    return (
      <div className="form-box">

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <Form>

            <label>Name</label>
            <Field type="text" name="name" className="input" />
            <ErrorMessage name="name" component="div" className="error"/>

            <label>Email</label>
            <Field type="email" name="email" className="input" />
            <ErrorMessage name="email" component="div" className="error"/>

            <label>Qualification</label>
            <Field type="text" name="qualification" className="input" />
            <ErrorMessage name="qualification" component="div" className="error"/>

            <button type="submit" className="btn">
              Register
            </button>

          </Form>
        </Formik>

        {this.state.submittedData && (
          <div className="result">
            <h3>Submitted Data</h3>
            <p><b>Name:</b> {this.state.submittedData.name}</p>
            <p><b>Email:</b> {this.state.submittedData.email}</p>
            <p><b>Qualification:</b> {this.state.submittedData.qualification}</p>
          </div>
        )}

      </div>
    );
  }
}

export default StudentForm;