import type { CaseStudy, ReferenceArchitecture } from "../../types/caseStudy"

const referenceArchitecture: ReferenceArchitecture = {
  id: "enterprise-security-reference",
  title: "Illustrative service-identity access and monitoring architecture",
  description:
    "A fictional public-facing application uses a dedicated service identity. Solid arrows identify required application access to its own data and an approved downstream service. Dashed arrows identify unnecessary access to unrelated resources and administrative functions, proposed for removal. A proposed least-privilege scope encloses required resources. Dotted links represent security telemetry and service-health signals, not permission grants. The Internal Workload Zone groups resources for illustration; network location does not establish implicit trust.",
  caption:
    "Illustrative reference architecture for the fictional scenario, independent of the HTB laboratory. The access changes are proposed, not implemented or validated.",
  width: 820,
  height: 1000,
  boundaries: [
    { id: "external-zone", label: "EXTERNAL EXPOSURE", x: 24, y: 24, width: 772, height: 174 },
    { id: "internal-workload-zone", label: "INTERNAL WORKLOAD ZONE", x: 24, y: 390, width: 772, height: 310 },
    { id: "least-privilege-scope", label: "PROPOSED LEAST-PRIVILEGE SCOPE", x: 42, y: 443, width: 350, height: 230 },
  ],
  nodes: [
    {
      id: "public-application", labels: ["Public-facing application"],
      details: ["Business-critical workflows · public endpoint"],
      x: 70, y: 82, width: 680, height: 82,
    },
    {
      id: "service-identity", labels: ["Dedicated service identity"],
      details: ["Proposed permissions limited to approved workflows"],
      x: 190, y: 250, width: 440, height: 90, emphasis: true,
    },
    {
      id: "required-access", labels: ["Required application access"],
      details: ["Application data", "Approved downstream service"],
      x: 64, y: 534, width: 304, height: 108, emphasis: true,
    },
    {
      id: "unnecessary-access", labels: ["Unrelated resources"],
      details: ["Unnecessary resource permissions", "Unnecessary administrative access"],
      x: 448, y: 534, width: 324, height: 108,
    },
    {
      id: "security-and-health-monitoring", labels: ["Security telemetry & service-health monitoring"],
      details: [
        "Audit events · authorization outcomes · application errors",
        "Latency · agreed health indicators · rollout stop conditions",
      ],
      x: 50, y: 834, width: 720, height: 116, emphasis: true,
    },
  ],
  connections: [
    { id: "application-identity", path: "M410 164 V250", kind: "required", label: { text: "Uses dedicated identity", x: 410, y: 220 } },
    { id: "required-permissions", path: "M300 340 V368 H340 V520 H216 V534", kind: "required", label: { text: "REQUIRED — retain", x: 216, y: 512 } },
    { id: "unnecessary-permissions", path: "M520 340 V372 H610 V534", kind: "unnecessary", label: { text: "UNNECESSARY — remove", x: 610, y: 512 } },
    { id: "identity-telemetry", path: "M410 340 V834", kind: "monitoring", label: { text: "Audit & authorization signals", x: 410, y: 758 } },
    { id: "application-health", path: "M750 124 H806 V802 H660 V834", kind: "monitoring", label: { text: "Service-health signals", x: 660, y: 793 } },
  ],
  legend: [
    { kind: "required", text: "Solid line: required application access — preserve." },
    { kind: "unnecessary", text: "Dashed line: unnecessary access — proposed removal." },
    { kind: "monitoring", text: "Dotted line: telemetry and service-health signals — no access grant." },
  ],
}

export const enterpriseSecurityAssessment: CaseStudy = {
  slug: "enterprise-security-assessment",
  title: "Enterprise Security Assessment & Remediation",
  subtitle:
    "An illustrative security engineering case study inspired by HTB Academy training.",
  information: {
    author: "Vinicius Teixeira",
    context: "HTB Academy — Penetration Tester Job Role Path",
    completionLabel: "HTB Academy path completed",
    completed: { label: "December 2026.", dateTime: "2026-12" },
    perspective: "Offensive Security & Defensive Engineering",
  },
  summary:
    "A fictional enterprise scenario showing how exposure and excessive privilege compound risk, with a remediation plan and clear acceptance criteria.",
  classification: "simulation",
  classificationLabel: "Illustrative Security Engineering Case — HTB Academy-inspired",
  status: "published",
  seo: {
    title: "Enterprise Security Assessment & Remediation | Vinicius Teixeira",
    description:
      "Original illustrative security engineering case inspired by HTB Academy training, using a fictional scenario to propose remediation and release acceptance criteria.",
  },
  sections: [
    {
      id: "executive-summary",
      title: "Executive Summary",
      paragraphs: [
        "How would you reduce the blast radius of an exposed service without disrupting the business-critical workflows that depend on it?",
        "This article uses a fictional enterprise scenario: a public-facing application depends on a service identity with broader permissions than its legitimate workflows require. The proposed decision is to reduce unnecessary privileges and restrict administrative access before introducing broad network restrictions, using explicit security and reliability criteria to protect required workflows.",
        "The priority reflects this scenario's dependencies, not a universal remediation order. Public reachability alone does not establish a vulnerability. If the identity were compromised or misused, excessive authority could extend the impact to unrelated resources; indiscriminate network restrictions could also interrupt legitimate services.",
        "Completing the HTB Academy Penetration Tester Job Role Path challenged me to examine enterprise infrastructure from a different perspective. My background in cloud engineering, site reliability and infrastructure operations shaped how I approached the training: not only as an opportunity to understand security weaknesses, but also to consider how engineering decisions can prevent them from becoming organizational risks.",
      ],
    },
    {
      id: "context-and-scope",
      title: "Context and Scope",
      paragraphs: [
        "This is an original illustrative security engineering case inspired by authorized, controlled HTB Academy training. It is not an official HTB assessment, a commercial engagement, a client report or evidence of a production compromise.",
        "The enterprise scenario, reference architecture and risk categories are fictional and independent of the original laboratory topology. They are not observed laboratory findings. All controls, responsibilities, rollout activities and validation criteria below are proposals; no implementation, measurement or successful remediation is claimed.",
      ],
    },
    {
      id: "fictional-enterprise-scenario",
      title: "Fictional Enterprise Scenario",
      paragraphs: [
        "Assume a business-critical public-facing application must read and update its own application data and communicate with an approved downstream service. It uses a dedicated service identity, but that identity is assumed to retain permissions for unrelated resources and standing administrative access that these workflows do not require.",
        "External exposure creates a reachable service boundary; excessive identity permissions could amplify the consequences of identity compromise or misuse. The concern is the combination of reachability and unnecessary authority, not an assertion that exposure itself enables compromise. No exploitation procedure or laboratory attack path is represented.",
        "The proposed first control change would narrow the identity's permissions to an approved workflow model and restrict unnecessary administrative access. This targets identifiable excess authority while preserving documented application access. Broad network restrictions would follow dependency discovery and controlled connectivity validation, because an incomplete dependency model could turn a security change into a service incident.",
        "The engineering trade-off is reducing unnecessary access without denying legitimate work. If urgent containment were required, the organization's incident process could justify a different sequence, with explicit authorization and operational safeguards.",
      ],
    },
    {
      id: "assessment-methodology",
      title: "Assessment Methodology",
      paragraphs: [
        "The conceptual assessment would begin with authorization, scope and an agreed workflow model. Each competency area would inform a decision and the evidence needed to support it, without reproducing training exercises or attack sequences.",
      ],
      blocks: [{
        type: "topics",
        items: [
          { title: "External attack surface assessment", description: "Compare intended public services and administrative entry points with an owned inventory. Separate required business exposure from unnecessary management access." },
          { title: "Application security and authorization assessment", description: "Map roles, resource ownership and permitted actions. Distinguish a workload's infrastructure permissions from application authorization; narrowing IAM permissions does not replace service-side authorization checks." },
          { title: "Infrastructure and operating system security", description: "Review configuration baselines, service permissions and software lifecycle requirements against application dependencies and recovery needs." },
          { title: "Identity and privilege management", description: "Compare effective service-identity permissions with legitimate workflows, including inherited grants and administrative roles. Review credential ownership and revocation dependencies." },
          { title: "Enterprise trust boundaries", description: "Document where authentication, authorization and connectivity policies are enforced. Network location and membership in an internal zone must not confer implicit trust." },
          { title: "Risk analysis and technical reporting", description: "Connect each illustrative risk to a proposed decision, accountable owner, acceptance criterion and evidence source. Separate assumptions, observed evidence from any future authorized testing, and unresolved uncertainty." },
        ],
      }],
    },
    {
      id: "reference-architecture",
      title: "Enterprise Security Reference Architecture",
      paragraphs: [
        "The model distinguishes access that the application requires from excess authority proposed for removal. A dedicated service identity provides an ownership boundary, but is not inherently least-privileged. The proposed permission model, rather than the resource's network location, would determine authorized actions.",
      ],
      blocks: [{ type: "reference-architecture", diagram: referenceArchitecture }],
    },
    {
      id: "ownership-and-acceptance",
      title: "Proposed Ownership and Acceptance Criteria",
      paragraphs: [
        "These responsibilities are illustrative and would depend on the organization's operating model. Before a change, the participating owners would agree on the workflow inventory, permission model, evidence requirements, operational thresholds, observation period and recovery authority. No numerical thresholds or completed acceptance results are assumed here.",
      ],
      blocks: [
        {
          type: "topics",
          items: [
            { title: "Application Engineering", description: "Document required workflows and dependencies, maintain representative authorization tests and assess whether access changes preserve business behavior." },
            { title: "IAM / Security Engineering", description: "Review effective identity permissions and own removal of unnecessary access through the approved policy process. Approve security exceptions and any recovery action that would restore sensitive access." },
            { title: "Platform Engineering", description: "Implement proposed access policies as versioned, reviewed and reversible changes, with an approved delivery and recovery mechanism." },
            { title: "SRE", description: "Establish service-health baselines, monitor reliability and define rollout stop conditions with service owners. Assess operational readiness and recovery implications." },
            { title: "SecOps", description: "Validate relevant security telemetry, event context and alert routing, and identify gaps that would limit investigation or release assurance." },
          ],
        },
        {
          type: "checklist",
          title: "Scenario acceptance criteria",
          items: [
            "Required application workflows in the approved test matrix continue to succeed under the proposed policies.",
            "Actions outside the approved permission model are denied in the agreed negative test cases.",
            "Unnecessary administrative access is restricted while approved operational access remains available.",
            "Relevant audit events reach the intended monitoring pipeline with usable identity and time context. Policy-version evidence is obtained directly from the audit event, when supported by the platform, or through correlation with versioned change records and their applicable deployment window and rollout scope.",
            "Service health remains within agreed operational thresholds throughout the observation period defined before the change.",
            "An approved rollback or another recovery mechanism is available, with authorization and compensating controls defined for any restored access.",
          ],
        },
      ],
    },
    {
      id: "risk-and-remediation",
      title: "Risk and Remediation",
      paragraphs: [
        "The six categories below connect the fictional scenario to proposed defensive controls and evidence. They are unranked illustrative risks, not verified findings or severity ratings. Business impacts are hypothetical; validation criteria describe evidence that would be required, not results already obtained.",
      ],
      blocks: [{
        type: "risks",
        items: [
          {
            id: "external-service-exposure", title: "External service exposure",
            businessImpact: "Unnecessary public or administrative entry points could increase opportunities for unauthorized interaction and expand the operational burden of protecting the business-critical application. Removing required public access, however, could interrupt legitimate business workflows.",
            defensiveControl: "Application and Platform Engineering would document required endpoints and management paths, then remove unnecessary exposure or restrict it to approved administrative access. Preserve intentional public service access and validate dependencies before broad connectivity changes.",
            validationCriteria: [
              "The approved endpoint inventory identifies an owner and business purpose for every retained public or administrative entry point.",
              "Approved reachability checks show required application entry points remain available and unnecessary administrative access is denied.",
              "Workflow tests succeed and agreed application-error, latency and service-health stop conditions are not triggered during the agreed observation period.",
            ],
          },
          {
            id: "broken-application-authorization", title: "Broken application authorization",
            businessImpact: "Missing role or resource-ownership checks could permit unauthorized data access or business actions even when infrastructure permissions are narrowed. A policy change that rejects legitimate transactions could also damage service continuity.",
            defensiveControl: "Application Engineering would enforce authorization at relevant service boundaries using an approved role-and-resource model, with IAM / Security Engineering reviewing assumptions. Prioritize any authorization weaknesses confirmed by authorized testing according to impact and exposure.",
            validationCriteria: [
              "Every case in the approved role-and-resource test matrix records the expected and observed outcome: legitimate actions succeed and prohibited cross-role or cross-owner actions are denied.",
              "Release evidence links authorization regression results to the reviewed application and policy versions, including critical workflow checks.",
            ],
          },
          {
            id: "excessive-privileges", title: "Excessive privileges",
            businessImpact: "Compromise or misuse of an overprivileged service identity could permit actions against unrelated resources, increasing potential blast radius. Removing permissions without understanding dependencies could break required data access or downstream processing.",
            defensiveControl: "IAM / Security Engineering would compare effective grants with the approved workflow model and remove unnecessary resource and administrative permissions. Platform Engineering would deliver the reviewed policy progressively where supported, with Application Engineering and SRE checking workflow and service-health effects.",
            validationCriteria: [
              "Effective-permission review shows no grants outside the approved model for the service identity, including inherited permissions and administrative roles.",
              "Required data and downstream-service workflows succeed, while agreed attempts to perform unrelated resource or administrative actions are denied.",
              "The rollout remains within agreed operational thresholds and has an approved recovery mechanism that does not silently reinstate unsafe access.",
            ],
          },
          {
            id: "identity-and-credential-governance", title: "Weak identity and credential governance",
            businessImpact: "Unowned credentials or incomplete identity lifecycle processes could preserve unnecessary access after a service or responsibility changes, obscure accountability and impede containment. Poorly coordinated credential rotation could interrupt the application.",
            defensiveControl: "IAM / Security Engineering and Application Engineering would assign identity and credential ownership, define issuance, rotation and revocation procedures, and review obsolete accounts. Platform Engineering would coordinate versioned configuration changes and an appropriate transition mechanism without exposing secret values.",
            validationCriteria: [
              "Identity records identify an accountable owner, required consumers and documented rotation and revocation procedures.",
              "Controlled lifecycle checks show replacement credentials support required workflows and revoked credentials no longer authorize access, within the approved policy and transition conditions.",
              "Audit records identify lifecycle actions without containing secret values, and agreed service-health checks remain acceptable throughout the transition.",
            ],
          },
          {
            id: "insufficient-network-segmentation", title: "Insufficient network segmentation",
            businessImpact: "Unnecessary connectivity could allow a compromised or misused identity to reach more services than the application requires. Broad restrictions based on an incomplete dependency map could isolate required services and increase recovery complexity.",
            defensiveControl: "Platform and Security Engineering would translate approved service dependencies into connectivity policies, separating application and management paths where appropriate. Network controls would complement explicit identity and application authorization rather than granting trust to internal traffic.",
            validationCriteria: [
              "An approved connectivity matrix names required and prohibited relationships, their owners and any exceptions.",
              "Benign connectivity checks confirm required paths work and prohibited cross-resource or management paths are denied; application workflow checks also pass.",
              "Policy-version evidence, agreed service-health observations and an authorized recovery procedure support the decision to expand the change.",
            ],
          },
          {
            id: "limited-security-visibility", title: "Limited security visibility",
            businessImpact: "Missing audit context could hide unintended permission behavior, delay investigation and prevent a defensible release decision. Security signals alone could also miss application degradation introduced by an access-policy change.",
            defensiveControl: "SecOps and SRE would establish relevant audit collection, alert routing and service-health monitoring before rollout. Correlate identity and authorization events with application errors, latency and agreed health indicators. Obtain policy-version evidence directly from the audit event, when supported by the platform, or through correlation with versioned change records and their applicable deployment window and rollout scope, while protecting sensitive telemetry.",
            validationCriteria: [
              "Approved benign allow, deny and identity-lifecycle test events reach the intended pipeline with usable identity and timestamp context. Policy-version evidence is obtained directly from the audit event, when supported by the platform, or through correlation with versioned change records and their applicable deployment window and rollout scope.",
              "Relevant detection use cases route test alerts to the intended responders, and documented gaps have an owner and an acceptance or remediation decision.",
              "Operational monitoring exposes the agreed service-health indicators and stop conditions during the observation period; missing required evidence blocks rollout expansion.",
            ],
          },
        ],
      }],
    },
    {
      id: "defensive-engineering-strategy",
      title: "Defensive Engineering Strategy",
      paragraphs: [
        "These controls have not been implemented or validated as part of this case study. The implementation decisions below focus on reducing unnecessary authority while preserving production behavior; detailed control-specific criteria remain in Risk and Remediation.",
      ],
      blocks: [{
        type: "topics",
        items: [
          { title: "Narrow authority before broad connectivity restrictions", description: "For this scenario, excess identity permissions and unnecessary administrative access are the first proposed enforcement targets after preparation. Broader segmentation would wait for a reviewed dependency model. This is an explicit trade-off between limiting blast radius and avoiding accidental denial of critical workflows, not a universal priority rule." },
          { title: "Deliver policy changes through reviewed desired state", description: "Cloud access policies and configuration would be versioned and reviewed through the delivery process. GitOps reconciliation and emergency actions must have an agreed source of authority so that automation does not overwrite an approved recovery action or reintroduce a rejected policy." },
          { title: "Separate IAM, application and network decisions", description: "A restricted service identity does not prove application authorization, and network segmentation does not make internal requests trustworthy. Each policy layer would have explicit ownership and compatible requirements, avoiding a single broad rule presented as complete remediation." },
          { title: "Plan credential transitions and recoverability", description: "Credential changes would account for application consumers, caching and revocation behavior. Any supported transition period would be bounded and approved, balancing continuity against the risk of retaining old access. Recovery choices must account for both service restoration and security exposure." },
        ],
      }],
    },
    {
      id: "controlled-rollout",
      title: "Controlled Rollout Strategy",
      paragraphs: [
        "This proposed lifecycle connects Cloud policy management, GitOps review, DevSecOps checks and SRE release safeguards. Its execution would require the participating owners' approval and an environment appropriate to the service's risk and dependencies.",
      ],
      blocks: [{
        type: "steps",
        items: [
          { title: "Establish dependencies and observability", description: "Document required application workflows and service dependencies, establish service-health baselines, and confirm relevant security telemetry before changing access." },
          { title: "Define acceptance and recovery conditions", description: "Agree on security criteria, operational thresholds, observation periods, rollout stop conditions and the authorization required for rollback or another recovery mechanism." },
          { title: "Review versioned access policies", description: "Have the relevant owners review and approve the proposed permission and administrative-access changes, their dependencies and any exceptions." },
          { title: "Validate in a controlled environment", description: "Use an appropriate authorized environment to exercise required workflows, denied actions and recovery readiness. Record limitations where that environment differs from production." },
          { title: "Introduce changes progressively", description: "Where the platform supports staged policy enforcement or a limited rollout scope, begin with a controlled scope. If it does not, agree on an alternative change window and safeguards rather than assuming a canary capability." },
          { title: "Observe security and service health together", description: "Monitor authorization outcomes, application errors, latency and the agreed service-health indicators against the pre-change baseline and release criteria." },
          { title: "Expand only after joint acceptance", description: "Expand the rollout only when the security and reliability criteria are satisfied and the required evidence is available to the designated decision owners." },
          { title: "Pause and investigate unexpected failures", description: "Stop expansion when agreed limits are breached, required workflows fail or essential evidence is missing. Investigate the cause and reassess the next action rather than treating every denial as either success or regression." },
          { title: "Use an approved recovery procedure", description: "When appropriate, use an authorized rollback or another approved recovery mechanism. Emergency rollback must not automatically restore unsafe access: any restored permissions require appropriate authorization, compensating controls and a documented follow-up decision." },
          { title: "Record the release decision", description: "Document policy versions, acceptance evidence, exceptions, remaining risks and ownership before accepting the change or proposing the next rollout scope." },
        ],
      }],
    },
    {
      id: "remediation-roadmap",
      title: "Remediation Roadmap",
      paragraphs: [
        "The proposed order is specific to the fictional scenario, not a universal remediation priority. Preparation establishes the evidence and authority required for enforcement; later phases depend on the preceding acceptance decisions and the controlled rollout safeguards.",
      ],
      blocks: [{
        type: "roadmap",
        items: [
          {
            priority: "Preparation", title: "Establish ownership and change readiness",
            recommendations: [
              "Agree on owners, application workflows and dependencies, service-health baselines, security telemetry, acceptance criteria and rollback conditions.",
              "Review the effective permission and connectivity models, recovery authority and evidence gaps before approving enforcement changes.",
            ],
          },
          {
            priority: "Immediate", title: "Reduce unnecessary exposure and excessive permissions",
            recommendations: [
              "Using the preparation evidence, narrow unnecessary resource permissions and administrative access while preserving required application workflows.",
              "Prioritize any authorization weaknesses confirmed by authorized testing according to impact and exposure, using reviewed changes and agreed release safeguards.",
            ],
          },
          {
            priority: "Near-term", title: "Strengthen authorization, credential governance and segmentation",
            recommendations: [
              "Build on accepted initial changes to improve application authorization controls, credential issuance, rotation and revocation, and versioned configuration baselines.",
              "Introduce segmentation only against reviewed dependencies and connectivity expectations, with security and service-health evidence supporting each expansion.",
            ],
          },
          {
            priority: "Continuous", title: "Maintain security and operational assurance",
            recommendations: [
              "Automate security checks, policy review, detection validation and configuration assurance through CI/CD and GitOps where appropriate.",
              "Reassess permissions, credentials and acceptance evidence as dependencies change; track residual risks and exceptions through accountable review.",
            ],
          },
        ],
      }],
    },
    {
      id: "validation-strategy",
      title: "Validation Strategy",
      paragraphs: [
        "Validation would collect evidence against the scenario acceptance criteria and the detailed risk-card criteria, not produce an unsupported claim that the environment is secure. Testing would remain authorized, scoped and safe for the service. No actual measurements or successful results are reported here.",
      ],
      blocks: [{
        type: "topics",
        items: [
          { title: "Collect traceable acceptance evidence", description: "Link the reviewed policy and application versions to workflow and authorization test results, approved connectivity checks, configuration assessments, benign audit-event delivery and service-health observations. Policy-version evidence may come directly from the audit event, when supported by the platform, or through correlation with versioned change records and their applicable deployment window and rollout scope; a policy-version field is not assumed in every event. Record expected and observed outcomes, scope and collection time without exposing credentials or sensitive business data." },
          { title: "Make a joint release decision", description: "The designated security and service owners would assess the evidence against criteria agreed before rollout. Required workflows, denied actions, restricted administrative access, audit delivery, service health and recovery readiness must support the decision; a missing signal or unresolved failure would block expansion pending investigation." },
          { title: "Record residual risk and limitations", description: "Document untested dependencies, environment differences, telemetry gaps and retained exceptions. Each unresolved item would need an owner and an approved remediation or risk-acceptance decision, with review conditions rather than an implied permanent exemption." },
          { title: "Reassess when the operating context changes", description: "Changes to application behavior, identity grants, credentials or network policies could invalidate earlier evidence. Continuous checks would prompt review; a previous acceptance decision would not establish universal authorization correctness or detection coverage." },
        ],
      }],
    },
    {
      id: "key-takeaways",
      title: "Key Takeaways",
      paragraphs: [
        "In this fictional scenario, the principal engineering decision is to reduce unnecessary authority without breaking required work. That requires accountable ownership, reviewed policies, evidence-based release decisions and recovery choices that preserve both security and operational resilience.",
        "For me, the value of offensive security is not limited to understanding how systems can fail. It is about bringing that understanding into architecture, automation and operational decisions before those failures become real incidents. That is the connection I aim to build between cybersecurity, DevSecOps and Site Reliability Engineering.",
      ],
    },
  ],
}
