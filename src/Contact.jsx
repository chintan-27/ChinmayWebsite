import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { PageIntro } from "./SiteContent.jsx";

export const enquiryIntro = "Please contact us if you require any additional information or have any questions about our products or services.";
export const contactEmail = "info@siddhivinayakcopperpipes.com";

const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const contacts = [
  {
    name: "Himmat Jain",
    phones: ["+91 93246 74547", "+91 98205 67689", "+91 89284 39104"],
    emails: ["himmat@siddhivinayakcopperpipes.com", contactEmail],
  },
  {
    name: "Chinmay Jain",
    phones: ["+91 98205 70589", "+91 87803 22496"],
    emails: ["chinmay@siddhivinayakcopperpipes.com", "chinmay932jain@gmail.com"],
  },
];

export function EnquiryForm({ subject = "", showHeading = false }) {
  const [status, setStatus] = useState("ready");
  const sending = useRef(false);
  const { serviceId, templateId, publicKey } = emailConfig;
  const configured = Boolean(serviceId && templateId && publicKey);

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;

    const form = event.currentTarget;
    if (!configured) {
      const values = new FormData(form);
      const emailSubject = encodeURIComponent(values.get("subject"));
      const body = encodeURIComponent(`${values.get("message")}\n\n${values.get("from_name")}\n${values.get("from_email")}`);
      window.location.href = `mailto:${contactEmail}?subject=${emailSubject}&body=${body}`;
      setStatus("draft");
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      {showHeading && (
        <>
          <h2 className="center-title">Get In Touch</h2>
          <p className="section-intro">{enquiryIntro}</p>
        </>
      )}
      <input type="hidden" name="contact_number" />
      <div className="form-row">
        <label>Name<input name="from_name" autoComplete="name" maxLength={120} required /></label>
        <label>Email<input name="from_email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Subject<input name="subject" defaultValue={subject} maxLength={200} required /></label>
      <label>Message<textarea name="message" rows={6} maxLength={5000} placeholder="Include the material, dimensions and quantity you need." required /></label>
      <button className="button button-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : configured ? "Send enquiry" : "Open email draft"} <span aria-hidden="true">→</span>
      </button>
      <div role="status" className="form-status">
        {status === "sent" && <p>Your enquiry was sent.</p>}
        {status === "draft" && <p>Send the draft from your email app, or email us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>}
      </div>
      {status === "error" && <p role="alert">Your enquiry could not be sent. Try again or <a href={`mailto:${contactEmail}`}>email us directly</a>.</p>}
    </form>
  );
}

export default function Contact() {
  const [params] = useSearchParams();
  const product = params.get("product");
  const subject = product ? `Enquiry about ${product}`.slice(0, 200) : "";

  return (
    <section className="container page-section">
      <PageIntro title="Contact Us" />
      <div className="contact-layout">
        <div className="contact-details">
          <h2>Siddhivinayak Impex</h2>
          <address>Plot 14 and 15, Vithal Industrial Estate, Village Dongari, Palghar, Maharashtra 401606</address>
          <h2>Siddhivinayak Extrusion Pvt. Ltd.</h2>
          <address>B/9, New Sonal Industrial Estate, Saki Vihar Road, Saki Naka, Andheri East, Mumbai</address>
          <h2>Contact Info</h2>
          {contacts.map(({ name, phones, emails }) => (
            <address key={name}>
              <strong>{name}</strong>
              {phones.map((phone) => <a href={`tel:${phone.replaceAll(" ", "")}`} key={phone}>{phone}</a>)}
              {emails.map((email) => <a href={`mailto:${email}`} key={email}>{email}</a>)}
            </address>
          ))}
        </div>
        <EnquiryForm key={subject} subject={subject} showHeading />
      </div>
    </section>
  );
}
