import { useState } from "react";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import { BUILDER_SLOTS } from "../../data/builderSlots";
import { validateProduct } from "../../utils/validators";

const EMPTY_VALUES = {
  name: "",
  category: "",
  spec: "",
  price: "",
  stock: "",
  socket: "",
  image: "",
};

const PRODUCT_CATEGORIES = [...BUILDER_SLOTS, "Case", "Cooler"];

function toFormValues(product) {
  if (!product) return EMPTY_VALUES;

  return {
    name: product.name,
    category: product.category,
    spec: product.spec || "",
    price: String(product.price),
    stock: String(product.stock ?? 0),
    socket: product.socket || "",
    image: product.image || "",
  };
}

<<<<<<< HEAD
function ProductForm({ product, onSave, onCancel, onUploadImage, saving = false, error = "" }) {
  const [values, setValues] = useState(() => toFormValues(product));
  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageError, setImageError] = useState("");
=======
function ProductForm({ product, onSave, onCancel, saving = false, error = "" }) {
  const [values, setValues] = useState(() => toFormValues(product));
  const [errors, setErrors] = useState({});
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

<<<<<<< HEAD
  const handleImageUpload = async () => {
    if (!imageFile) return;
    setUploadingImage(true);
    setImageError("");
    try {
      const url = await onUploadImage(imageFile);
      setValues((current) => ({ ...current, image: url }));
      setImageFile(null);
    } catch (uploadError) {
      setImageError(uploadError.message || "Could not upload this image.");
    } finally {
      setUploadingImage(false);
    }
  };

=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateProduct(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleaned = {
      name: values.name.trim(),
      category: values.category,
      spec: values.spec.trim(),
      price: Number(values.price),
      image: values.image.trim(),
      ...(values.stock !== "" ? { stock: Number(values.stock) } : {}),
    };
    if (values.socket.trim()) {
      cleaned.socket = values.socket.trim().toUpperCase();
    }

    onSave(cleaned);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-3xl border border-border bg-white p-5 shadow-lg shadow-ink/5 sm:p-7"
    >
      <h2 className="text-xl font-bold text-ink">
        {product ? "Edit product" : "Add product"}
      </h2>

      <Input
        id="name"
        name="name"
        label="Product name"
        placeholder="For example Ryzen 5 5600"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="text-sm text-muted">
          Category
        </label>
        <select
          id="category"
          name="category"
          value={values.category}
          onChange={handleChange}
        className="h-12 rounded-xl border border-border bg-bg/60 px-3 text-ink outline-none transition focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary/10"
        >
          <option value="">Choose a category</option>
          {PRODUCT_CATEGORIES.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="text-sm text-danger">{errors.category}</p>
        )}
      </div>

      <Input
        id="spec"
        name="spec"
        label="Short details"
        placeholder="For example 6 cores, 12 threads"
        value={values.spec}
        onChange={handleChange}
      />
      <Input
        id="price"
        name="price"
        type="number"
        label="Price (Rs)"
        placeholder="25000"
        value={values.price}
        onChange={handleChange}
        error={errors.price}
      />
      <Input
        id="stock"
        name="stock"
        type="number"
        min="0"
        step="1"
        label="Stock quantity"
        placeholder="10"
        value={values.stock}
        onChange={handleChange}
        error={errors.stock}
      />
      <Input
        id="socket"
        name="socket"
        label="Socket (processors and motherboards only)"
        placeholder="For example AM4"
        value={values.socket}
        onChange={handleChange}
        error={errors.socket}
      />
<<<<<<< HEAD
      <div className="flex flex-col gap-2">
        <label htmlFor="image-file" className="text-sm text-muted">Upload product image (optional, max 5 MB)</label>
        <input
          id="image-file"
          type="file"
          accept="image/*"
          onChange={(event) => {
            setImageFile(event.target.files?.[0] || null);
            setImageError("");
          }}
          className="rounded-xl border border-border bg-white/80 p-3 text-sm text-ink"
        />
        {imageFile && (
          <Button type="button" variant="ghost" disabled={uploadingImage} onClick={handleImageUpload}>
            {uploadingImage ? "Uploading image…" : "Upload image to Cloudinary"}
          </Button>
        )}
        {imageError && <p role="alert" className="text-sm text-danger">{imageError}</p>}
      </div>
      <Input
        id="image"
        name="image"
        label="Image URL (optional)"
        placeholder="https://res.cloudinary.com/..."
=======
      <Input
        id="image"
        name="image"
        label="Product image path (optional)"
        placeholder="/images/rtx-4060.jpg"
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        value={values.image}
        onChange={handleChange}
      />

      {error && <p role="alert" className="text-sm font-medium text-danger">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={saving}>{saving ? "Saving…" : product ? "Save changes" : "Save product"}</Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default ProductForm;
