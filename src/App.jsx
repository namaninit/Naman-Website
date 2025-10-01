import React from 'react'
import Footer from './components/footer'
import Navbar from './components/navbar'
import Header from './components/header'
import About from './components/about'
import Skills from './components/Skill'
import Projects from './components/Project'
import Contact from './components/contact'
import ChatBot from './components/chatbox'
import "./styles.css";

export default function App() {
  return (
    <>
      <Navbar />
      <Header />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <ChatBot />
    </>
  );
}
