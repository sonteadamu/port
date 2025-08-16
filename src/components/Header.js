import React from 'react';

const Header = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header>
      <div className="header-container">
        <h1 className="welcome-title"><b>WELCOME</b></h1>
        <nav>
          <ul>
            <li><button onClick={() => scrollToSection('about')}>About</button></li>
            <li><button onClick={() => scrollToSection('skills')}>Skills</button></li>
            <li><button onClick={() => scrollToSection('projects')}>Projects</button></li>
            <li><button onClick={() => scrollToSection('achievements')}>Achievements</button></li>
            <li><button onClick={() => scrollToSection('contact')}>Contact Me</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
