import { CatalogPage } from "@/app/components/Catalog";

export function Service() {
  return (
    <CatalogPage
      title="Services"
      kind="services"
      archive
      pagination={{ base: "/service/", current: 1, total: 2 }}
      items={[
        "/service/hr-consulting/",
        "/service/e-learning/",
        "/service/ld-academy/",
        "/service/content-design-and-gamifications/",
        "/service/coaching/",
        "/service/onboarding-programs/",
      ]}
    />
  );
}

export function ServicePage2() {
  return (
    <CatalogPage
      title="Services"
      kind="services"
      archive
      pagination={{ base: "/service/", current: 2, total: 2 }}
      items={[
        "/service/team-building/",
        "/service/assessment-centers/",
        "/service/youth-camps/",
        "/service/training-needs-analysis/",
      ]}
    />
  );
}

export function Signature() {
  return (
    <CatalogPage
      title="Signature Programs"
      kind="signature"
      archive
      pagination={{ base: "/signatureprograms/", current: 1, total: 3 }}
      items={[
        "/signatureprograms/leadership-development/",
        "/signatureprograms/emerging-leaders-program/",
        "/signatureprograms/first-time-managers/",
        "/signatureprograms/leadership-with-ai/",
        "/signatureprograms/fresh-graduates-development/",
        "/signatureprograms/first-time-supervisors/",
        "/signatureprograms/job-readiness-program/",
        "/signatureprograms/hni-connect-communication-skills/",
        "/signatureprograms/emotion-in-motion-emotional-intelligence/",
        "/signatureprograms/voice-up-presentation-skills/",
        "/signatureprograms/the-spark-creativity-innovation/",
        "/signatureprograms/the-solutionist-problem-solving-decision-making/",
      ]}
    />
  );
}

export function SignaturePage2() {
  return (
    <CatalogPage
      title="Signature Programs"
      kind="signature"
      archive
      pagination={{ base: "/signatureprograms/", current: 2, total: 3 }}
      items={[
        "/signatureprograms/time-wise-time-management/",
        "/signatureprograms/the-power-of-we-teamwork/",
        "/signatureprograms/the-leaderverse-leadership-skills/",
        "/signatureprograms/strategix-strategic-planning/",
        "/signatureprograms/the-coach-craft-coaching-skills/",
        "/signatureprograms/performance-management-masterclass/",
        "/signatureprograms/the-service-code-customer-service-skills/",
        "/signatureprograms/sell-smart-sales-skills/",
        "/signatureprograms/the-deal-makers-negotiation-skills/",
        "/signatureprograms/project-management-masterclass/",
        "/signatureprograms/finance-simplified-finance-for-non-financials/",
        "/signatureprograms/masterclass-train-the-trainer/",
      ]}
    />
  );
}

export function SignaturePage3() {
  return (
    <CatalogPage
      title="Signature Programs"
      kind="signature"
      archive
      pagination={{ base: "/signatureprograms/", current: 3, total: 3 }}
      items={["/signatureprograms/the-shift-change-management-leading-change/"]}
    />
  );
}

export function TrainingPrograms() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 1, total: 7 }}
      items={[
        "/trainingprograms/career-development-and-succession-planning/",
        "/trainingprograms/design-thinking/",
        "/trainingprograms/performance-management/",
        "/trainingprograms/the-professional-planning/",
        "/trainingprograms/the-goal-scorer/",
        "/trainingprograms/train-the-trainer/",
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/instructional-design-content-development/",
        "/trainingprograms/creativity-and-innovation/",
        "/trainingprograms/be-the-coach/",
        "/trainingprograms/business-acumen/",
        "/trainingprograms/business-etiquette/",
        "/trainingprograms/business-writing/",
        "/trainingprograms/leadership-skills/",
        "/trainingprograms/report-writing/",
      ]}
    />
  );
}

export function TrainingProgramsAdvancedLevel() {
  return (
    <CatalogPage
      title="Advanced Level"
      breadcrumbs={[
        { href: "/training-programs/workshops/", label: "Workshops" },
        { href: "/training-programs/workshops/ai-programs/", label: "AI Programs" },
      ]}
      items={[
        "/trainingprograms/ai-strategy-for-boards-c-suite/",
        "/trainingprograms/bpmn-2-0-for-process-automation/",
        "/trainingprograms/ai-in-big-data-analytics/",
        "/trainingprograms/ai-risk-bias-model-governance/",
        "/trainingprograms/ai-champion-masterclass/",
      ]}
    />
  );
}

export function TrainingProgramsBasicLevel() {
  return (
    <CatalogPage
      title="Basic Level"
      breadcrumbs={[
        { href: "/training-programs/workshops/", label: "Workshops" },
        { href: "/training-programs/workshops/ai-programs/", label: "AI Programs" },
      ]}
      items={[
        "/trainingprograms/ai-for-everyone/",
        "/trainingprograms/ai-for-productivity/",
        "/trainingprograms/ai-skills-for-business/",
        "/trainingprograms/ai-for-leaders/",
        "/trainingprograms/intro-to-claude/",
      ]}
    />
  );
}

export function TrainingProgramsBusinessSkills() {
  return (
    <CatalogPage
      title="Business Skills"
      pagination={{ base: "/training-programs/business-skills/", current: 1, total: 2 }}
      items={[
        "/trainingprograms/design-thinking/",
        "/trainingprograms/the-professional-planning/",
        "/trainingprograms/the-goal-scorer/",
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/creativity-and-innovation/",
        "/trainingprograms/business-acumen/",
        "/trainingprograms/business-etiquette/",
        "/trainingprograms/business-writing/",
        "/trainingprograms/report-writing/",
        "/trainingprograms/effective-meetings/",
        "/trainingprograms/critical-and-analytical-thinking/",
        "/trainingprograms/risk-management/",
        "/trainingprograms/office-management/",
        "/trainingprograms/customer-experience/",
        "/trainingprograms/advance-ms-excel/",
      ]}
    />
  );
}

export function TrainingProgramsBusinessSkillsAdministrationSkills() {
  return (
    <CatalogPage
      title="Administration Skills"
      breadcrumbs={[{ href: "/training-programs/business-skills/", label: "Business Skills" }]}
      items={[
        "/trainingprograms/business-etiquette/",
        "/trainingprograms/business-writing/",
        "/trainingprograms/effective-meetings/",
        "/trainingprograms/office-management/",
      ]}
    />
  );
}

export function TrainingProgramsBusinessSkillsBusinessSkills() {
  return (
    <CatalogPage
      title="Business Skills"
      pagination={{ base: "/training-programs/business-skills/business-skills/", current: 1, total: 2 }}
      items={[
        "/trainingprograms/design-thinking/",
        "/trainingprograms/the-professional-planning/",
        "/trainingprograms/the-goal-scorer/",
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/creativity-and-innovation/",
        "/trainingprograms/business-acumen/",
        "/trainingprograms/business-etiquette/",
        "/trainingprograms/business-writing/",
        "/trainingprograms/report-writing/",
        "/trainingprograms/effective-meetings/",
        "/trainingprograms/critical-and-analytical-thinking/",
        "/trainingprograms/risk-management/",
        "/trainingprograms/office-management/",
        "/trainingprograms/customer-experience/",
        "/trainingprograms/advance-ms-excel/",
      ]}
    />
  );
}

export function TrainingProgramsBusinessSkillsBusinessSkillsPage2() {
  return (
    <CatalogPage
      title="Business Skills"
      pagination={{ base: "/training-programs/business-skills/business-skills/", current: 2, total: 2 }}
      items={[
        "/trainingprograms/intermediate-ms-excel/",
        "/trainingprograms/the-sales-achiever/",
        "/trainingprograms/key-account-management/",
        "/trainingprograms/digital-marketing/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/ms-powerpoint/",
      ]}
    />
  );
}

export function TrainingProgramsBusinessSkillsCustomerService() {
  return (
    <CatalogPage
      title="Customer Service"
      breadcrumbs={[{ href: "/training-programs/business-skills/", label: "Business Skills" }]}
      items={["/trainingprograms/customer-experience/"]}
    />
  );
}

export function TrainingProgramsBusinessSkillsMsOffice() {
  return (
    <CatalogPage
      title="Ms Office"
      breadcrumbs={[{ href: "/training-programs/business-skills/", label: "Business Skills" }]}
      items={[
        "/trainingprograms/advance-ms-excel/",
        "/trainingprograms/intermediate-ms-excel/",
        "/trainingprograms/ms-powerpoint/",
      ]}
    />
  );
}

export function TrainingProgramsBusinessSkillsPage2() {
  return (
    <CatalogPage
      title="Business Skills"
      pagination={{ base: "/training-programs/business-skills/", current: 2, total: 2 }}
      items={[
        "/trainingprograms/intermediate-ms-excel/",
        "/trainingprograms/the-sales-achiever/",
        "/trainingprograms/key-account-management/",
        "/trainingprograms/digital-marketing/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/ms-powerpoint/",
      ]}
    />
  );
}

export function TrainingProgramsBusinessSkillsSalesMarketing() {
  return (
    <CatalogPage
      title="Sales &amp; Marketing"
      breadcrumbs={[{ href: "/training-programs/business-skills/", label: "Business Skills" }]}
      items={[
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/the-sales-achiever/",
        "/trainingprograms/key-account-management/",
        "/trainingprograms/digital-marketing/",
        "/trainingprograms/impressive-presenter/",
      ]}
    />
  );
}

export function TrainingProgramsIntermediateLevel() {
  return (
    <CatalogPage
      title="Intermediate Level"
      breadcrumbs={[
        { href: "/training-programs/workshops/", label: "Workshops" },
        { href: "/training-programs/workshops/ai-programs/", label: "AI Programs" },
      ]}
      items={[
        "/trainingprograms/prompt-engineering/",
        "/trainingprograms/human-ai-collaboration/",
        "/trainingprograms/ai-for-hr/",
        "/trainingprograms/introduction-to-ai-in-financial-services/",
        "/trainingprograms/artificial-intelligence-in-marketing-and-events/",
        "/trainingprograms/data-analysis-ai-integration/",
        "/trainingprograms/leading-ai-change-management/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadership() {
  return (
    <CatalogPage
      title="Management &amp; Leadership"
      pagination={{ base: "/training-programs/management-leadership/", current: 1, total: 3 }}
      items={[
        "/trainingprograms/career-development-and-succession-planning/",
        "/trainingprograms/design-thinking/",
        "/trainingprograms/performance-management/",
        "/trainingprograms/train-the-trainer/",
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/instructional-design-content-development/",
        "/trainingprograms/be-the-coach/",
        "/trainingprograms/business-acumen/",
        "/trainingprograms/leadership-skills/",
        "/trainingprograms/emotionally-intelligent-leader/",
        "/trainingprograms/critical-and-analytical-thinking/",
        "/trainingprograms/build-a-collaborative-team/",
        "/trainingprograms/personal-branding/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/data-driven-decision-making/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipHumanResource() {
  return (
    <CatalogPage
      title="Human Resource"
      breadcrumbs={[{ href: "/training-programs/management-leadership/", label: "Management & Leadership" }]}
      items={[
        "/trainingprograms/career-development-and-succession-planning/",
        "/trainingprograms/performance-management/",
        "/trainingprograms/train-the-trainer/",
        "/trainingprograms/instructional-design-content-development/",
        "/trainingprograms/be-the-coach/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipLeadershipManagement() {
  return (
    <CatalogPage
      title="Leadership &amp; Management"
      breadcrumbs={[{ href: "/training-programs/management-leadership/", label: "Management & Leadership" }]}
      items={[
        "/trainingprograms/performance-management/",
        "/trainingprograms/be-the-coach/",
        "/trainingprograms/business-acumen/",
        "/trainingprograms/leadership-skills/",
        "/trainingprograms/emotionally-intelligent-leader/",
        "/trainingprograms/build-a-collaborative-team/",
        "/trainingprograms/personal-branding/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/data-driven-decision-making/",
        "/trainingprograms/motivating-and-influencing-others/",
        "/trainingprograms/lead-the-change/",
        "/trainingprograms/delegation-and-empowerment/",
        "/trainingprograms/strategic-thinking-and-planning/",
        "/trainingprograms/resilient-leader/",
        "/trainingprograms/crisis-management/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipOperationalExcellence() {
  return (
    <CatalogPage
      title="Operational Excellence"
      breadcrumbs={[{ href: "/training-programs/management-leadership/", label: "Management & Leadership" }]}
      items={[
        "/trainingprograms/design-thinking/",
        "/trainingprograms/critical-and-analytical-thinking/",
        "/trainingprograms/strategic-thinking-and-planning/",
        "/trainingprograms/crisis-management/",
        "/trainingprograms/feasibility-study/",
        "/trainingprograms/driving-an-agile-organization/",
        "/trainingprograms/operational-excellence/",
        "/trainingprograms/business-process-reengineering/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipPage2() {
  return (
    <CatalogPage
      title="Management &amp; Leadership"
      pagination={{ base: "/training-programs/management-leadership/", current: 2, total: 3 }}
      items={[
        "/trainingprograms/motivating-and-influencing-others/",
        "/trainingprograms/lead-the-change/",
        "/trainingprograms/delegation-and-empowerment/",
        "/trainingprograms/strategic-thinking-and-planning/",
        "/trainingprograms/resilient-leader/",
        "/trainingprograms/crisis-management/",
        "/trainingprograms/feasibility-study/",
        "/trainingprograms/driving-an-agile-organization/",
        "/trainingprograms/operational-excellence/",
        "/trainingprograms/business-process-reengineering/",
        "/trainingprograms/contract-management/",
        "/trainingprograms/contract-negotiation/",
        "/trainingprograms/managing-difficult-conversations/",
        "/trainingprograms/project-management-fundamentals/",
        "/trainingprograms/project-management-professional-pmp/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipPage3() {
  return (
    <CatalogPage
      title="Management &amp; Leadership"
      pagination={{ base: "/training-programs/management-leadership/", current: 3, total: 3 }}
      items={[
        "/trainingprograms/collaboration-and-teamwork/",
        "/trainingprograms/agile-project-management/",
        "/trainingprograms/product-management/",
        "/trainingprograms/team-conflict-management/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipProcurementManagement() {
  return (
    <CatalogPage
      title="Procurement Management"
      breadcrumbs={[{ href: "/training-programs/management-leadership/", label: "Management & Leadership" }]}
      items={[
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/contract-management/",
        "/trainingprograms/contract-negotiation/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipProjectManagement() {
  return (
    <CatalogPage
      title="Project Management"
      breadcrumbs={[{ href: "/training-programs/management-leadership/", label: "Management & Leadership" }]}
      items={[
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/contract-management/",
        "/trainingprograms/contract-negotiation/",
        "/trainingprograms/agile-project-management/",
      ]}
    />
  );
}

export function TrainingProgramsManagementLeadershipTeamDevelopment() {
  return (
    <CatalogPage
      title="Team Development"
      breadcrumbs={[{ href: "/training-programs/management-leadership/", label: "Management & Leadership" }]}
      items={[
        "/trainingprograms/build-a-collaborative-team/",
        "/trainingprograms/managing-difficult-conversations/",
        "/trainingprograms/collaboration-and-teamwork/",
        "/trainingprograms/team-conflict-management/",
      ]}
    />
  );
}

export function TrainingProgramsProfessionalDevelopment() {
  return (
    <CatalogPage
      title="Professional Development"
      pagination={{ base: "/training-programs/professional-development/", current: 1, total: 2 }}
      items={[
        "/trainingprograms/effective-communication/",
        "/trainingprograms/problem-solving-and-decision-making/",
        "/trainingprograms/power-bi/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/intro-to-digital-transformation/",
        "/trainingprograms/the-digital-savvy/",
        "/trainingprograms/emotional-intelligence/",
        "/trainingprograms/business-process-reengineering/",
        "/trainingprograms/business-coping-with-change/",
        "/trainingprograms/stress-management/",
        "/trainingprograms/managing-difficult-conversations/",
        "/trainingprograms/collaboration-and-teamwork/",
        "/trainingprograms/accountability-and-agility/",
        "/trainingprograms/public-speaking/",
        "/trainingprograms/resilience/",
      ]}
    />
  );
}

export function TrainingProgramsProfessionalDevelopmentDigitalAwareness() {
  return (
    <CatalogPage
      title="Digital Awareness"
      breadcrumbs={[{ href: "/training-programs/professional-development/", label: "Professional Development" }]}
      items={[
        "/trainingprograms/power-bi/",
        "/trainingprograms/intro-to-digital-transformation/",
        "/trainingprograms/the-digital-savvy/",
      ]}
    />
  );
}

export function TrainingProgramsProfessionalDevelopmentInterpersonalSkills() {
  return (
    <CatalogPage
      title="Interpersonal Skills"
      breadcrumbs={[{ href: "/training-programs/professional-development/", label: "Professional Development" }]}
      items={[
        "/trainingprograms/effective-communication/",
        "/trainingprograms/problem-solving-and-decision-making/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/emotional-intelligence/",
        "/trainingprograms/business-coping-with-change/",
        "/trainingprograms/stress-management/",
        "/trainingprograms/managing-difficult-conversations/",
        "/trainingprograms/collaboration-and-teamwork/",
        "/trainingprograms/accountability-and-agility/",
        "/trainingprograms/public-speaking/",
        "/trainingprograms/resilience/",
        "/trainingprograms/agile-mindset/",
      ]}
    />
  );
}

export function TrainingProgramsProfessionalDevelopmentPage2() {
  return (
    <CatalogPage
      title="Professional Development"
      pagination={{ base: "/training-programs/professional-development/", current: 2, total: 2 }}
      items={[
        "/trainingprograms/agile-mindset/",
        "/trainingprograms/six-sigma-yellow-belt/",
        "/trainingprograms/six-sigma-green-belt/",
        "/trainingprograms/process-management/",
        "/trainingprograms/quality-control-management/",
      ]}
    />
  );
}

export function TrainingProgramsProfessionalDevelopmentQualityManagement() {
  return (
    <CatalogPage
      title="Quality Management"
      breadcrumbs={[{ href: "/training-programs/professional-development/", label: "Professional Development" }]}
      items={[
        "/trainingprograms/business-process-reengineering/",
        "/trainingprograms/six-sigma-yellow-belt/",
        "/trainingprograms/six-sigma-green-belt/",
        "/trainingprograms/process-management/",
        "/trainingprograms/quality-control-management/",
      ]}
    />
  );
}

export function TrainingProgramsWorkshops() {
  return (
    <CatalogPage
      title="Workshops"
      pagination={{ base: "/training-programs/workshops/", current: 1, total: 2 }}
      items={[
        "/trainingprograms/ai-for-everyone/",
        "/trainingprograms/ai-for-productivity/",
        "/trainingprograms/ai-skills-for-business/",
        "/trainingprograms/ai-for-leaders/",
        "/trainingprograms/intro-to-claude/",
        "/trainingprograms/prompt-engineering/",
        "/trainingprograms/human-ai-collaboration/",
        "/trainingprograms/ai-for-hr/",
        "/trainingprograms/introduction-to-ai-in-financial-services/",
        "/trainingprograms/artificial-intelligence-in-marketing-and-events/",
        "/trainingprograms/data-analysis-ai-integration/",
        "/trainingprograms/leading-ai-change-management/",
        "/trainingprograms/ai-strategy-for-boards-c-suite/",
        "/trainingprograms/bpmn-2-0-for-process-automation/",
        "/trainingprograms/ai-in-big-data-analytics/",
      ]}
    />
  );
}

export function TrainingProgramsWorkshopsAiPrograms() {
  return (
    <CatalogPage
      title="AI Programs"
      breadcrumbs={[{ href: "/training-programs/workshops/", label: "Workshops" }]}
      pagination={{ base: "/training-programs/workshops/ai-programs/", current: 1, total: 2 }}
      items={[
        "/trainingprograms/ai-for-everyone/",
        "/trainingprograms/ai-for-productivity/",
        "/trainingprograms/ai-skills-for-business/",
        "/trainingprograms/ai-for-leaders/",
        "/trainingprograms/intro-to-claude/",
        "/trainingprograms/prompt-engineering/",
        "/trainingprograms/human-ai-collaboration/",
        "/trainingprograms/ai-for-hr/",
        "/trainingprograms/introduction-to-ai-in-financial-services/",
        "/trainingprograms/artificial-intelligence-in-marketing-and-events/",
        "/trainingprograms/data-analysis-ai-integration/",
        "/trainingprograms/leading-ai-change-management/",
        "/trainingprograms/ai-strategy-for-boards-c-suite/",
        "/trainingprograms/bpmn-2-0-for-process-automation/",
        "/trainingprograms/ai-in-big-data-analytics/",
      ]}
    />
  );
}

export function TrainingProgramsWorkshopsAiProgramsPage2() {
  return (
    <CatalogPage
      title="AI Programs"
      breadcrumbs={[{ href: "/training-programs/workshops/", label: "Workshops" }]}
      pagination={{ base: "/training-programs/workshops/ai-programs/", current: 2, total: 2 }}
      items={["/trainingprograms/ai-risk-bias-model-governance/", "/trainingprograms/ai-champion-masterclass/"]}
    />
  );
}

export function TrainingProgramsWorkshopsPage2() {
  return (
    <CatalogPage
      title="Workshops"
      pagination={{ base: "/training-programs/workshops/", current: 2, total: 2 }}
      items={["/trainingprograms/ai-risk-bias-model-governance/", "/trainingprograms/ai-champion-masterclass/"]}
    />
  );
}

export function Course() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 1, total: 7 }}
      items={[
        "/trainingprograms/career-development-and-succession-planning/",
        "/trainingprograms/design-thinking/",
        "/trainingprograms/performance-management/",
        "/trainingprograms/the-professional-planning/",
        "/trainingprograms/the-goal-scorer/",
        "/trainingprograms/train-the-trainer/",
        "/trainingprograms/powerful-negotations/",
        "/trainingprograms/instructional-design-content-development/",
        "/trainingprograms/creativity-and-innovation/",
        "/trainingprograms/be-the-coach/",
        "/trainingprograms/business-acumen/",
        "/trainingprograms/business-etiquette/",
        "/trainingprograms/business-writing/",
        "/trainingprograms/leadership-skills/",
        "/trainingprograms/report-writing/",
      ]}
    />
  );
}

export function CoursePage2() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 2, total: 7 }}
      items={[
        "/trainingprograms/emotionally-intelligent-leader/",
        "/trainingprograms/effective-meetings/",
        "/trainingprograms/critical-and-analytical-thinking/",
        "/trainingprograms/risk-management/",
        "/trainingprograms/effective-communication/",
        "/trainingprograms/office-management/",
        "/trainingprograms/customer-experience/",
        "/trainingprograms/build-a-collaborative-team/",
        "/trainingprograms/problem-solving-and-decision-making/",
        "/trainingprograms/personal-branding/",
        "/trainingprograms/advance-ms-excel/",
        "/trainingprograms/power-bi/",
        "/trainingprograms/intermediate-ms-excel/",
        "/trainingprograms/the-sales-achiever/",
        "/trainingprograms/key-account-management/",
      ]}
    />
  );
}

export function CoursePage3() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 3, total: 7 }}
      items={[
        "/trainingprograms/digital-marketing/",
        "/trainingprograms/impressive-presenter/",
        "/trainingprograms/data-driven-decision-making/",
        "/trainingprograms/intro-to-digital-transformation/",
        "/trainingprograms/motivating-and-influencing-others/",
        "/trainingprograms/lead-the-change/",
        "/trainingprograms/delegation-and-empowerment/",
        "/trainingprograms/strategic-thinking-and-planning/",
        "/trainingprograms/resilient-leader/",
        "/trainingprograms/crisis-management/",
        "/trainingprograms/feasibility-study/",
        "/trainingprograms/driving-an-agile-organization/",
        "/trainingprograms/the-digital-savvy/",
        "/trainingprograms/operational-excellence/",
        "/trainingprograms/emotional-intelligence/",
      ]}
    />
  );
}

export function CoursePage4() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 4, total: 7 }}
      items={[
        "/trainingprograms/business-process-reengineering/",
        "/trainingprograms/business-coping-with-change/",
        "/trainingprograms/contract-management/",
        "/trainingprograms/stress-management/",
        "/trainingprograms/contract-negotiation/",
        "/trainingprograms/managing-difficult-conversations/",
        "/trainingprograms/conflict-handling-master/",
        "/trainingprograms/project-management-fundamentals/",
        "/trainingprograms/project-management-professional-pmp/",
        "/trainingprograms/collaboration-and-teamwork/",
        "/trainingprograms/agile-project-management/",
        "/trainingprograms/product-management/",
        "/trainingprograms/accountability-and-agility/",
        "/trainingprograms/public-speaking/",
        "/trainingprograms/team-conflict-management/",
      ]}
    />
  );
}

export function CoursePage5() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 5, total: 7 }}
      items={[
        "/trainingprograms/resilience/",
        "/trainingprograms/agile-mindset/",
        "/trainingprograms/six-sigma-yellow-belt/",
        "/trainingprograms/six-sigma-green-belt/",
        "/trainingprograms/process-management/",
        "/trainingprograms/quality-control-management/",
        "/trainingprograms/ms-powerpoint/",
        "/trainingprograms/human-resource/",
        "/trainingprograms/leadership-management/",
        "/trainingprograms/operational-excellence-list/",
        "/trainingprograms/procurement-management/",
        "/trainingprograms/project-management/",
        "/trainingprograms/team-collaboration/",
        "/trainingprograms/digital-awareness/",
        "/trainingprograms/interpersonal-skills/",
      ]}
    />
  );
}

export function CoursePage6() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 6, total: 7 }}
      items={[
        "/trainingprograms/sales-marketing/",
        "/trainingprograms/quality-management/",
        "/trainingprograms/ms-office/",
        "/trainingprograms/administration-skills/",
        "/trainingprograms/business-skills/",
        "/trainingprograms/hni-ai-programs/",
        "/trainingprograms/ai-for-everyone/",
        "/trainingprograms/ai-for-productivity/",
        "/trainingprograms/ai-skills-for-business/",
        "/trainingprograms/ai-for-leaders/",
        "/trainingprograms/intro-to-claude/",
        "/trainingprograms/prompt-engineering/",
        "/trainingprograms/human-ai-collaboration/",
        "/trainingprograms/ai-for-hr/",
        "/trainingprograms/introduction-to-ai-in-financial-services/",
      ]}
    />
  );
}

export function CoursePage7() {
  return (
    <CatalogPage
      title="Training Programs"
      archive
      pagination={{ base: "/trainingprograms/", current: 7, total: 7 }}
      items={[
        "/trainingprograms/artificial-intelligence-in-marketing-and-events/",
        "/trainingprograms/data-analysis-ai-integration/",
        "/trainingprograms/leading-ai-change-management/",
        "/trainingprograms/ai-strategy-for-boards-c-suite/",
        "/trainingprograms/bpmn-2-0-for-process-automation/",
        "/trainingprograms/ai-in-big-data-analytics/",
        "/trainingprograms/ai-risk-bias-model-governance/",
        "/trainingprograms/ai-champion-masterclass/",
      ]}
    />
  );
}
