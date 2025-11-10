import React from "react";
import "./resume.css";
import Data from "./Data";
import Card from "./Card";

const Resume = () => {
  return (
    <section className="resume container section" id="resume">
      <div className="resume__container">
        {/* EDUCATION */}
        <div className="resume__column">
          <div className="resume__header">
            <h2 className="section__title">Education</h2>
          </div>
          <div className="timeline">
            {Data.map(
              (val, id) =>
                val.category === "education" && (
                  <Card
                    key={id}
                    icon={val.icon}
                    year={val.year}
                    title={val.title}
                    desc={val.desc}
                  />
                )
            )}
          </div>
        </div>

        {/* EXPERIENCE */}
        <div className="resume__column">
          <div className="resume__header">
            <h2 className="section__title">Experience</h2>
          </div>
          <div className="timeline">
            {Data.map(
              (val, id) =>
                val.category === "experience" && (
                  <Card
                    key={id}
                    icon={val.icon}
                    year={val.year}
                    title={val.title}
                    desc={val.desc}
                  />
                )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
