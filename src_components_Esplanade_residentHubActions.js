import { jsPDF } from "jspdf";

const PROPERTY = {
  name: "The Esplanade",
  address: "500 Lunalilo Home Road, Honolulu, HI 96825",
  phone: "(808) 395-8155",
  email: "theesplanadeadmin@hawaiiantel.net",
};

const AMENITIES = [
  "Oversized salt water pool",
  "Jacuzzi",
  "Fitness center",
  "Tennis, pickleball & practice courts",
  "Barbecue grill areas",
  "Steam rooms",
  "Putting green & golf target",
  "Shuffleboard court",
  "Boat docks",
  "Car wash area",
];

const GUIDELINES = [
  "Quiet hours are observed from 10:00 PM to 7:00 AM.",
  "Common areas — pool, jacuzzi, fitness center, and BBQ pavilions — are for residents and their accompanied guests only.",
  "Guest parking is limited to the marina-side visitor lot; permits are required after 8:00 PM.",
  "Boat slip assignments are managed by the Resident Manager; contact the office for availability and conduct rules.",
  "Maintenance concerns should be submitted to the Resident Manager and security office promptly.",
  "Pets must be leashed in all common areas; owners are responsible for cleanup.",
];

/** Opens Google Maps centered on the property's real address. */
export function openMap() {
  const q = encodeURIComponent("The Esplanade, 500 Lunalilo Home Road, Honolulu, HI 96825");
  window.open(
    `https://www.google.com/maps/search/?api=1&query=${q}`,
    "_blank",
    "noopener,noreferrer"
  );
}

/** Builds and downloads a community-information PDF from the official site's verified facts. */
export function viewHouseRulesPdf() {
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const margin = 56;
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = margin;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.setTextColor(15, 23, 42);
  doc.text(PROPERTY.name, margin, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text("Community Information & House Rules Reference", margin, y);
  y += 24;

  const section = (title) => {
    y += 8;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(15, 23, 42);
    doc.text(title, margin, y);
    y += 16;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(50);
  };

  const line = (text) => {
    const wrapped = doc.splitTextToSize(text, pageWidth - margin * 2);
    wrapped.forEach((l) => {
      if (y > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(l, margin, y);
      y += 16;
    });
  };

  section("Property Overview");
  line("Located at " + PROPERTY.address + ". Built in 1973, the eight-story");
  line("condominium consists of 1, 2, and 3 bedroom residences — 208 units");
  line("across 4 buildings in the heart of Hawaii Kai.");

  section("Amenities");
  AMENITIES.forEach((a) => line("•  " + a));

  section("Community Guidelines");
  GUIDELINES.forEach((g) => line("•  " + g));

  section("Management Contacts");
  line("Phone: " + PROPERTY.phone);
  line("Email: " + PROPERTY.email);
  y += 6;
  line("For the full, official House Rules and Bylaws document, please");
  line("contact the Resident Manager at the number above.");

  doc.save("The-Esplanade-Community-Information.pdf");
}

/** Opens a pre-addressed email requesting the latest board meeting agenda & minutes. */
export function emailBoardUpdates() {
  const subject = encodeURIComponent(
    "Request for Board Meeting Updates — The Esplanade"
  );
  const body = encodeURIComponent(
    "Hello,\n\nI would like to request the latest Board of Directors meeting agenda and minutes for The Esplanade.\n\nName / Unit:\n\nThank you."
  );
  window.location.href = `mailto:${PROPERTY.email}?subject=${subject}&body=${body}`;
}

/** Opens a pre-addressed maintenance request email with a structured template. */
export function emailMaintenanceRequest() {
  const subject = encodeURIComponent(
    "Maintenance Request — The Esplanade"
  );
  const body = encodeURIComponent(
    "The Esplanade — Maintenance Work Order\n\n" +
      "Name / Unit:\n\n" +
      "Contact (phone / email):\n\n" +
      "Type of request (plumbing / electrical / pool / grounds / other):\n\n" +
      "Description of issue:\n\n" +
      "Preferred access time / urgency:\n"
  );
  window.location.href = `mailto:${PROPERTY.email}?subject=${subject}&body=${body}`;
}