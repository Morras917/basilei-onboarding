import { getAllSubmissions } from "@/lib/db";

export const dynamic = "force-dynamic";

export default function SubmissionsPage() {
  const submissions = getAllSubmissions();

  return (
    <>
      <div className="top-stripe" />
      <div className="page">
        <div className="outer-frame inner-corners">
          <div className="header">
            <div className="brand-sub">Basilei · Submissions</div>
            <div className="header-rule">
              <div className="diamond" />
            </div>
          </div>

          {submissions.length === 0 ? (
            <p className="welcome-text">No submissions yet.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table className="submissions-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Business Name</th>
                    <th>VAT</th>
                    <th>Reg No.</th>
                    <th>Contact</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Delivery Address</th>
                    <th>Recipient</th>
                    <th>Notes</th>
                    <th>Signature</th>
                    <th>Date</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((s) => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.business_name}</td>
                      <td>{s.vat_number}</td>
                      <td>{s.registration_no}</td>
                      <td>{s.contact_name}</td>
                      <td>{s.phone}</td>
                      <td>{s.email}</td>
                      <td>{s.delivery_address}</td>
                      <td>
                        {s.recipient_name}
                        {s.recipient_phone && <br />}
                        {s.recipient_phone}
                        {s.recipient_email && <br />}
                        {s.recipient_email}
                      </td>
                      <td>{s.notes}</td>
                      <td>{s.signature}</td>
                      <td>{s.sign_date}</td>
                      <td>{s.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="footer" style={{ marginTop: 40 }}>
            <div className="footer-rule">
              <div className="diamond" />
            </div>
            <div className="footer-note">
              <a href="/" style={{ color: "var(--gold)", textDecoration: "underline" }}>
                ← Back to onboarding form
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
