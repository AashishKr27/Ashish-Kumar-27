"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";
import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "react-intersection-observer";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-2">
        <li>C / C++</li>
        <li>Java</li>
        <li>SQL</li>
        <li>SpringBoot</li>
        <li>SAP ABAP S/4 HANA</li>
        <li>HTML / CSS / JavaScript</li>
        <li>React Js</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-2">
        <li>B Tech : Galgotias College Of Engg & Technology (2021-2025)</li>
        <li>12th : Heera Lal Public School (2021)</li>
        <li>10th : St Columbus School (2019)</li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-2">
        <li>
          <a
            target="_blank"
            href="https://drive.google.com/file/d/1D11z5kl9FiRgFUL9nD8aPojeymdfQ46f/view?usp=drive_link"
          >
            C++ from SimpliLearn
          </a>
        </li>
        <li>
          <a
            target="_blank"
            href="https://drive.google.com/file/d/1DLuDqVPfgn_wfFyeGFxzxsd1f72vwN0k/view?usp=drive_link"
          >
            JavaScript from SimpliLearn
          </a>
        </li>
        <li>
          <a
            target="_blank"
            href="https://drive.google.com/file/d/1DEbSz-aasU8ihKv6f7yPyDtdJUp2UHZa/view?usp=drive_link"
          >
            HTML from SimpliLearn
          </a>
        </li>
        <li>
          <a
            target="_blank"
            href="https://drive.google.com/file/d/1DBFnC-YjzhAM-Nf7Ew3LJXITYnxLPgMm/view?usp=drive_link"
          >
            CSS from SimpliLearn
          </a>
        </li>
        <li>
          <a
            target="_blank"
            href="https://drive.google.com/file/d/1DGYk4a1ZJQuJFS9UuoPLtbLToJjiMgAs/view?usp=drive_link"
          >
            Java from Wipro
          </a>
        </li>
        <li>
          <a
            target="_blank" 
            href="https://drive.google.com/file/d/1J0W7wcsDwUk1YXTNvn4WE2uJYnhKYLLk/view?usp=drive_link"
          >
            Certificate in CodeKaze&apos;24 {"("}Coding Ninjas{")"}
          </a>
        </li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const date = new Date();
  const x = date.getFullYear() - 2022;
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  const ref = useRef(false);
  const isInView = useInView(ref, { once: true });

  const cardVariants = {
    initial: { x: -50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
  };

  return (
    <section className="text-white" id="about">
      <motion.div
        variants={cardVariants}
        initial="initial"
        animate={isInView ? "animate" : "initial"}
        transition={{ duration: 0.3 }}
        className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16"
      >
        <Image
          src="/images/about-image.png"
          width={500}
          height={500}
          alt="Ashish"
        />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-600 font-bold mb-4">
            About Me
          </h2>
          <p className="text-base lg:text-[1.05rem]">
            Hello, I&apos;m Ashish! I completed my B.Tech in 2025 after starting my journey in 2021,building a strong foundation in Data Structures & Algorithms using C++, alongside backend development using Java and Spring Boot. I specialize in Java, Spring Boot, REST APIs, and backend-oriented problem-solving, with additional experience in SAP ABAP on S/4HANA, CDS Views, and OData services. Passionate about solving real-world business problems, I&apos;m committed to continuous learning and building impactful, scalable applications.
          </p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              {" "}
              Skills{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              {" "}
              Education{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              {" "}
              Certifications{" "}
            </TabButton>
          </div>
          <div className="mt-6">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
