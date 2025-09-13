import React from 'react'
import Home from '../pages/Home'
import About from '../pages/About'
import Skill from '../pages/Skill'
import Contact from '../pages/Contact'
import Projects from './Projects'

const Hero = () => {
  return (
    <div>
      <section id="Home"><Home /></section>
      <section id="About"><About /></section>
      <section id="Project  "><Projects /></section>  
      <section id="Skill"><Skill /></section>
      <section id="Contact"><Contact /></section>
    </div>
  )
}

export default Hero
