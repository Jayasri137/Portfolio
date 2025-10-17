import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import Jai from "./assets/Jai.png";

const Section = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #e5e7eb; /* text-gray-200 */
  padding: 10px;
  height: 85vh;
  overflow: hidden;

  @media(min-width: 768px) {
    flex-direction: row;
    text-align: left;
  }
`;
const Sec = styled.div`
    gap:10rem;
    display: flex;
     @media(max-width: 768px) {
   gap:5rem;
  }
    @media(max-width: 468px) {
   gap:2rem;
   display:block;
  }
`

const Background = styled(motion.div)`
  position: absolute;
  inset: 0;
  z-index: -20;
  background: linear-gradient(270deg, #0f172a, #1e293b, #334155, #0f172a);
  background-size: 600% 600%;
`;

const Left = styled.div`
  //flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 10;

  @media(min-width: 768px) {
    align-items: flex-start;
  }
`;

const Right = styled(motion.div)`
  //flex: 1;
  display: flex;
  justify-content: center;
  margin-top: 2rem;
  position: relative;
  z-index: 10;
  @media(min-width: 768px) {
    justify-content: flex-end;
    margin-top: 0;
  }
`;

const Title = styled(motion.h1)`
  font-size: 2.25rem;
  font-weight: bold;
  color: #ffffff;

  @media(min-width: 768px) {
    font-size: 3.75rem;
  }
`;

const Subtitle = styled(motion.p)`
  margin-top: 1rem;
  font-size: 1.125rem;
  color: #d1d5db; /* gray-300 */

  @media(min-width: 768px) {
    font-size: 1.5rem;
  }
`;

const Email = styled(motion.a)`
  margin-top: 1rem;
  font-size: 0.875rem;
  color: #818cf8; /* indigo-400 */
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    color: #a5b4fc; /* indigo-300 */
  }
`;

const ProfileImage = styled.img`
  width: 16rem;
  height: 16rem;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 10px 15px rgba(0,0,0,0.5);
  border: 4px solid rgba(99, 102, 241, 0.25);

  @media(min-width: 768px) {
    width: 20rem;
    height: 20rem;
  }
`;

export default function Home() {
  return (
    <Section>
        <Sec>
      {/* Background Animation */}
      <Background
        initial={{ backgroundPosition: "0% 50%" }}
        animate={{ backgroundPosition: "100% 50%" }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
      />

      {/* Left Side (Text) */}
      <Left>
        <Title
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Jayasri Murugesan
        </Title>

        <Subtitle
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          MBA Graduate | Aspiring Frontend Developer
        </Subtitle>

        <Email
          href="mailto:jayasrimurugesan@137gmail.com"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          jayasrimurugesan@137gmail.com
        </Email>
      </Left>

      {/* Right Side (Image) */}
      <Right
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <ProfileImage src={Jai} alt="Profile" />
      </Right>
      </Sec>
    </Section>
  );
}
