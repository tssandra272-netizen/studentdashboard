import { useEffect, useState } from "react";
import {
  UserRound,
  Save,
  X,
  Camera,
  AlertCircle,
} from "lucide-react";

export default function StudentForm({
  initialData,
  onSubmit,
  submitText,
  submitLabel,
  busy = false,
}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    image: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || "",
        lastName: initialData.lastName || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        age: initialData.age || "",
        gender: initialData.gender || "",
        address:
          typeof initialData.address === "object"
            ? initialData.address?.address || ""
            : initialData.address || "",
        city: initialData.address?.city || "",
        state: initialData.address?.state || "",
        image: initialData.image || "",
      });
    }
  }, [initialData]);

  // Validate individual fields
  const validateField = (name, value) => {
    const val = String(value ?? "").trim();

    switch (name) {
      case "firstName":
      case "lastName":
        if (!val) return "This field is required";
        if (!/^[a-zA-Z\s'-]+$/.test(val))
          return "Only letters are allowed";
        if (val.length < 2)
          return "At least 2 characters required";
        return "";

      case "email":
        if (!val) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))
          return "Enter a valid email address";
        return "";

      case "phone": {
        if (!val) return "Phone number is required";

        const digits = val.replace(/\D/g, "");

        if (digits.length < 10 || digits.length > 15)
          return "Enter a valid phone number (10–15 digits)";

        return "";
      }

      case "age": {
        if (!val) return "Age is required";

        const age = Number(val);

        if (!Number.isInteger(age) || age < 5 || age > 100)
          return "Age must be between 5 and 100";

        return "";
      }

      case "gender":
        if (!val) return "Please select gender";
        return "";

      case "address":
        if (!val) return "Address is required";
        if (val.length < 3) return "Enter a valid address";
        return "";

      case "city":
        if (!val) return "City is required";
        return "";

      case "state":
        if (!val) return "State is required";
        return "";

      case "image":
        if (val) {
          try {
            const url = new URL(val);

            if (!["http:", "https:"].includes(url.protocol))
              return "Enter a valid image URL";
          } catch {
            return "Enter a valid image URL";
          }
        }
        return "";

      default:
        return "";
    }
  };

  // Validate all fields
  const validateForm = () => {
    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    const updatedData = {
      ...formData,
      [name]: value,
    };

    setFormData(updatedData);

    if (submitted || errors[name]) {
      const error = validateField(name, value);

      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  };

  // Validate when leaving an input
  const handleBlur = (e) => {
    const { name, value } = e.target;

    const error = validateField(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted(true);

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    const studentData = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      age: Number(formData.age),
      address: {
        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
      },
    };

    await onSubmit(studentData);
  };

  const inputStyle = (field) =>
    `w-full rounded-xl border bg-[#FFFEFC] px-4 py-3 text-sm text-[#3B2923] outline-none transition placeholder:text-[#B6A69A] focus:ring-2 ${
      errors[field]
        ? "border-red-400 focus:border-red-400 focus:ring-red-100"
        : "border-[#E9DDD2] focus:border-[#795548] focus:ring-[#795548]/10"
    }`;

  const labelStyle =
    "mb-2 block text-sm font-semibold text-[#4B3830]";

  const ErrorText = ({ message }) =>
    message ? (
      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-500">
        <AlertCircle size={13} />
        {message}
      </p>
    ) : null;

  return (
    <div className="mx-auto w-full max-w-5xl">

      <div className="mb-7">
        <h2 className="text-2xl font-bold text-[#3B2923]">
          {initialData ? "Edit Student" : "Add New Student"}
        </h2>

        <p className="mt-1 text-sm text-[#9B8B80]">
          {initialData
            ? "Update and manage student information."
            : "Fill in the details to create a student profile."}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="overflow-hidden rounded-2xl border border-[#EEE5DC] bg-white shadow-sm"
      >
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-[#EEE5DC] px-6 py-5 sm:px-8">
          <div className="rounded-xl bg-[#F2E8DF] p-3 text-[#795548]">
            <UserRound size={23} />
          </div>

          <div>
            <h3 className="font-bold text-[#3B2923]">
              Student Information
            </h3>

            <p className="text-sm text-[#A39387]">
              Enter the student details below.
            </p>
          </div>
        </div>

        {/* Fields */}
        <div className="grid grid-cols-1 gap-x-7 gap-y-5 p-6 sm:grid-cols-2 sm:p-8">

          {[
            ["firstName", "First Name", "Enter first name"],
            ["lastName", "Last Name", "Enter last name"],
            ["email", "Email Address", "student@example.com"],
            ["phone", "Phone Number", "+91 9876543210"],
            ["age", "Age", "Enter age"],
          ].map(([name, label, placeholder]) => (
            <div key={name}>
              <label className={labelStyle}>
                {label} <span className="text-red-500">*</span>
              </label>

              <input
                type={name === "age" ? "number" : name === "email" ? "email" : "text"}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={placeholder}
                className={inputStyle(name)}
              />

              <ErrorText message={errors[name]} />
            </div>
          ))}

          {/* Gender */}
          <div>
            <label className={labelStyle}>
              Gender <span className="text-red-500">*</span>
            </label>

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              onBlur={handleBlur}
              className={inputStyle("gender")}
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>

            <ErrorText message={errors.gender} />
          </div>

          {/* Address */}
          {[
            ["address", "Street Address", "Enter street address"],
            ["city", "City", "Enter city"],
            ["state", "State", "Enter state"],
          ].map(([name, label, placeholder]) => (
            <div key={name}>
              <label className={labelStyle}>
                {label} <span className="text-red-500">*</span>
              </label>

              <input
                name={name}
                value={formData[name]}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder={placeholder}
                className={inputStyle(name)}
              />

              <ErrorText message={errors[name]} />
            </div>
          ))}

          {/* Image URL */}
          <div>
            <label className={labelStyle}>
              Profile Image URL (Optional)
            </label>

            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Paste image URL"
              className={inputStyle("image")}
            />

            <ErrorText message={errors.image} />
          </div>

          {/* Preview */}
          <div className="sm:col-span-2">
            <div className="rounded-xl border border-dashed border-[#DCCABD] bg-[#FBF8F4] p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-[#E9DDD2] bg-[#F2E8DF]">
                  {formData.image && !errors.image ? (
                    <img
                      src={formData.image}
                      alt="Student"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <Camera size={28} className="text-[#795548]" />
                  )}
                </div>

                <div>
                  <h4 className="font-semibold text-[#3B2923]">
                    Profile Image Preview
                  </h4>

                  <p className="mt-1 text-xs text-[#A39387]">
                    Your student's image will appear here.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#EEE5DC] bg-[#FFFEFC] px-6 py-5 sm:flex-row sm:px-8">
          <button
            type="button"
            disabled={busy}
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#E4D6CB] px-6 py-3 text-sm font-semibold text-[#795548] hover:bg-[#F8F5F0] disabled:opacity-50"
          >
            <X size={17} />
            Cancel
          </button>

          <button
            type="submit"
            disabled={busy}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#795548] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#5D4037] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save size={17} />
            {busy ? "Saving..." : submitText || submitLabel || "Save Student"}
          </button>
        </div>
      </form>
    </div>
  );
}