import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 5,
      images: ['/images/cleaning.jpg', '/images/photo_2025-08-14_23-46-15.jpg'],
      title: 'City Clean-Up Drive',
      descriptions: [
        'Organized and launched a city-wide clean-up event in Adama to promote environmental awareness, improve public spaces, and promote community hygiene.',
        'Engaged over 500 students in sustainability activities.',
      ],
      category: 'Environment',
      impact: '500+ students involved'
    },
    
    {
      id: 7,
      images: ['/images/charit.jpg', '/images/charity 1.jpg'],
      title: 'Charity Fundraiser',
      descriptions: [
        'Led a citywide campus-based fundraising and charity initiative in Adama, collecting clothes and shoes and providing them to over 200 homeless individuals to support local children in need and community well-being.',
      ],
      category: 'Charity',
      impact: 'Funds raised for 200+ individuals'
    },
    
    {
      id: 1,
      images: ['/images/aspiring tuor.png', '/images/charity.jpg'],
      title: 'English Class Initiative',
      descriptions: [
        'Started english class for students to master paragraph writing, sharpen thier speaking abilities, and excel in essay writing.',
        'Organized group activities for better engagement.'
      ],
      category: 'Education',
      impact: '50+ students benefited'
    },
    {
      id: 2,
      images: ['/images/batch cup.jpg', '/images/stota.jpg'],
      title: 'Sports Tournament',
      descriptions: [
        'Launched our campus’s first sports tournament, uniting students across all classes and energizing the community, while leading a charity drive to collect used clothes for those in need.',
        'Promoted a more engaged and unified campus community fellowship and social responsibility.'
      ],
      category: 'Leadership',
      impact: '3500+ participants'
    },
   
  ];

  return (
    <section id="projects" style={{ backgroundColor: '#0a0835', padding: '16px 8px', boxShadow: '0 6px 32px rgba(33,150,243,0.10), 0 1.5px 8px rgba(76,175,80,0.10)' }}>
      <div className="projects-container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header Section */}
        <div className="projects-header" style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '2.8rem', 
            color: '#fff', 
            marginBottom: '15px',
            fontWeight: '900',
            letterSpacing: '2px'
          }}>
            My Projects
          </h2>
          <div className="title-underline" style={{
            width: '100px',
            height: '3px',
            background: 'linear-gradient(90deg, #4CAF50, #2196F3)',
            margin: '0 auto',
            borderRadius: '2px'
          }}></div>
          <p style={{ 
            color: '#ccc', 
            fontSize: '1.1rem', 
            maxWidth: '500px', 
            margin: '15px auto 0',
            lineHeight: '1.5'
          }}>
            Here are some of the initiatives and projects I've led to create positive impact in my community and campus.
          </p>
        </div>

        {/* Projects Horizontal Scrollable Row */}
        <div style={{
          display: 'flex',
          overflowX: 'auto',
          gap: '25px',
          marginTop: '30px',
          paddingBottom: '10px',
          scrollbarWidth: 'thin',
          scrollbarColor: '#4CAF50 #0a0835'
        }}>
          {projects.map((project) => (
            <div key={project.id} className="project-card" style={{
              minWidth: 320,
              maxWidth: 340,
              flex: '0 0 auto',
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)',
              transition: 'all 0.4s ease',
              cursor: 'pointer',
              padding: 0
            }}>
              {/* Project Image */}
              <div className="project-image-container" style={{
                position: 'relative',
                height: '200px',
                overflow: 'hidden'
              }}>
                <img
                  src={project.images ? project.images[0] : project.image}
                  alt={project.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                />
                {/* Category Badge */}
                <div className="category-badge" style={{
                  position: 'absolute',
                  top: '15px',
                  left: '15px',
                  background: 'linear-gradient(135deg, #4CAF50, #2196F3)',
                  color: '#fff',
                  padding: '6px 12px',
                  borderRadius: '15px',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
                }}>
                  {project.category}
                </div>
              </div>
              {/* Project Content */}
              <div className="project-content" style={{ padding: '20px' }}>
                <h3 style={{
                  color: '#fff',
                  fontSize: '1.4rem',
                  marginBottom: '12px',
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: '700'
                }}>
                  {project.title}
                </h3>
                {(project.descriptions || [project.description]).map((desc, i) => (
                  <p key={i} style={{
                    color: '#ccc',
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    marginBottom: '10px'
                  }}>
                    {desc}
                  </p>
                ))}
                {/* Impact Badge */}
                <div className="impact-badge" style={{
                  background: 'rgba(76, 175, 80, 0.1)',
                  border: '1px solid rgba(76, 175, 80, 0.3)',
                  borderRadius: '12px',
                  padding: '8px 15px',
                  textAlign: 'center'
                }}>
                  <span style={{
                    color: '#4CAF50',
                    fontSize: '0.8rem',
                    fontWeight: '600'
                  }}>
                    🎯 {project.impact}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
