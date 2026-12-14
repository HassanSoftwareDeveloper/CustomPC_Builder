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
  const [showValidation, setShowValidation] = useState(false);

  const handleChange = (event) => {
    const nextValues = {
      ...values,
      [event.target.name]: event.target.value,
    };
    setValues(nextValues);
    if (showValidation) setErrors(validateCheckout(nextValues));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateCheckout(values);
    setShowValidation(true);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="checkout-form flex flex-col gap-4">
      <Input
        id="fullName"
        name="fullName"
        label="Full name"
        placeholder="Letters only, e.g. Hassan Ali"
        maxLength={80}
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
        maxLength={13}
        inputMode="tel"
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
          aria-invalid={Boolean(errors.city)}
          aria-describedby={errors.city ? "city-error" : undefined}
          value={values.city}
          onChange={handleChange}
          className="checkout-select h-12 rounded-xl border border-border bg-white px-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
        >
          <option value="">Choose your city</option>
          {CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        {errors.city && <p id="city-error" className="text-sm text-danger">{errors.city}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="address" className="text-sm text-muted">
          Delivery address
        </label>
        <textarea
          id="address"
          name="address"
          rows={3}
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
        <legend className="text-sm text-muted">Payment method</legend>
        {PAYMENT_METHODS.map((method) => (
          <label
            key={method.value}
            className="checkout-payment__option flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-white p-3 text-sm font-medium text-ink transition hover:border-primary/40 hover:bg-primary/5"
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

      <Button type="submit" disabled={submitting} className="mt-1 rounded-lg">
        {submitting ? "Placing your order…" : "Place order"}
      </Button>
    </form>
  );
}

export default CheckoutForm;
