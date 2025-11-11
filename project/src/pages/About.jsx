import './About.css';

const About = () => {
  const subjects = [
    {
      title: 'Math',
      description: 'Learn core mathematical concepts with step-by-step problem-solving sessions and expert guidance.',
      image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80',
      alertMessage: 'Math: Learn with expert guidance!'
    },
    {
      title: 'Science',
      description: 'Explore the fascinating world of science through fun experiments and hands-on activities.',
      image: 'https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=80',
      alertMessage: 'Science: Discover the world through experimentation!'
    },
    {
      title: 'History',
      description: 'Discover the past and understand how it shaped our modern world through engaging lessons.',
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
      alertMessage: 'History: Journey through time and culture!'
    }
  ];

  const reasons = [
    {
      icon: '🏆',
      title: 'Expert Teachers',
      description: 'Learn from experienced educators dedicated to your success.',
      alertMessage: 'Our teachers have years of experience in their fields!'
    },
    {
      icon: '🎓',
      title: 'Interactive Learning',
      description: 'Engaging lessons that make learning fun and effective.',
      alertMessage: 'Experience interactive lessons designed for better understanding!'
    },
    {
      icon: '💡',
      title: 'Personalized Support',
      description: 'Get help tailored to your individual learning needs.',
      alertMessage: 'Receive personalized attention to help you excel!'
    }
  ];

  const handleSubjectClick = (alertMessage) => {
    alert(alertMessage);
  };

  const handleReasonClick = (alertMessage) => {
    alert(alertMessage);
  };

  return (
    <div className="about">
      <section className="about-header">
        <h1>About Us</h1>
        <p>We are a dedicated team committed to providing quality education and personalized learning experiences.</p>
      </section>

      <section className="subjects">
        <h2>Our Subjects</h2>
        <div className="subject-cards">
          {subjects.map((subject, index) => (
            <div
              key={index}
              className="subject-card"
              onClick={() => handleSubjectClick(subject.alertMessage)}
            >
              <img src={subject.image} alt={subject.title} />
              <div className="card-content">
                <h3>{subject.title}</h3>
                <p>{subject.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="why-choose-us">
        <h2>Why Choose Us?</h2>
        <div className="reasons">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="reason"
              onClick={() => handleReasonClick(reason.alertMessage)}
            >
              <span className="icon">{reason.icon}</span>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
