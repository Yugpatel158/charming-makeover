import { site } from "@content";
import { PageHero } from "../components/ui.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

/* Starting draft: have the business owner review this before going live. */
export default function Privacy() {
  usePageMeta("Privacy Policy", "How Charming Makeover handles the information you share through this website.");

  return (
    <>
      <PageHero eyebrow="Privacy Policy" title={<>Your privacy <em>matters</em></>} />
      <section className="section">
        <div className="container prose">
          <p className="muted">Last updated: {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</p>

          <h2>What we collect</h2>
          <p>
            When you use our booking, contact or review forms, we collect the details you choose to share, such as
            your name, phone number, email, event date, location and message.
          </p>

          <h2>How we use it</h2>
          <p>
            We use your details only to respond to your enquiry, manage your booking and contact you about your
            appointment. Reviews you submit may be published on this website with your first name and city, after
            approval.
          </p>

          <h2>Sharing</h2>
          <p>We do not sell or rent your personal information. We share it only where needed to provide our services or where the law requires.</p>
          <p>
            If our own email service is unavailable, your booking or contact form is delivered to our inbox through
            FormSubmit (formsubmit.co), an email relay that passes the message on to us.
          </p>

          <h2>WhatsApp &amp; third-party links</h2>
          <p>
            If you choose to message us on WhatsApp or visit our Instagram, those services handle your data under
            their own privacy policies.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask us to update or delete the information you've shared at any time by calling{" "}
            <a href={`tel:${site.phones[0].tel}`}>{site.phones[0].display}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
