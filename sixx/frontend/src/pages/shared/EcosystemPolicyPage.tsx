import { Helmet } from "react-helmet-async";

import PolicyLayout from "./PolicyLayout";
import PolicySection from "./PolicySection";

import {
  ecosystemPolicyMetadata,
  ecosystemPolicySections,
} from "./ecosystemPolicy.data";

export default function EcosystemPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Ecosystem Policy | Fantome Technologies</title>

        <meta
          name="description"
          content="Read the Fantome Technologies Ecosystem Policy to understand the scope, purpose, and guidelines governing our company ecosystem website."
        />

        <link
          rel="canonical"
          href="https://www.fantometechnologies.com/ecosystem-policy"
        />

        <meta
          property="og:title"
          content="Ecosystem Policy | Fantome Technologies"
        />

        <meta
          property="og:description"
          content={ecosystemPolicyMetadata.subtitle}
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:url"
          content="https://www.fantometechnologies.com/ecosystem-policy"
        />
      </Helmet>

      <PolicyLayout
        eyebrow={ecosystemPolicyMetadata.eyebrow}
        title={ecosystemPolicyMetadata.title}
        subtitle={ecosystemPolicyMetadata.subtitle}
        sections={ecosystemPolicySections.map(({ id, title }) => ({
          id,
          title,
        }))}
      >
        {ecosystemPolicySections.map((section) => (
          <PolicySection
            key={section.id}
            id={section.id}
            title={section.title}
            description={section.description}
          >
            {section.content}
          </PolicySection>
        ))}
      </PolicyLayout>
    </>
  );
}