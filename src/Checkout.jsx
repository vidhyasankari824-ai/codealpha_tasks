import React, { useState } from "react";

function Checkout() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order placed successfully! 🎉");
  };

  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">
        Checkout
      </h2>

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
        <form onSubmit={handleSubmit}>
          {Object.keys(form).map((field) => (
            <div className="mb-3" key={field}>
              <label className="form-label text-capitalize">
                {field}
              </label>

              <input
                type={field === "email" ? "email" : "text"}
                className="form-control"
                placeholder={`Enter your ${field}`}
                value={form[field]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [field]: e.target.value
                  })
                }
                required
              />
            </div>
          ))}

          <button className="btn btn-dark w-100" type="submit">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;