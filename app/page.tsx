"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

const INITIAL = {
  business_name: "",
  vat_number: "",
  registration_no: "",
  contact_name: "",
  phone: "",
  email: "",
  delivery_address: "",
  recipient_name: "",
  recipient_phone: "",
  recipient_email: "",
  notes: "",
  signature: "",
  sign_date: "",
};

export default function OnboardingPage() {
  const [form, setForm] = useState(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Submission failed");
        return;
      }

      setSuccess(true);
      setForm(INITIAL);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="top-stripe" />
      <div className="page">
        <form onSubmit={handleSubmit}>
          <div className="outer-frame inner-corners">
            {/* Header */}
            <div className="header">
              <Image
                className="logo-img"
                src="/logo.png"
                alt="Basilei"
                width={480}
                height={160}
                priority
              />
              <div className="brand-sub">New Client Onboarding</div>
              <div className="header-rule">
                <div className="diamond" />
              </div>
              <p className="welcome-text">
                Welcome to Basilei. Please complete this form so we can set up
                your account and ensure seamless service from the very first
                order.
              </p>
            </div>

            {/* Business Details */}
            <div className="section">
              <div className="section-label">
                Besigheidsbesonderhede · Business Details
              </div>
              <div className="field-row two-col">
                <div className="field">
                  <label className="field-label">
                    Geregistreerde Besigheidsnaam · Registered Business Name
                  </label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="e.g. Basilei (Pty) Ltd"
                    value={form.business_name}
                    onChange={(e) => update("business_name", e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label className="field-label">
                    BTW Nommer · VAT Number
                  </label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="e.g. 4123456789"
                    value={form.vat_number}
                    onChange={(e) => update("vat_number", e.target.value)}
                  />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label className="field-label">
                    Registrasienommer · Registration No.
                  </label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="e.g. 2024/123456/07"
                    value={form.registration_no}
                    onChange={(e) => update("registration_no", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <hr className="section-divider" />

            {/* Accounts Contact */}
            <div className="section">
              <div className="section-label">
                Rekeninge Kontak · Accounts Contact
              </div>
              <div className="field-row three-col">
                <div className="field">
                  <label className="field-label">
                    Kontak Naam · Contact Name
                  </label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="Full name"
                    value={form.contact_name}
                    onChange={(e) => update("contact_name", e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label className="field-label">
                    Telefoonnommer · Phone Number
                  </label>
                  <input
                    className="field-input"
                    type="tel"
                    placeholder="+27 ..."
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label">
                    E-posadres · Email Address
                  </label>
                  <input
                    className="field-input"
                    type="email"
                    placeholder="accounts@company.co.za"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <hr className="section-divider" />

            {/* Delivery Details */}
            <div className="section">
              <div className="section-label">
                Afleweringsbesonderhede · Delivery Details
              </div>
              <div className="field-row">
                <div className="field">
                  <label className="field-label">
                    Aflweringsadres · Delivery Address
                  </label>
                  <textarea
                    className="field-input"
                    placeholder="Full street address, suburb, city, postal code"
                    value={form.delivery_address}
                    onChange={(e) => update("delivery_address", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <hr className="section-divider" />

            {/* Delivery Recipient */}
            <div className="section">
              <div className="section-label">
                Persoon wat Aflewering Ontvang · Delivery Recipient
              </div>
              <div className="field-row three-col">
                <div className="field">
                  <label className="field-label">Naam · Name</label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="Recipient name"
                    value={form.recipient_name}
                    onChange={(e) => update("recipient_name", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label">Foonnommer · Phone</label>
                  <input
                    className="field-input"
                    type="tel"
                    placeholder="+27 ..."
                    value={form.recipient_phone}
                    onChange={(e) => update("recipient_phone", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label">E-posadres · Email</label>
                  <input
                    className="field-input"
                    type="email"
                    placeholder="recipient@company.co.za"
                    value={form.recipient_email}
                    onChange={(e) => update("recipient_email", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <hr className="section-divider" />

            {/* Additional Notes */}
            <div className="section">
              <div className="section-label">Notas · Additional Notes</div>
              <div className="field-row">
                <div className="field">
                  <label className="field-label">
                    Spesiale instruksies of versoeke · Special instructions or
                    requests
                  </label>
                  <textarea
                    className="field-input"
                    placeholder="Any dietary requirements, delivery windows, special handling..."
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <hr className="section-divider" />

            {/* Next Steps */}
            <div className="next-steps">
              <div className="next-steps-title">What Happens Next</div>
              <ul className="steps-list">
                <li>
                  <span className="step-num">1</span>
                  <span>
                    We review your details and set up your Basilei account
                    within 24 hours.
                  </span>
                </li>
                <li>
                  <span className="step-num">2</span>
                  <span>
                    Your dedicated account manager will reach out to discuss
                    your preferences.
                  </span>
                </li>
                <li>
                  <span className="step-num">3</span>
                  <span>
                    You&#39;ll receive a welcome pack with our current catalogue
                    and pricing.
                  </span>
                </li>
              </ul>
            </div>

            {/* Authorisation */}
            <div className="section">
              <div className="section-label">
                Magtiging · Authorisation
              </div>
              <div className="sig-row">
                <div className="field">
                  <label className="field-label">
                    Handtekening · Signature
                  </label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="Type your full name as signature"
                    value={form.signature}
                    onChange={(e) => update("signature", e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label">Datum · Date</label>
                  <input
                    className="field-input"
                    type="text"
                    placeholder="DD / MM / YYYY"
                    value={form.sign_date}
                    onChange={(e) => update("sign_date", e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="submit-btn"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Onboarding Form"}
            </button>

            {success && (
              <div className="success-msg">
                &#10003; Thank you! Your onboarding form has been submitted
                successfully.
              </div>
            )}
            {error && (
              <div
                className="success-msg"
                style={{
                  background: "#fbe9e7",
                  borderColor: "#ef9a9a",
                  color: "#c62828",
                }}
              >
                {error}
              </div>
            )}

            {/* Footer */}
            <div className="footer" style={{ marginTop: 40 }}>
              <div className="footer-rule">
                <div className="diamond" />
              </div>
              <div className="footer-note">
                Basilei · Curated with intention · Delivered with care
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
