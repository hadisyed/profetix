
/**
 * PROFETIX | AI BUSINESS STARTER KIT
 *
 * Northbridge Realty Group
 * Example 03 — AI Opportunity Prioritization
 *
 * Fictional educational example.
 */

import {
    companyProfile,
    projectedValue
} from './company-profile.mjs';

const {
    business,
    personnel,
    strategy,
    technology,
    processes,
    opportunities,
    financialAssumptions,
    governance,
    pilot,
    references,
    documentControl
} = companyProfile;

const person = role =>
    `${role.name} — ${role.position}`;

const money = amount =>
    `CA$${amount.toLocaleString('en-CA')}`;

const netTargetHours =
    financialAssumptions.targetWeeklyHours +
    financialAssumptions.additionalWeeklyOversightHours;

const baselineEvidence =
    'Fictional planning assumption; measurement pending.';

const unused = count =>
    Array.from(
        { length: count },
        () => 'Not applicable — unused opportunity.'
    );

const threeOpportunityRows = rows => ({
    rows: [
        ...rows,
        unused(rows[0].length),
        unused(rows[0].length)
    ],
    unusedRows: [4, 5]
});

export const example = {

    templateId: '03-ai-opportunity-prioritization',

    company: business.name,

    fictional: true,

    sections: {

        // -----------------------------------------
        // 1. Business context and evaluation scope
        // -----------------------------------------

        '1': {

            fields: {

                'Business name':
                    business.name,

                'Business department':
                    'Administrative operations, customer service and property listing operations.',

                'Evaluation owner':
                    person(personnel.implementationOwner),

                'Strategic business objective':
                    'Support OBJ-001, OBJ-002 and OBJ-003 through measurable operational improvements while maintaining the human oversight requirements of OBJ-004.',

                'Evaluation scope':
                    'Evaluate OPP-001, OPP-002 and OPP-003 using the shared fictional business assumptions. Initial pilot planning is restricted to routine administrative document preparation using approved non-sensitive information.',

                'Available budget':
                    `${money(financialAssumptions.implementationBudget)} proposed initial implementation allocation. Recurring expenditure and personnel availability require separate confirmation.`,

                'Evaluation date':
                    documentControl.preparationDate,

                'Next review date':
                    documentControl.scheduledReviewDate
            }
        },

        // -----------------------------------------
        // 2. AI opportunity register
        // -----------------------------------------

        '2': {

            ...threeOpportunityRows([

                [
                    opportunities[0].id,
                    `${processes[0].id}: ${processes[0].name}`,
                    opportunities[0].name,
                    'Reduce repetitive document preparation time while maintaining accuracy and required human review.'
                ],

                [
                    opportunities[1].id,
                    `${processes[1].id}: ${processes[1].name}`,
                    opportunities[1].name,
                    'Prepare routine inquiry drafts more efficiently without autonomous customer communications.'
                ],

                [
                    opportunities[2].id,
                    `${processes[2].id}: ${processes[2].name}`,
                    opportunities[2].name,
                    'Reduce listing preparation time while preserving factual accuracy and authorized approval.'
                ]
            ])
        },

        // -----------------------------------------
        // 3. Business value and measurable benefits
        // -----------------------------------------

        '3': {

            rows: [

                [
                    'OPP-001',
                    'Weekly administrative processing hours',
                    `${financialAssumptions.baselineWeeklyHours} hours`,
                    `${financialAssumptions.targetWeeklyHours} hours before additional oversight`,
                    baselineEvidence
                ],

                [
                    'OPP-001',
                    'Total weekly personnel hours including additional oversight',
                    `${financialAssumptions.baselineWeeklyHours} hours`,
                    `${netTargetHours} hours`,
                    'Projected from shared assumptions; additional oversight included once.'
                ],

                [
                    'OPP-002',
                    strategy.objectives[1].metric,
                    `${strategy.objectives[1].baseline} business hours`,
                    `${strategy.objectives[1].target} business hours`,
                    baselineEvidence
                ],

                [
                    'OPP-003',
                    strategy.objectives[2].metric,
                    `${strategy.objectives[2].baseline} minutes`,
                    `${strategy.objectives[2].target} minutes`,
                    baselineEvidence
                ],

                [
                    'OPP-002 / OPP-003',
                    'Required human approval completion',
                    'Not yet measured',
                    '100% of external outputs requiring approval',
                    'OBJ-004; approval records required before validation.'
                ]
            ],

            fields: {

                'Expected productivity improvement':
                    `OPP-001 could reclaim ${projectedValue.netWeeklyHoursReclaimed} net personnel hours per week after additional oversight, equivalent to a projected 45% reduction in total weekly workload. OPP-003 may reduce listing preparation time by 50%, subject to separate validation.`,

                'Expected quality improvement':
                    'Standardized drafting and review procedures may improve document consistency. Accuracy, completeness and rework must be measured to establish whether quality is maintained or improved.',

                'Expected customer benefit':
                    'OPP-002 may reduce median routine inquiry response time from eight to four business hours. No improvement in customer satisfaction or revenue has been established.',

                'Measurement method':
                    `For OPP-001, collect baseline records from ${pilot.baselineStart} to ${pilot.baselineEnd}. Compare equivalent workloads during the proposed controlled pilot from ${pilot.plannedStart} to ${pilot.plannedEnd}, subject to authorization. Include processing, additional oversight and rework without double counting. Establish separate baselines for OPP-002 and OPP-003.`,

                'Key assumptions':
                    `All baselines and targets are fictional planning assumptions. The projected annual productivity value of ${money(projectedValue.annualProductivityValue)} assumes ${financialAssumptions.workingWeeksPerYear} working weeks and a fully loaded labour cost of ${money(financialAssumptions.fullyLoadedHourlyLabourCost)} per hour. This represents potential reclaimed capacity, not confirmed cash savings.`
            }
        },

        // -----------------------------------------
        // 4. Implementation feasibility and costs
        // -----------------------------------------

        '4': {

            ...threeOpportunityRows([

                [
                    'OPP-001',
                    'Medium — preliminary',
                    money(projectedValue.initialImplementationCost),
                    money(projectedValue.monthlyOperatingCost),
                    'Baseline validation, tool evaluation, approved non-sensitive inputs, staff availability, safeguards and management authorization.'
                ],

                [
                    'OPP-002',
                    'Not yet assessed',
                    'Not estimated',
                    'Not estimated',
                    'Inquiry workflow assessment, privacy review, approved drafting procedures and human approval controls.'
                ],

                [
                    'OPP-003',
                    'Not yet assessed',
                    'Not estimated',
                    'Not estimated',
                    'Listing workflow assessment, authorized property information, factual verification and approval procedures.'
                ]
            ]),

            fields: {

                'Required technology':
                    `${technology.existingSystems.join('; ')}. The proposed ${technology.proposedAITool.name} (${technology.proposedAITool.id}) requires documented evaluation. No new integration is authorized.`,

                'Data requirements':
                    'Approved non-sensitive administrative inputs and authorized document templates for OPP-001. Personal information, confidential transaction records and unauthorized property information are excluded from the initial pilot.',

                'Personnel requirements':
                    `${person(personnel.implementationOwner)} will coordinate planning. ${person(personnel.workflowOwner)} will own the administrative workflow. ${person(personnel.technologyOwner)} will evaluate technical requirements. Privacy and financial reviews remain outstanding.`,

                'Training requirements':
                    'Train participating personnel in approved tool use, information handling, prompt preparation, output verification, incident reporting and manual fallback. Confirm competency before authorizing operational use.',

                'Estimated implementation timeframe':
                    `OPP-001: proposed four-week controlled pilot from ${pilot.plannedStart} to ${pilot.plannedEnd}, conditional on baseline completion, safeguard verification and separate management authorization. Other opportunities remain unscheduled.`,

                'Financial assumptions':
                    `CAD. OPP-001 initial costs: configuration ${money(financialAssumptions.initialCosts.workflowConfiguration)}, training ${money(financialAssumptions.initialCosts.employeeTraining)} and testing ${money(financialAssumptions.initialCosts.testingAndValidation)}. Monthly costs: software ${money(financialAssumptions.monthlyCosts.softwareSubscription)} and maintenance ${money(financialAssumptions.monthlyCosts.technicalMaintenance)}. Projected first-year expenditure is ${money(projectedValue.firstYearTotalCost)}. Additional oversight is included in net productivity calculations. Taxes, financing and unestimated expenses are excluded. Recurring budget approval and cost validation remain outstanding.`
            }
        },

        // -----------------------------------------
        // 5. Risk assessment and essential safeguards
        // -----------------------------------------

        '5': {

            rows: [

                [
                    'OPP-001',
                    'Unauthorized disclosure of confidential information',
                    'High — preliminary',
                    'Restrict inputs to approved non-sensitive information and verify tool data handling.',
                    person(personnel.privacyOwner)
                ],

                [
                    'OPP-001',
                    'Inaccurate or incomplete administrative documents',
                    'High — preliminary',
                    'Require documented human verification and retain the existing manual workflow.',
                    person(personnel.workflowOwner)
                ],

                [
                    'OPP-002',
                    'Inappropriate or unauthorized customer communications',
                    'High — preliminary',
                    'Prohibit autonomous sending and require authorized review before external use.',
                    person(personnel.implementationOwner)
                ],

                [
                    'OPP-003',
                    'Incorrect or misleading property descriptions',
                    'High — preliminary',
                    'Verify every factual claim against authorized source information before publication.',
                    person(personnel.workflowOwner)
                ],

                [
                    'All',
                    'Unauthorized tool or system access',
                    'High — preliminary',
                    'Verify approved tools, access permissions, security controls and incident response procedures.',
                    person(personnel.technologyOwner)
                ]
            ],

            fields: {

                'Privacy requirements':
                    'Confirm applicable privacy, confidentiality, contractual and information handling requirements. Do not process personal or confidential information through an unapproved tool.',

                'Security requirements':
                    'Verify access permissions, authentication, authorized storage, vendor security arrangements, data retention and incident reporting procedures before implementation.',

                'Human oversight':
                    'Require an authorized reviewer to verify accuracy, completeness, confidentiality and compliance before approving AI-assisted documents. External communications require human approval where applicable.',

                'Manual fallback capability':
                    'Retain the existing manual document preparation and approval process. Suspend affected AI-assisted activities when quality, security or safeguard requirements cannot be maintained.',

                'Unresolved critical risks':
                    `Critical-risk assessment remains incomplete under ${governance.riskAssessmentId}. No conclusion that critical risks have been resolved is supported. All opportunities remain on implementation hold.`,

                'Safeguard verification':
                    `All nine essential safeguards remain unverified: ${governance.requiredSafeguards.join('; ')}. Supporting readiness assessment records, ${references.governancePolicy}, ${references.riskAssessment} and ${references.toolEvaluation} require completion and verification.`
            }
        },

        // -----------------------------------------
        // 6. Opportunity prioritization matrix
        // -----------------------------------------

        '6': {

            ...threeOpportunityRows([

                [
                    'OPP-001',
                    'Not rated — baseline unverified',
                    'Not rated — dependencies unverified',
                    'Not rated — funding unconfirmed',
                    'Not calculated'
                ],

                [
                    'OPP-002',
                    'Not rated — baseline unverified',
                    'Not rated — assessment pending',
                    'Not rated — costs unknown',
                    'Not calculated'
                ],

                [
                    'OPP-003',
                    'Not rated — baseline unverified',
                    'Not rated — assessment pending',
                    'Not rated — costs unknown',
                    'Not calculated'
                ]
            ])
        },

        // -----------------------------------------
        // 7. Scoring reference
        // -----------------------------------------

        // Reference-only section.
        // Preserved automatically by the builder.

        // -----------------------------------------
        // 8. Prioritization decision register
        // -----------------------------------------

        '8': {

            ...threeOpportunityRows([

                [
                    'OPP-001',
                    'Not calculated',
                    'High — provisional planning priority',
                    'Unverified',
                    'Hold implementation. Continue baseline measurement, tool evaluation and conditional pilot planning.'
                ],

                [
                    'OPP-002',
                    'Not calculated',
                    'Medium — provisional planning priority',
                    'Unverified',
                    'Hold implementation. Complete a separate workflow, cost and privacy assessment.'
                ],

                [
                    'OPP-003',
                    'Not calculated',
                    'Medium — provisional planning priority',
                    'Unverified',
                    'Hold implementation. Establish listing preparation baseline, cost estimates and verification procedures.'
                ]
            ])
        },

        // -----------------------------------------
        // 9. Management review and selection
        // -----------------------------------------

        '9': {

            rows: [

                [
                    null,
                    `OPP-001 supports OBJ-001 and the strategic direction documented in ${references.strategy}.`
                ],

                [
                    null,
                    'Measurable workload and quality indicators have been identified. Baseline and pilot results remain unavailable.'
                ],

                [
                    null,
                    'Not satisfied. Evidence is insufficient to support numerical ratings. No total scores have been calculated.'
                ],

                [
                    null,
                    'Partially understood for planning purposes. Tool suitability, personnel availability and implementation dependencies remain unverified.'
                ],

                [
                    null,
                    `The projected initial cost of ${money(projectedValue.initialImplementationCost)} is within the proposed ${money(financialAssumptions.implementationBudget)} initial allocation. Actual costs and recurring funding require confirmation.`
                ],

                [
                    null,
                    'Not verified. All nine essential safeguards remain outstanding.'
                ],

                [
                    null,
                    'Not established. Complete the critical-risk assessment and verify required controls before implementation.'
                ],

                [
                    null,
                    'Human review and manual fallback are defined at the planning level. Their effectiveness must be tested and documented.'
                ]
            ],

            fields: {

                'Selected opportunity ID':
                    'OPP-001 — primary candidate for further planning.',

                'Management decision':
                    'Pilot planning only. Implementation decision: Hold.',

                'Decision rationale':
                    `OPP-001 addresses the primary administrative workload objective and has a defined preliminary process assessment under ${references.processAssessment}. Its restricted proposed scope and documented cost assumptions make it the preferred candidate for further investigation. This selection is not based on a validated numerical ranking.`,

                'Proposed budget':
                    `${money(projectedValue.initialImplementationCost)} initial expenditure and ${money(projectedValue.monthlyOperatingCost)} monthly operating expenditure. First-year projected expenditure: ${money(projectedValue.firstYearTotalCost)}. No expenditure is authorized by this example.`,

                'Responsible owner':
                    person(personnel.implementationOwner),

                'Outstanding conditions':
                    `Complete baseline measurements, confirm financial and personnel resources, evaluate TOOL-001, complete ${references.riskAssessment}, verify all nine essential safeguards, establish evidence-supported ratings and obtain separate authorization for ${pilot.id}.`,

                'Reviewed by':
                    `${person(personnel.executiveSponsor)} — fictional management review.`,

                'Decision date':
                    documentControl.preparationDate,

                'Next review date':
                    documentControl.scheduledReviewDate
            }
        }
    }
};
