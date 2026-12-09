import '../styles/AboutMe.css'
import SectionTitle from '../components/SectionTitle'
import RichText from '../components/RichText'
import profile from '../data/profile'

function AboutMe() {
    return (
        <section id="about-me">
            <SectionTitle>Sobre mí</SectionTitle>

            {profile.about.map((paragraph, index) => (
                <p key={index}>
                    <RichText segments={paragraph} />
                </p>
            ))}
        </section>
    )
}

export default AboutMe;
