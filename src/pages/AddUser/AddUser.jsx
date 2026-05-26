import { useState } from "react";
import "./AddUser.css";

const emptyForm = {
  name: "",
  email: "",
  password: "",
  role: "Support Agent",
  department: "Operations",
  notes: ""
};

export default function AddUser({ goTo, onAddUser }) {
  const [formData, setFormData] = useState(emptyForm);

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddUser(formData);
    setFormData(emptyForm);
  };

  return (
    <section className="add-user-page">
      <div className="page-heading">
        <div>
          <p>New teammate</p>
          <h2>Add User</h2>
        </div>
        <button className="page-action" onClick={() => goTo("users")} type="button">View Users</button>
      </div>
      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          Full Name
          <input name="name" onChange={updateField} placeholder="Enter full name" required value={formData.name} />
        </label>
        <label>
          Email
          <input name="email" onChange={updateField} placeholder="name@company.com" required type="email" value={formData.email} />
        </label>
        <label>
          Password
          <input name="password" onChange={updateField} placeholder="Create password" required type="text" value={formData.password} />
        </label>
        <label>
          Role
          <select name="role" onChange={updateField} value={formData.role}>
            <option>Support Agent</option>
            <option>Team Lead</option>
            <option>Project Manager</option>
            <option>Admin</option>
          </select>
        </label>
        <label>
          Department
          <select name="department" onChange={updateField} value={formData.department}>
            <option>Operations</option>
            <option>Projects</option>
            <option>Support</option>
            <option>Management</option>
          </select>
        </label>
        <label className="wide-field">
          Notes
          <textarea name="notes" onChange={updateField} placeholder="Add shift, access, or onboarding details" rows="5" value={formData.notes} />
        </label>
        <div className="form-actions">
          <button type="button" onClick={() => goTo("dashboard")}>Cancel</button>
          <button type="submit">Save User</button>
        </div>
      </form>
    </section>
  );
}
