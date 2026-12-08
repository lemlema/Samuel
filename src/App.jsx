import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Phone,
  Mail,
  Globe,
  Building2,
  MessageCircle,
  Send,
  UserPlus
} from "lucide-react";
import "./index.css";

const employees = {
  lemlem: {
    name: "Samuel Samuel",
    title: "Owner",
    phone: "+251917361706",
    email: "samueyenebetnamekina@gmail.com",
    website: "yenebetenamekina.com",
    company: "Yene Bet Ena Mekina",
    photo: "public/photo/yenebet.png",
    whatsapp: "+251911531893",
    linkedin: "https://linkedin.com"
  },
  
};

function App() {
  const [showQR, setShowQR] = useState(false);

  const slug = window.location.pathname
    .split("/")
    .filter(Boolean)[0] || "lemlem";

  const person = employees[slug];

  if (!person) {
    return (
      <main className="page">
        <div className="card">
          <h2>Employee not found</h2>
          <a href="/">Return home</a>
        </div>
      </main>
    );
  }

  const saveContact = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${person.name}`,
      `ORG:${person.company}`,
      `TITLE:${person.title}`,
      `TEL:${person.phone}`,
      `EMAIL:${person.email}`,
      `URL:${person.website}`,
      "END:VCARD"
    ].join("\n");

    const file = new Blob([vcard], {
      type: "text/vcard;charset=utf-8"
    });

    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${slug}.vcf`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const cardURL = window.location.href;

  return (
    <main className="page">
      <div className="card">
        <div className="cover"></div>

        <div className="profile">
          {person.photo ? (
            <img src={person.photo} className="avatar" alt={person.name} />
          ) : (
            <div className="avatar placeholder">
              {person.name.charAt(0)}
            </div>
          )}

          <h1>{person.name}</h1>
          <h3>{person.title}</h3>
          <p className="company">{person.company}</p>
        </div>

        <div className="quick-actions">
          <a href={`tel:${person.phone}`}>
            <Phone /> 
          </a>
          <a href={`mailto:${person.email}`}>
            <Mail />
          </a>
        </div>

        <div className="details">
          <div><Phone /><span>{person.phone}</span></div>
          <div><Mail /><span>{person.email}</span></div>
          <div><Globe /><a href={person.website}>yenebeteneamekina.com</a></div>
          <div><Building2 /><span>{person.company}</span></div>
        </div>
        <div className="socials">
          <a href={`https://wa.me/${person.whatsapp}`} aria-label="WhatsApp">
            <MessageCircle />
          </a>
          <a href={person.linkedin} aria-label="LinkedIn">
            <span style={{ fontWeight: "bold", fontSize: "18px" }}>in</span>
          </a>
       <a href="https://t.me/" aria-label="Telegram">
          
            <Send />
          </a>
        </div>

        <button className="save" onClick={saveContact}>
          <UserPlus /> Add to Contacts
        </button>

        

        {showQR && (
          <div className="qr">
            <QRCodeSVG value={cardURL} size={160} />
            <p>Scan to view this business card</p>
          </div>
        )}

        <footer></footer>
      </div>
    </main>
  );
}

export default App;
