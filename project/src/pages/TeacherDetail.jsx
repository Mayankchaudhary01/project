import { useParams, Link } from 'react-router-dom';
import './TeacherDetail.css';

const TeacherDetail = () => {
  const { id } = useParams();

  const teachers = {
    john: {
      name: 'Tannu',
      subject: 'Mathematics',
      image: '/tannu.jpg',
      bio: 'Tannu is a passionate mathematics educator with over 15 years of experience. He specializes in making complex mathematical concepts accessible and engaging for students of all levels.',
      experience: '15+ years teaching mathematics',
      quote: '"Mathematics is not about numbers, equations, computations, or algorithms: it is about understanding." - William Paul Thurston'
    },
    jane: {
      name: 'Anjli',
      subject: 'Science',
      image: '/anjli.jpg',
      bio: 'Anjli is a dedicated science teacher who inspires curiosity and wonder in her students. With a background in biology and chemistry, she brings real-world applications to the classroom.',
      experience: '12+ years teaching science',
      quote: '"Science is a way of thinking much more than it is a body of knowledge." - Carl Sagan'
    },
    bob: {
      name: 'Meenu',
      subject: 'History',
      image: '/meenu.jpg',
      bio: 'Meenu brings history to life through engaging storytelling and interactive lessons. His expertise spans from ancient civilizations to modern world events.',
      experience: '18+ years teaching history',
      quote: '"Those who cannot remember the past are condemned to repeat it." - George Santayana'
    }
  };

  const teacher = teachers[id];

  if (!teacher) {
    return (
      <div className="teacher-detail">
        <h1>Teacher Not Found</h1>
        <Link to="/about">Back to About</Link>
      </div>
    );
  }

  return (
    <div className="teacher-detail">
      <div className="teacher-header">
        <img src={teacher.image} alt={teacher.name} className="teacher-photo" />
        <div className="teacher-info">
          <h1>{teacher.name}</h1>
          <h2>{teacher.subject} Teacher</h2>
          <p className="experience">{teacher.experience}</p>
        </div>
      </div>
      <div className="teacher-content">
        <div className="bio-section">
          <h3>About {teacher.name}</h3>
          <p>{teacher.bio}</p>
        </div>
        <div className="quote-section">
          <h3>Favorite Quote</h3>
          <blockquote>{teacher.quote}</blockquote>
        </div>
      </div>
      <Link to="/about" className="back-link">Back to About</Link>
    </div>
  );
};

export default TeacherDetail;
