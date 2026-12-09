import '../styles/Home.css'
import DownloadCvButton from '../components/DownloadCvButton'
import RichText from '../components/RichText'
import profile from '../data/profile'

function Home() {
    return (
        <section id="home">
            <h1>{profile.name}</h1>

            {/* A paragraph, not a heading: it describes the name above instead of starting a section. */}
            <p className="home-title">{profile.title}</p>

            <p className="home-intro">
                <RichText segments={profile.introduction} />
            </p>

            <div className="home-actions">
                <DownloadCvButton className="btn-download-cv" />

                <a href="#experience" className="btn-experience">
                    Ver proyectos
                </a>
            </div>
        </section>
    )
}

export default Home;
