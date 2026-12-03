import '../styles/AboutMe.css'
import RichText from '../components/RichText'
import profile from '../data/profile'

function AboutMe() {
    return (
        <section id="about-me">
            <h2>Sobre mí</h2>

            {profile.about.map((paragraph, index) => (
                <p key={index}>
                    <RichText segments={paragraph} />
                </p>
            ))}
        </section>
    )
}

export default AboutMe;
