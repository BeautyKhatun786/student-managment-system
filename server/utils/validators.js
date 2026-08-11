// Shared backend validation helpers. The frontend validates too, but
// the backend never trusts client input.

export const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());

export const isValidPhone = (phone) =>
  /^[0-9+\-\s()]{7,20}$/.test(String(phone || "").trim());

export const isValidGender = (gender) =>
  ["Male", "Female", "Other"].includes(gender);

export const isValidStatus = (status) =>
  ["Active", "Inactive"].includes(status);

export const isValidDateOfBirth = (dob) => {
  const date = new Date(dob);
  if (Number.isNaN(date.getTime())) return false;
  return date < new Date(); // must not be in the future
};

export const validateStudentPayload = (body, { partial = false } = {}) => {
  const errors = [];
  const required = (key, label) => {
    if (!partial && (body[key] === undefined || body[key] === null || String(body[key]).trim() === "")) {
      errors.push(`${label} is required.`);
    }
  };

  required("fullName", "Full name");
  required("email", "Email");
  required("phone", "Phone number");
  required("gender", "Gender");
  required("dateOfBirth", "Date of birth");
  required("course", "Course");
  required("address", "Address");

  if (body.fullName !== undefined) {
    const len = String(body.fullName).trim().length;
    if (len && (len < 3 || len > 100)) {
      errors.push("Full name must be between 3 and 100 characters.");
    }
  }

  if (body.email !== undefined && String(body.email).trim() && !isValidEmail(body.email)) {
    errors.push("A valid email address is required.");
  }

  if (body.phone !== undefined && String(body.phone).trim() && !isValidPhone(body.phone)) {
    errors.push("A valid phone number is required.");
  }

  if (body.gender !== undefined && String(body.gender).trim() && !isValidGender(body.gender)) {
    errors.push("Gender must be Male, Female, or Other.");
  }

  if (body.status !== undefined && String(body.status).trim() && !isValidStatus(body.status)) {
    errors.push("Status must be Active or Inactive.");
  }

  if (body.dateOfBirth !== undefined && String(body.dateOfBirth).trim() && !isValidDateOfBirth(body.dateOfBirth)) {
    errors.push("Date of birth must be a valid date and cannot be in the future.");
  }

  return errors;
};
