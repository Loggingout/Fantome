import { Link } from "react-router-dom";
import SEOHead from "../../components/SEOHead";
import PolicyLayout from "./PolicyLayout";
import PolicySection from "./PolicySection";

const sections = [
	{ id: "scope", title: "Scope" },
	{ id: "handling", title: "Handling Personal Information" },
	{ id: "access", title: "Access and Security" },
	{ id: "providers", title: "Service Providers" },
	{ id: "retention", title: "Retention and Deletion" },
	{ id: "requests", title: "Requests About Your Data" },
	{ id: "contact", title: "Questions and Updates" },
];

export default function DataProtectionPolicy() {
	return (
		<>
			<SEOHead title="Data Protection Policy" description="Learn about Fantome Technologies' approach to handling and protecting personal information on its website." path="/data-protection" />
			<PolicyLayout title="Data Protection Policy" eyebrow="Company Policies" subtitle="How personal information is handled and how to contact us about your data." sections={sections}>
				<PolicySection id="scope" title="Scope">
					<p>This policy concerns personal information handled through the Fantome Technologies corporate and ecosystem website. It should be read alongside the <Link to="/privacy-policy">Privacy Policy</Link>, which describes the information collected and how it is used.</p>
					<p>Separate ecosystem platforms may maintain their own data-protection and privacy notices.</p>
				</PolicySection>
				<PolicySection id="handling" title="Handling Personal Information">
					<p>Information submitted through the website is used for the relevant purpose, such as responding to a message, administering a newsletter subscription, or reviewing an application. Technical and usage information may also be used to operate, secure, and understand the website.</p>
					<p>Please provide only information appropriate for your inquiry or application, and avoid sending sensitive information through general contact forms unless necessary.</p>
				</PolicySection>
				<PolicySection id="access" title="Access and Security">
					<p>Administrative functions are intended for authorized users. We use safeguards intended to protect information from unauthorized access, alteration, or loss, but no system can be guaranteed completely secure.</p>
					<p>Staff users should protect their account credentials and report suspected unauthorized access through the <Link to="/contact">contact page</Link>.</p>
				</PolicySection>
				<PolicySection id="providers" title="Service Providers">
					<p>Hosting, database, and email providers may process information in connection with operating the website. Information may be processed in locations where those providers operate, subject to applicable requirements.</p>
				</PolicySection>
				<PolicySection id="retention" title="Retention and Deletion">
					<p>Information may be retained for as long as needed for its purpose and for applicable legal or operational requirements. Retention and deletion practices can vary by data type, including records maintained for security, backups, or legal obligations.</p>
					<p>Unsubscribing stops newsletter delivery; it does not necessarily remove every record associated with a subscription. You may contact us to request deletion or ask about retention.</p>
				</PolicySection>
				<PolicySection id="requests" title="Requests About Your Data">
					<p>Depending on applicable law, you may be able to request access to, correction of, or deletion of your personal information, or exercise other data-protection rights. We may need to verify your identity and may retain information where permitted or required by law.</p>
					<p>Send your request through the <Link to="/contact">contact page</Link>, identifying the information or website feature involved so we can review it.</p>
				</PolicySection>
				<PolicySection id="contact" title="Questions and Updates">
					<p>For questions about how your information is handled, contact Fantome Technologies through the <Link to="/contact">contact page</Link>. This policy may be updated as practices or requirements change.</p>
				</PolicySection>
			</PolicyLayout>
		</>
	);
}
