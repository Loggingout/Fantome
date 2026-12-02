import type { ReactNode } from "react";

export interface EcosystemPolicySection {
  id: string;
  title: string;
  description?: string;
  content: ReactNode;
}

export const ecosystemPolicyMetadata = {
  eyebrow: "Company Policies",
  title: "Ecosystem Policy",
  subtitle:
    "Learn about the Fantome Technologies ecosystem, the information presented through our website, and the guidelines governing its use.",
};

export const ecosystemPolicySections: EcosystemPolicySection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    content: (
      <>
        <p>
          Welcome to Fantome Technologies. The Fantome Technologies ecosystem
          website provides information about our company, the areas in which
          we operate, the products and platforms we develop, and the work
          taking place across our technology ecosystem.
        </p>

        <p>
          This Ecosystem Policy explains the purpose and scope of this website
          and establishes general expectations for people accessing its
          informational resources.
        </p>

        <p>
          This policy applies to the Fantome Technologies corporate and
          ecosystem website and the information made available through it.
          It does not replace or extend the terms and policies governing
          individual products and platforms operated within our ecosystem.
        </p>

        <p>
          By accessing this website, you acknowledge that you have had the
          opportunity to review this policy. If you do not agree with the
          guidelines described here, you should discontinue using the
          website.
        </p>
      </>
    ),
  },
  {
    id: "about-fantome",
    title: "2. About Fantome Technologies",
    content: (
      <>
        <p>
          Fantome Technologies is a technology company focused on building,
          developing, operating, and growing its own products, platforms,
          infrastructure, and technology initiatives.
        </p>

        <p>
          Our approach is guided by a simple principle: build for the
          consumer, scale for the consumer, and listen to the consumer.
          We aim to develop technology that can evolve with the people and
          communities who use it.
        </p>

        <p>
          The ecosystem website serves as an informational point of reference
          for learning about Fantome Technologies, exploring its areas of
          development, discovering its platforms, and following company
          initiatives.
        </p>
      </>
    ),
  },
  {
    id: "the-ecosystem",
    title: "3. Understanding the Fantome Technologies Ecosystem",
    content: (
      <>
        <p>
          The Fantome Technologies ecosystem brings together different areas
          of technology and product development under one company. These
          areas represent the broader fields in which we build, operate,
          explore, and expand.
        </p>

        <p>Our ecosystem includes areas such as:</p>

        <ul>
          <li>
            <strong>Aviation:</strong> Technology and platform initiatives
            related to aviation and associated operations.
          </li>
          <li>
            <strong>Entertainment:</strong> Products and experiences focused
            on entertainment, media, and digital engagement.
          </li>
          <li>
            <strong>Infrastructure as a Service (IaaS):</strong> Infrastructure
            concepts and technology initiatives supporting digital systems
            and services.
          </li>
          <li>
            <strong>Platform as a Service (PaaS):</strong> Platform
            technologies and environments intended to support application
            and product development.
          </li>
          <li>
            <strong>Software as a Service (SaaS):</strong> Software products
            and online applications developed and operated within our
            ecosystem.
          </li>
        </ul>

        <p>
          These areas may change as the company develops new products,
          introduces additional initiatives, or adjusts its technology
          direction. Their presence on this website does not necessarily
          mean that a particular product or service is currently available.
        </p>
      </>
    ),
  },
  {
    id: "website-resources",
    title: "4. Ecosystem Information and Resources",
    content: (
      <>
        <p>
          This website may contain company information, platform descriptions,
          announcements, development updates, educational material, visual
          content, links, and other resources relating to Fantome Technologies
          and its ecosystem.
        </p>

        <p>
          We make reasonable efforts to present information that is useful
          and relevant. However, website content may change as products,
          projects, company initiatives, and business priorities develop.
        </p>

        <p>
          Unless expressly stated otherwise, information published on this
          website should be understood as general informational material.
          It should not automatically be interpreted as a guarantee that a
          product, feature, service, opportunity, or initiative is available,
          complete, or scheduled for release.
        </p>

        <p>
          Images, demonstrations, previews, descriptions, and announcements
          may represent concepts, work in progress, or product capabilities
          at a particular point in development. Actual availability and
          functionality may differ.
        </p>

        <p>
          We may correct, revise, remove, or update website information when
          necessary without maintaining every previous version publicly
          available.
        </p>
      </>
    ),
  },
  {
    id: "external-platforms",
    title: "5. External Platforms and Independent Policies",
    content: (
      <>
        <p>
          Fantome Technologies may develop and operate multiple products and
          platforms within its ecosystem. These platforms may have separate
          websites, applications, accounts, features, services, and user
          experiences.
        </p>

        <p>
          Individual platforms are governed by their own applicable terms,
          policies, and requirements. Depending on the platform, these may
          include:
        </p>

        <ul>
          <li>Terms of Service or Terms of Use.</li>
          <li>Privacy Policies.</li>
          <li>Data Protection Policies.</li>
          <li>Acceptable Use Policies.</li>
          <li>Platform-specific rules, guidelines, and agreements.</li>
        </ul>

        <p>
          Those documents establish the applicable conditions for using
          their respective platforms. This Ecosystem Policy does not replace,
          override, or independently establish the rules governing those
          products.
        </p>

        <p>
          When you visit or use an individual platform, you should review
          the policies provided by that platform. If a platform's policy
          differs from the information presented on this ecosystem website,
          consult the platform's own applicable documentation for its
          specific requirements.
        </p>

        <p>
          References to a platform on this website do not mean that every
          platform shares identical features, operating requirements, or
          user policies.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "6. Intellectual Property and Website Materials",
    content: (
      <>
        <p>
          Unless otherwise identified, the content presented on the
          Fantome Technologies ecosystem website is owned by, licensed to,
          or otherwise made available to Fantome Technologies.
        </p>

        <p>
          Website materials may include, but are not limited to:
        </p>

        <ul>
          <li>Company names, logos, trademarks, and brand elements.</li>
          <li>Written content, descriptions, and publications.</li>
          <li>Website designs, layouts, graphics, and visual materials.</li>
          <li>Original illustrations, images, and media.</li>
          <li>Other materials created or presented by Fantome Technologies.</li>
        </ul>

        <p>
          These materials may be protected by applicable intellectual
          property laws. Nothing in this policy transfers ownership of
          intellectual property to website visitors.
        </p>

        <p>
          You may access and view website materials for personal,
          informational, and other lawful purposes. Unless permitted by
          applicable law or expressly authorized by the relevant rights
          holder, you may not reproduce, redistribute, modify, commercially
          exploit, or represent protected materials as your own.
        </p>

        <p>
          Third-party names, trademarks, logos, and materials remain the
          property of their respective owners. Their appearance on this
          website does not necessarily indicate ownership by or endorsement
          from Fantome Technologies.
        </p>
      </>
    ),
  },
  {
    id: "website-use",
    title: "7. Responsible Use of the Ecosystem Website",
    content: (
      <>
        <p>
          Visitors are expected to use the Fantome Technologies website
          responsibly and in a manner that does not interfere with its
          availability, integrity, operation, or other visitors' ability
          to access its resources.
        </p>

        <p>When accessing this website, you agree not to:</p>

        <ul>
          <li>
            Use the website for unlawful, fraudulent, or misleading purposes.
          </li>
          <li>
            Attempt to gain unauthorized access to website systems,
            administrative areas, or restricted resources.
          </li>
          <li>
            Intentionally interfere with, disrupt, damage, or impair the
            website or its underlying infrastructure.
          </li>
          <li>
            Introduce malicious software, harmful code, or other materials
            intended to compromise website functionality or security.
          </li>
          <li>
            Attempt to bypass technical restrictions or access controls.
          </li>
          <li>
            Use automated methods to extract or collect website information
            in ways that violate applicable laws or interfere with normal
            website operation.
          </li>
          <li>
            Misrepresent your affiliation with Fantome Technologies or
            falsely claim authorization to represent the company.
          </li>
        </ul>

        <p>
          These expectations apply to the use of this ecosystem website.
          They do not establish the acceptable-use requirements for
          individual ecosystem platforms, which are governed by their
          respective policies.
        </p>
      </>
    ),
  },
  {
    id: "third-party-websites",
    title: "8. Third-Party Websites and External Resources",
    content: (
      <>
        <p>
          The Fantome Technologies website may contain links to external
          websites, services, publications, or resources operated by
          third parties.
        </p>

        <p>
          These links may be provided to help visitors discover additional
          information, access related resources, or visit individual
          platforms and services.
        </p>

        <p>
          External websites operate independently and may maintain their
          own terms, privacy practices, security measures, and content.
          Fantome Technologies does not control every external website
          linked from this ecosystem website.
        </p>

        <p>
          The inclusion of an external link does not automatically mean
          that Fantome Technologies endorses, guarantees, or assumes
          responsibility for the external website or its content.
        </p>

        <p>
          Visitors should review the applicable policies and information
          provided by external websites before interacting with them or
          providing information.
        </p>
      </>
    ),
  },
  {
    id: "policy-modifications",
    title: "9. Policy Updates and Modifications",
    content: (
      <>
        <p>
          Fantome Technologies may revise this Ecosystem Policy as the
          company, its website, and its informational resources evolve.
          Updates may be made to reflect changes in website functionality,
          company operations, applicable requirements, or the way
          information is presented.
        </p>

        <p>
          When this policy is updated, the revised version will be published
          on this website with an updated revision or effective date where
          appropriate.
        </p>

        <p>
          Visitors are encouraged to review this page periodically to remain
          informed about the guidelines applicable to the ecosystem website.
        </p>

        <p>
          Changes to this policy do not automatically replace or modify
          the separate policies governing individual Fantome Technologies
          platforms.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    title: "10. Contact Information",
    content: (
      <>
        <p>
          If you have questions, concerns, or requests relating to this
          Ecosystem Policy or the information presented on the Fantome
          Technologies website, you may contact our company through the
          official contact page.
        </p>

        <p>
          <a href="/contact">Contact Fantome Technologies</a>
        </p>

        <p>
          When contacting us about a specific product or platform, please
          identify the relevant platform so your inquiry can be directed
          appropriately.
        </p>
      </>
    ),
  },
];

export default ecosystemPolicySections;