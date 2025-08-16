import React from 'react';

const socialLinks = [
  {
    href: "https://t.me/Aspira123",
    label: "Telegram",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.036 15.472l-.375 3.53c.537 0 .77-.23 1.05-.507l2.523-2.397 5.23 3.82c.96.53 1.65.25 1.89-.89l3.43-16.06c.31-1.44-.52-2.01-1.45-1.67L1.6 9.36c-1.39.54-1.37 1.32-.24 1.67l4.36 1.36 10.13-6.38c.48-.31.92-.14.56.2" fill="#0088cc"/>
      </svg>
    )
  },
  {
    href: "https://www.linkedin.com/in/kaleb-yenealem-8824a12b1/",
    label: "LinkedIn",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.27c-.97 0-1.75-.79-1.75-1.76s.78-1.76 1.75-1.76 1.75.79 1.75 1.76-.78 1.76-1.75 1.76zm15.5 11.27h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97v5.7h-3v-10h2.88v1.36h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v5.59z" fill="#0077b5"/>
      </svg>
    )
  }
];

const phone = {
  href: "tel:+251912345678",
  label: "Phone",
  icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1v3.5a1 1 0 01-1 1C10.07 22 2 13.93 2 4.5A1 1 0 013 3.5h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z" fill="#4CAF50"/>
    </svg>
  )
};

const university = {
  name: "Adama Science and Technology University",
  icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.75L4.5 7 12 3.25 19.5 7 12 9.75zm-8 4.5v7.25c0 .41.34.75.75.75h2.5c.41 0 .75-.34.75-.75V15h8v4.5c0 .41.34.75.75.75h2.5c.41 0 .75-.34.75-.75V12.25l-10 5-10-5z" fill="#9C27B0"/>
    </svg>
  )
};

const emailIcon = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 4a2 2 0 012-2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4zm2 0v.01L12 13l8-8.99V4H4zm16 2.41l-7.29 7.29a1 1 0 01-1.42 0L4 6.41V20h16V6.41z" fill="#4CAF50"/>
  </svg>
);

const contactLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  textDecoration: 'none',
  fontWeight: 600,
  transition: 'background 0.18s, box-shadow 0.18s, color 0.18s',
  borderRadius: '8px',
  padding: '2px 0',
};
const contactLinkHover = {
  background: 'rgba(76,175,80,0.10)',
  boxShadow: '0 2px 8px rgba(76,175,80,0.10)',
  color: '#388e3c',
};

const contactItems = [
  {
    label: 'Email',
    content: (
      <a href="mailto:kaleb.yenealem@example.com"
         style={{ ...contactLinkStyle, textDecoration: 'none', textDecorationLine: 'none', color: '#64b5f6' }}
         onMouseOver={e => Object.assign(e.currentTarget.style, contactLinkHover, { color: '#1976d2' })}
         onMouseOut={e => Object.assign(e.currentTarget.style, { ...contactLinkStyle, textDecoration: 'none', textDecorationLine: 'none', color: '#64b5f6' })}
      >
        {emailIcon}
        <span style={{ marginLeft: 8 }}>yenekaleb2022@gmail.com</span>
      </a>
    )
  },
  {
    label: 'Phone',
    content: (
      <a href={phone.href}
         style={{ ...contactLinkStyle, textDecoration: 'none', textDecorationLine: 'none', color: '#64b5f6' }}
         onMouseOver={e => Object.assign(e.currentTarget.style, contactLinkHover, { color: '#1976d2' })}
         onMouseOut={e => Object.assign(e.currentTarget.style, { ...contactLinkStyle, textDecoration: 'none', textDecorationLine: 'none', color: '#64b5f6' })}
      >
        {phone.icon}
        <span style={{ marginLeft: 8 }}>+251 972204400</span>
      </a>
    )
  },
  {
    label: 'Telegram',
    content: (
      <a href={socialLinks[0].href} target="_blank" rel="noopener noreferrer"
         style={{ ...contactLinkStyle, color: '#64b5f6', textDecoration: 'none', textDecorationLine: 'none' }}
         onMouseOver={e => Object.assign(e.currentTarget.style, contactLinkHover, { color: '#1976d2' })}
         onMouseOut={e => Object.assign(e.currentTarget.style, { ...contactLinkStyle, color: '#64b5f6', textDecoration: 'none', textDecorationLine: 'none' })}
      >
        {socialLinks[0].icon}
        <span style={{ marginLeft: 8 }}>https://t.me/Aspira123</span>
      </a>
    )
  },
  {
    label: 'LinkedIn',
    content: (
      <a href={socialLinks[1].href} target="_blank" rel="noopener noreferrer"
         style={{ ...contactLinkStyle, color: '#64b5f6', textDecoration: 'none', textDecorationLine: 'none' }}
         onMouseOver={e => Object.assign(e.currentTarget.style, contactLinkHover, { color: '#1976d2' })}
         onMouseOut={e => Object.assign(e.currentTarget.style, { ...contactLinkStyle, color: '#64b5f6', textDecoration: 'none', textDecorationLine: 'none' })}
      >
        {socialLinks[1].icon}
        <span style={{ marginLeft: 8 }}>https://www.linkedin.com/in/kaleb-yenealem-8824a12b1/</span>
      </a>
    )
  },
  {
    label: 'University',
    content: (
      <span style={{ display: 'flex', alignItems: 'center', color: '#9C27B0', fontWeight: 600 }}>
        {university.icon}
        <span style={{ marginLeft: 8 }}>{university.name}</span>
      </span>
    )
  },
  {
    label: 'Location',
    content: (
      <span style={{ display: 'flex', alignItems: 'center', color: '#2196F3', fontWeight: 600 }}>
        <span style={{ marginRight: 8 }}>📍</span> Adiss Ababa, Ethiopia
      </span>
    )
  }
];

const Contact = () => {
  return (
    <>
      <section id="contact" style={{ 
        background: 'linear-gradient(135deg, #0a0835 60%, #1a237e 100%)',
        padding: '16px 0', // reduced from 40px 0
        minHeight: 'unset', // remove forced min height
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div className="contact-container" style={{
          width: '100%',
          maxWidth: '700px',
          background: 'rgba(255,255,255,0.04)',
          borderRadius: '20px',
          boxShadow: '0 6px 32px rgba(0,0,0,0.18)',
          padding: '32px 32px 24px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          position: 'relative',
          zIndex: 2
        }}>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '1.7rem', 
            color: '#fff',
            marginBottom: '0',
            fontWeight: '700',
            letterSpacing: '1px',
            textAlign: 'center'
          }}>
            Contact Me
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(90deg, #4CAF50, #2196F3)',
            margin: '0 auto 8px',
            borderRadius: '2px'
          }}></div>
          <div style={{ color: '#ccc', fontSize: '1.02rem', textAlign: 'center', marginBottom: '0' }}>
            Let's connect! Email, Telegram or Call.
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '18px 24px',
            marginTop: '10px',
          }}>
            {contactItems.map((item, idx) => (
              <div key={idx} style={{
                background: 'rgba(255,255,255,0.07)',
                borderRadius: '12px',
                padding: '14px 12px',
                display: 'flex',
                alignItems: 'center',
                minHeight: '48px',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
              }}>
                {item.content}
              </div>
            ))}
          </div>
        </div>
      </section>
      <div style={{
        textAlign: 'center',
        marginTop: '18px',
        color: '#ccc',
        fontSize: '0.9rem',
        letterSpacing: '0.2px',
        width: '100%',
        paddingBottom: '8px'
      }}>
        &copy; 2025 Kaleb Yenealem. All rights reserved.
      </div>
    </>
  );
};

export default Contact;
