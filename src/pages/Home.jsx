import '../styles/Home.css'
import DownloadCvButton from '../components/DownloadCvButton'
import RichText from '../components/RichText'
import profile from '../data/profile'

function Home() {
    return (
        <section id="home">
            <h1>{profile.name}</h1>

            <h2>{profile.title}</h2>

            <p>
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
