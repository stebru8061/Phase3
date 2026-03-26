// AdminDashboard.jsx
// This page includes full CRUD functionality and wildcard search.
// Users can add, edit, delete, and search customer records on the same page.

import { useMemo, useState } from "react";

export default function AdminDashboard() {
  // Demo customer records for this assignment.
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Amanda Smith",
      email: "amanda.smith@email.com",
      phone: "843-555-1001",
      reservationDate: "2026-03-20",
    },
    {
      id: 2,
      name: "Daniel Brown",
      email: "daniel.brown@email.com",
      phone: "843-555-1002",
      reservationDate: "2026-03-21",
    },
    {
      id: 3,
      name: "Maria Johnson",
      email: "maria.j@email.com",
      phone: "843-555-1003",
      reservationDate: "2026-03-22",
    },
    {
      id: 4,
      name: "Andrew Miller",
      email: "andrew.m@email.com",
      phone: "843-555-1004",
      reservationDate: "2026-03-23",
    },
    {
      id: 5,
      name: "Anna Williams",
      email: "anna.w@email.com",
      phone: "843-555-1005",
      reservationDate: "2026-03-24",
    },
  ]);

  // Search field state
  const [searchTerm, setSearchTerm] = useState("");

  // Status message for user feedback
  const [statusMessage, setStatusMessage] = useState("");

  // Tracks whether user is editing a record
  const [editingId, setEditingId] = useState(null);

  // Form data for add/edit
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    reservationDate: "",
  });

  function handleFormChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function clearForm() {
    setFormData({
      name: "",
      email: "",
      phone: "",
      reservationDate: "",
    });
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Very simple validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.reservationDate.trim()
    ) {
      setStatusMessage("Please complete all fields.");
      return;
    }

    if (editingId !== null) {
      // Update existing record
      const updatedCustomers = customers.map((customer) =>
        customer.id === editingId ? { ...customer, ...formData } : customer
      );

      setCustomers(updatedCustomers);
      setStatusMessage("Customer record updated successfully.");
    } else {
      // Add new record
      const newCustomer = {
        id: Date.now(),
        ...formData,
      };

      setCustomers([...customers, newCustomer]);
      setStatusMessage("Customer record added successfully.");
    }

    clearForm();
  }

  function handleEdit(customer) {
    setEditingId(customer.id);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      reservationDate: customer.reservationDate,
    });
    setStatusMessage("Editing selected record.");
  }

  function handleDelete(id) {
    const updatedCustomers = customers.filter((customer) => customer.id !== id);
    setCustomers(updatedCustomers);

    // If the deleted record was being edited, reset the form
    if (editingId === id) {
      clearForm();
    }

    setStatusMessage("Customer record deleted successfully.");
  }

  // Wildcard search logic
  const filteredCustomers = useMemo(() => {
    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) {
      return customers;
    }

    const escapedValue = trimmedSearch.replace(
      /[.+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const regexPattern = escapedValue.replace(/\*/g, ".*");
    const regex = new RegExp(regexPattern, "i");

    return customers.filter((customer) => {
      return (
        regex.test(customer.name) ||
        regex.test(customer.email) ||
        regex.test(customer.phone) ||
        regex.test(customer.reservationDate)
      );
    });
  }, [searchTerm, customers]);

  return (
    <section className="page">
      <div className="container">
        <div className="page-header">
          <p className="eyebrow">Management Portal</p>
          <h1>Admin Dashboard</h1>
          <p>
            This area allows restaurant managers to search, add, edit, and
            delete customer reservation records.
          </p>
        </div>

        {/* Add / Edit Form */}
        <div className="dashboard-card search-card">
          <h2>{editingId !== null ? "Edit Customer Record" : "Add Customer Record"}</h2>

          {statusMessage && <p className="status-message">{statusMessage}</p>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="Enter customer name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleFormChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Reservation Date</label>
              <input
                type="date"
                name="reservationDate"
                value={formData.reservationDate}
                onChange={handleFormChange}
                required
              />
            </div>

            <div className="crud-button-row">
              <button type="submit" className="gold-button">
                {editingId !== null ? "Save Changes" : "Add Record"}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  className="outline-button"
                  onClick={clearForm}
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Search Section */}
        <div className="dashboard-card search-card">
          <h2>Customer Search</h2>
          <p>
            Search customer records by name, email, phone number, or reservation
            date. Use <strong>*</strong> as a wildcard.
          </p>
          <p>
            Example searches: <strong>An*</strong>, <strong>*son</strong>,{" "}
            <strong>*@email.com</strong>
          </p>

          <div className="search-bar">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter search text with optional wildcard *"
            />
          </div>

          <div className="results-header">
            <strong>Records Returned:</strong> {filteredCustomers.length}
          </div>

          <div className="results-list">
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <div key={customer.id} className="result-card">
                  <h3>{customer.name}</h3>
                  <p>
                    <strong>Email:</strong> {customer.email}
                  </p>
                  <p>
                    <strong>Phone:</strong> {customer.phone}
                  </p>
                  <p>
                    <strong>Reservation Date:</strong> {customer.reservationDate}
                  </p>

                  <div className="crud-button-row">
                    <button
                      type="button"
                      className="gold-button"
                      onClick={() => handleEdit(customer)}
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      className="outline-button delete-button"
                      onClick={() => handleDelete(customer.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>No matching records were found.</p>
            )}
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h2>Reservations</h2>
            <p>View upcoming bookings, customer names, and reservation times.</p>
          </div>

          <div className="dashboard-card">
            <h2>Customers</h2>
            <p>Search customer records and manage reservation history.</p>
          </div>

          <div className="dashboard-card">
            <h2>Employees</h2>
            <p>Manage employee records, roles, and contact details.</p>
          </div>

          <div className="dashboard-card">
            <h2>Inventory Shipments</h2>
            <p>Track incoming stock shipments and current inventory items.</p>
          </div>

          <div className="dashboard-card">
            <h2>Sales Reports</h2>
            <p>Review sales activity and sales tax summary information.</p>
          </div>

          <div className="dashboard-card">
            <h2>Restaurant Settings</h2>
            <p>Update hours of operation, phone number, and business details.</p>
          </div>
        </div>
      </div>
    </section>
  );
}