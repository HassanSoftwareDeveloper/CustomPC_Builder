import { useState } from "react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { validateCheckout } from "../../utils/validators";

const CITIES = [
  "Islamabad",
  "Rawalpindi",
  "Lahore",
  "Karachi",
  "Peshawar",
  "Other",
];

const PAYMENT_METHODS = [
  { value: "cod", label: "Cash on delivery" },
  { value: "bank", label: "Bank transfer" },
];

const INITIAL_VALUES = {
  fullName: "",
  phone: "",
  city: "",
  address: "",
  paymentMethod: "cod",
};

function CheckoutForm({ onSubmit, initialName = "", submitting = false }) {
  const [values, setValues] = useState(() => ({
    ...INITIAL_VALUES,
    fullName: initialName,
  }));
  const [errors, setErrors] = useState({});
<<<<<<< HEAD
  const [showValidation, setShowValidation] = useState(false);

  const handleChange = (event) => {
    const nextValues = {
      ...values,
      [event.target.name]: event.target.value,
    };
    setValues(nextValues);
    if (showValidation) setErrors(validateCheckout(nextValues));
=======

  const handleChange = (event) => {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateCheckout(values);
<<<<<<< HEAD
    setShowValidation(true);
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onSubmit(values);
  };

  return (
<<<<<<< HEAD
    <form onSubmit={handleSubmit} noValidate className="checkout-form flex flex-col gap-4">
=======
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      <Input
        id="fullName"
        name="fullName"
        label="Full name"
<<<<<<< HEAD
        placeholder="Letters only, e.g. Hassan Ali"
        maxLength={80}
=======
        placeholder="Your name"
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        value={values.fullName}
        onChange={handleChange}
        error={errors.fullName}
      />
      <Input
        id="phone"
        name="phone"
        type="tel"
        label="Mobile number"
        placeholder="0300 1234567"
<<<<<<< HEAD
        maxLength={13}
        inputMode="tel"
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        value={values.phone}
        onChange={handleChange}
        error={errors.phone}
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="city" className="text-sm text-muted">
          City
        </label>
        <select
          id="city"
          name="city"
<<<<<<< HEAD
          aria-invalid={Boolean(errors.city)}
          aria-describedby={errors.city ? "city-error" : undefined}
          value={values.city}
          onChange={handleChange}
          className="checkout-select h-12 rounded-xl border border-border bg-white px-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
=======
          value={values.city}
          onChange={handleChange}
          className="h-12 rounded-xl border border-border/80 bg-white/80 px-3 text-sm text-ink focus:border-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/10"
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        >
          <option value="">Choose your city</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
<<<<<<< HEAD
        {errors.city && <p id="city-error" className="text-sm text-danger">{errors.city}</p>}
=======
        {errors.city && <p className="text-sm text-danger">{errors.city}</p>}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="address" className="text-sm text-muted">
          Delivery address
        </label>
        <textarea
          id="address"
          name="address"
          rows={3}
<<<<<<< HEAD
          maxLength={200}
          aria-invalid={Boolean(errors.address)}
          aria-describedby={errors.address ? "address-error" : undefined}
          placeholder="House/flat, street, area (10-200 characters)"
          value={values.address}
          onChange={handleChange}
          className="checkout-textarea rounded-xl border border-border bg-white px-3.5 py-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
        />
        {errors.address && (
          <p id="address-error" className="text-sm text-danger">{errors.address}</p>
        )}
      </div>

      <fieldset className="checkout-payment flex flex-col gap-2">
=======
          placeholder="House, street, area"
          value={values.address}
          onChange={handleChange}
          className="rounded-xl border border-border/80 bg-white/80 px-3.5 py-3 text-sm text-ink focus:border-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/10"
        />
        {errors.address && (
          <p className="text-sm text-danger">{errors.address}</p>
        )}
      </div>

      <fieldset className="flex flex-col gap-2">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        <legend className="text-sm text-muted">Payment method</legend>
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.value}
<<<<<<< HEAD
            className="checkout-payment__option flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-white p-3 text-sm font-medium text-ink transition hover:border-primary/40 hover:bg-primary/5"
=======
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-border/80 bg-white/70 p-3 text-sm font-medium text-ink transition hover:border-primary/25 hover:bg-primary/5"
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
          >
            <input
              type="radio"
              name="paymentMethod"
              value={method.value}
              checked={values.paymentMethod === method.value}
              onChange={handleChange}
            />
            {method.label}
          </label>
        ))}
      </fieldset>

<<<<<<< HEAD
      <Button type="submit" disabled={submitting} className="mt-1 rounded-lg">
=======
      <Button type="submit" disabled={submitting} className="mt-1 rounded-full">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        {submitting ? "Placing your order…" : "Place order"}
      </Button>
    </form>
  );
}

export default CheckoutForm;
