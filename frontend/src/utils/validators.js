<<<<<<< HEAD
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const PERSON_NAME_PATTERN = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;
const validPersonName = (value, maxLength = 80) => {
  const name = typeof value === "string" ? value.trim() : "";
  return name.length >= 2 && name.length <= maxLength && PERSON_NAME_PATTERN.test(name);
};

export function validateLogin({ email, password }) {
  const errors = {};
  const cleanEmail = typeof email === "string" ? email.trim() : "";
  const cleanPassword = typeof password === "string" ? password : "";

  if (!EMAIL_PATTERN.test(cleanEmail) || cleanEmail.length > 254) {
    errors.email = "Enter a valid email address.";
  }
  const passwordBytes = new TextEncoder().encode(cleanPassword).length;
  if (!cleanPassword.trim()) {
    errors.password = "Enter your account password.";
  } else if (cleanPassword.length < 8 || cleanPassword.length > 72 || passwordBytes > 72) {
    errors.password = "Password must be 8-72 characters and no more than 72 UTF-8 bytes.";
=======
const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

export function validateLogin({ email, password }) {
  const errors = {};

  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!password) {
    errors.password = "Enter your password.";
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  }

  return errors;
}

export function validateSignup({ name, email, password, confirmPassword }) {
  const errors = {};
<<<<<<< HEAD
  const passwordBytes = new TextEncoder().encode(password).length;

  if (!validPersonName(name)) {
    errors.name = "Use 2-80 letters; spaces, apostrophes, hyphens and periods are allowed.";
  }
  if (!EMAIL_PATTERN.test(email.trim()) || email.trim().length > 254) {
    errors.email = "Enter a valid email address.";
  }
  if (password.length < 8 || password.length > 72 || passwordBytes > 72 || !password.trim()) {
    errors.password = "Use 8-72 characters and no more than 72 UTF-8 bytes; don't use only spaces.";
=======

  if (name.trim().length < 2) {
    errors.name = "Enter your full name.";
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (password.length < 8) {
    errors.password = "Use at least 8 characters.";
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  }
  if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export function validateCheckout({ fullName, phone, city, address }) {
  const errors = {};

<<<<<<< HEAD
  if (!validPersonName(fullName)) {
    errors.fullName = "Use 2-80 letters; spaces, apostrophes, hyphens and periods are allowed.";
  }
  if (!/^03\d{9}$/.test((phone || "").replace(/[\s-]/g, ""))) {
    errors.phone = "Enter a valid mobile number, for example 0300 1234567.";
  }
  if (!["Islamabad", "Rawalpindi", "Lahore", "Karachi", "Peshawar", "Other"].includes(city)) {
    errors.city = "Choose your city.";
  }
  const cleanAddress = typeof address === "string" ? address.trim() : "";
  // eslint-disable-next-line no-control-regex -- control characters are invalid in a delivery address
  const hasControlCharacters = /[\u0000-\u001F\u007F]/.test(cleanAddress);
  if (cleanAddress.length < 10 || cleanAddress.length > 200 || hasControlCharacters) {
    errors.address = "Enter a 10-200 character address with house, street and area details.";
=======
  if (fullName.trim().length < 2) {
    errors.fullName = "Enter your full name.";
  }
  if (!/^03\d{9}$/.test(phone.replace(/[\s-]/g, ""))) {
    errors.phone = "Enter a valid mobile number, for example 0300 1234567.";
  }
  if (!city) {
    errors.city = "Choose your city.";
  }
  if (address.trim().length < 10) {
    errors.address = "Enter your full delivery address.";
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  }

  return errors;
}

const SOCKET_CATEGORIES = ["Processor", "Motherboard"];
export function validateProduct({ name, category, price, stock, socket }) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Enter the product name.";
  }
  if (!category) {
    errors.category = "Choose a category.";
  }
  if (!(Number(price) > 0)) {
    errors.price = "Enter a price greater than 0.";
  }

  if (
    stock !== "" &&
    stock !== undefined &&
    (!Number.isInteger(Number(stock)) || Number(stock) < 0)
  ) {
    errors.stock = "Stock must be a whole number of 0 or more.";
  }

  if (SOCKET_CATEGORIES.includes(category) && !socket.trim()){
    errors.socket ="Enter the socket, for example AM4.";
  }
  return errors;
}


