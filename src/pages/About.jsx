import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaFileDownload } from 'react-icons/fa';
import Education from './Education';
import Aboutt from './Aboutt';
import Experience from './Experience';

const About = () => {
  const jobRol = [
    {
      role: 'Full Stack Developer',
      company: 'Digital Agency',
      period: '2024 - 2025',
      description: 'Developed responsive websites and web applications for clients.'
    }
  ];

  return (
    <div>
      
    <Aboutt/>


    <Education/>

      {/* Experience Section */}
      
<Experience/>
    </div>
  );
};

export default About;
