import { Helmet } from "react-helmet-async";
import React, { useEffect, useRef, useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import "./Testapi.css";

import member1 from "./vendorimage/rahul.jpeg";
import member2 from "./vendorimage/deepeak.jpeg";

import member3 from "./Teamimage/bawendrapng.png";   // Replace with your actual image path
import member5 from "./Teamimage/vikash.png";   // Replace with your actual image path
import member4 from "./Teamimage/pankaj.png";   // Replace with your actual image path  // TODO: add actual image

const salesTeamData = [
  {
    id: 1,
    name: "Rahul Jaiswal",
    role: "Head Sales Advisor – BiZhar Heritage",
    desc: "Driving strategic sales growth, building strong client relationships, and expanding the reach of Indian art through BiZhar Heritage.",
    image: member1,
    social: {
      linkedin: "https://www.linkedin.com/in/rahul-jaiswal-3229011bb/",
    },
  },
  
  {
    id: 3,
    name: "Bawendra Yandra",
    role: "Chief Technical Officer (CTO)",
    desc: "Bawendra plays a key role in providing technical assistance and maintaining system stability. He focuses on troubleshooting issues, ensuring smooth platform operations, and supporting users with reliable and timely solutions.",
    image: member3,
    social: {
      linkedin: "#", // TODO: add LinkedIn URL
    },
  },
  {
    id: 4,
    name: "Pankaj Kumar",
    role: "Java Full-Stack Developer",
    desc: "A highly skilled Java expert with 5+ years of experience, Pankaj specializes in building and maintaining robust backend systems. At BiZhar Heritage, he ensures smooth, secure, and scalable website performance through efficient API development and system architecture.",
    image: member4,
    social: {
      linkedin: "#", // TODO: add LinkedIn URL
    },
  },
  {
    id: 5,
    name: "Vikash Kumar",
    role: "Developer & Technical Support – BiZhar Heritage",
    desc: "A creative and user-focused web developer with 2 years of experience, Vikash contributes to frontend development, UI/UX improvements, and technical support. He ensures seamless user experience and assists in resolving real-time platform issues.",
    image: member5,
    social: {
      linkedin: "#", // TODO: add LinkedIn URL
    },
  },
];

const SalesTeamSection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  return (
    <section ref={sectionRef} className="sales-team-section">
      <div className="sales-team-container">
        <header className="sales-team-header">
          <h2>
            Business Growth <span className="sales-highlight">Squad </span>
          </h2>
        </header>

        <div className="sales-team-list">
          {salesTeamData.map((member, index) => (
            <article
              key={member.id}
              className={`sales-card ${visible ? "sales-show" : ""}`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <div className="sales-image-wrap">
                <img src={member.image} alt={member.name} />
              </div>

              <div className="sales-content">
                <h3>{member.name}</h3>
                <h4>{member.role}</h4>
                <p>{member.desc}</p>

                
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SalesTeamSection;