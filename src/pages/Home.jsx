import React from 'react'
import Navbar from '../Component/Navbar/Navbar'
import Hero from '../Component/Hero/Hero'
import Branding from '../Component/Branding/Branding'
import Abouts from '../Component/About/Abouts'
import Services from '../Component/Services/Services'
import ContactBanner from '../Component/Contact/ContactBanner'
import Skills from '../Component/Skill/Skills.'
import Award from '../Component/Award/Award'
import Works from '../Component/Work/Works'
import Footer from '../Component/Footer/Footer'


const Home = () => {
    return (
        <div>
            <Hero />
            <Branding />
            <Abouts />
            <Services />
            <ContactBanner />
            <Skills />
            <Award />
            <Works />
            <Footer />
        </div>
    )
}

export default Home