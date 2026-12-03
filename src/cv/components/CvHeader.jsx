import { View, Text, Link } from '@react-pdf/renderer'
import cvStyles from '../cvStyles'
import profile from '../../data/profile'
import contact from '../../data/contact'
import buildDisplayUrl from '../../utils/buildDisplayUrl'

function CvHeader() {
    const contactLinks = buildContactLinks()

    return (
        <View style={cvStyles.header}>
            <Text style={cvStyles.name}>{profile.name}</Text>
            <Text style={cvStyles.title}>{profile.title}</Text>

            <View style={cvStyles.contactRow}>
                {contactLinks.map((contactLink, index) => (
                    <View key={contactLink.url} style={cvStyles.contactItem}>
                        {index > 0 && <Text style={cvStyles.contactSeparator}>·</Text>}
                        <Link style={cvStyles.contactLink} src={contactLink.url}>
                            {contactLink.label}
                        </Link>
                    </View>
                ))}
            </View>
        </View>
    )
}

function buildContactLinks() {
    const contactLinks = [
        { label: contact.email, url: `mailto:${contact.email}` },
        { label: buildDisplayUrl(contact.linkedinUrl), url: contact.linkedinUrl },
        { label: buildDisplayUrl(contact.githubUrl), url: contact.githubUrl },
        { label: buildDisplayUrl(contact.websiteUrl), url: contact.websiteUrl },
    ]
    return contactLinks
}

export default CvHeader
