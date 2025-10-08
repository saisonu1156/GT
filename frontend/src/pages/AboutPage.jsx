import React from "react";
import "./AboutPage.css";

const AboutPage = () => {
  const teamMembers = [
    {
      name: "Vin Diesel",
      role: "Senior App Developer",
      image:
        "https://1.bp.blogspot.com/-8c7QTLoyajs/YLjr2V6KYRI/AAAAAAAACO8/ViVPQpLWVM0jGh3RZhh-Ha1-1r3Oj62wQCNcBGAsYHQ/s16000/team-1-3.jpg",
      social: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
      },
    },
    {
      name: "David Corner",
      role: "Front End Developer",
      image:
        "https://1.bp.blogspot.com/-vhmWFWO2r8U/YLjr2A57toI/AAAAAAAACO4/0GBonlEZPmAiQW4uvkCTm5LvlJVd_-l_wCNcBGAsYHQ/s16000/team-1-2.jpg",
      social: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
      },
    },
    {
      name: "Tom Cruise",
      role: "Full Stack Developer",
      image:
        "https://1.bp.blogspot.com/-AO5j2Y9lzME/YLjr3mxiqAI/AAAAAAAACPE/KAaYYTtQTrgBE3diTbxGoc4U4fCGx-C2gCNcBGAsYHQ/s16000/team-1-4.jpg",
      social: {
        facebook: "#",
        instagram: "#",
        twitter: "#",
      },
    },
  ];

  return (
    <>
   <div className="text-5xl text-center mt-2 mb-20 font-extrabold text-red-600 relative">
  <span className="relative z-10">Our Team</span>
  <span className="absolute inset-0 bg-red-400 blur-md opacity-40 rounded-lg shadow-xl"></span>
</div>

    <div className="main">
      {teamMembers.map((member, index) => (
        <div className="profile-card" key={index}>
          <div className="img">
            <img src={member.image} alt={member.name} />
          </div>
          <div className="caption">
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <div className="social-links">
              <a href={member.social.facebook}>
                <i className="fab fa-facebook"></i>
              </a>
              <a href={member.social.instagram}>
                <i className="fab fa-instagram"></i>
              </a>
              <a href={member.social.twitter}>
                <i className="fab fa-twitter"></i>
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
    </>
  );
};

export default AboutPage;