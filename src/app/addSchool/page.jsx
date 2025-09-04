"use client";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

export default function AddSchool() {
  // ---- call ALL hooks unconditionally (top of component) ----
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState("");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // -----------------------------------------------------------

  if (!mounted) return null; // safe guard against hydration mismatch

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) setFileName(e.target.files[0].name);
    else setFileName("");
  };

  const onSubmit = async (data) => {
    try {
      setMessage("");

      // ensure real File object
      const fileFromRHF = data?.image?.[0];
      const fileFromDOM = document.getElementById("image")?.files?.[0];
      const file = fileFromRHF || fileFromDOM;
      if (!file) {
        setMessage("❌ Please choose an image before submitting.");
        return;
      }

      // upload image
      const formData = new FormData();
      formData.append("image", file, file.name);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
      const uploadResult = await uploadRes.json();
      if (!uploadResult.success) {
        setMessage("❌ Image upload failed: " + (uploadResult.error || "Unknown error"));
        return;
      }

      const schoolData = {
        name: data.name,
        address: data.address,
        city: data.city,
        state: data.state,
        contact: data.contact,
        email_id: data.email_id,
        image: uploadResult.filename, // URL on Vercel, filename locally
      };

      const res = await fetch("/api/schools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(schoolData),
      });
      const result = await res.json();

      if (result.success) {
        setMessage("✅ School added successfully!");
        reset();
        setFileName("");
      } else {
        setMessage("❌ Error: " + (result.error || "Unknown error"));
      }
    } catch (err) {
      console.error("Form Submit Error:", err);
      setMessage("❌ Failed to submit form: " + err.message);
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "30px",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "20px", textAlign: "center", color: "black" }}>
        Add School
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        encType="multipart/form-data"
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        {/* School Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ flex: "0 0 120px", fontWeight: "bold", color: "black" }}>
            School Name
          </label>
          <input
            style={{ flex: 1, padding: "8px", color: "black", backgroundColor: "#f5f5f5" }}
            {...register("name", { required: true })}
          />
        </div>

        {/* Address */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ flex: "0 0 120px", fontWeight: "bold", color: "black" }}>
            Address
          </label>
          <input
            style={{ flex: 1, padding: "8px", color: "black", backgroundColor: "#f5f5f5" }}
            {...register("address", { required: true })}
          />
        </div>

        {/* City */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ flex: "0 0 120px", fontWeight: "bold", color: "black" }}>
            City
          </label>
          <input
            style={{ flex: 1, padding: "8px", color: "black", backgroundColor: "#f5f5f5" }}
            {...register("city", { required: true })}
          />
        </div>

        {/* State */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ flex: "0 0 120px", fontWeight: "bold", color: "black" }}>
            State
          </label>
          <input
            style={{ flex: 1, padding: "8px", color: "black", backgroundColor: "#f5f5f5" }}
            {...register("state", { required: true })}
          />
        </div>

        {/* Contact */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ flex: "0 0 120px", fontWeight: "bold", color: "black" }}>
            Contact
          </label>
          <input
            type="number"
            style={{ flex: 1, padding: "8px", color: "black", backgroundColor: "#f5f5f5" }}
            {...register("contact", { required: true })}
          />
        </div>

        {/* Email */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label style={{ flex: "0 0 120px", fontWeight: "bold", color: "black" }}>
            Email
          </label>
          <input
            type="email"
            style={{ flex: 1, padding: "8px", color: "black", backgroundColor: "#f5f5f5" }}
            {...register("email_id", { required: true })}
          />
        </div>

        {/* Upload Image */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <label
            htmlFor="image"
            style={{ flex: "0 0 120px", fontWeight: "bold", color: "black", cursor: "pointer" }}
          >
            Upload Image
          </label>
          <input
            id="image"
            type="file"
            accept="image/*"
            {...register("image", { required: true })}
            onChange={handleFileChange}
          />
          {fileName && <span style={{ marginLeft: "10px", color: "black" }}>{fileName}</span>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            backgroundColor: "#0070f3",
            color: "white",
            padding: "10px",
            border: "none",
            borderRadius: "5px",
            marginTop: "10px",
          }}
        >
          Add School
        </button>
      </form>

      {message && <p style={{ marginTop: "15px", color: "black" }}>{message}</p>}
    </div>
  );
}
