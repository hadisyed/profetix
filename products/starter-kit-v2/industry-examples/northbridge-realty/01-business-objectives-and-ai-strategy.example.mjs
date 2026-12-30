
/**
 * PROFETIX | AI BUSINESS STARTER KIT
 *
 * Northbridge Realty Group
 * Example 01 — Business Objectives and AI Strategy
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
    challenges,
    technology,
    opportunities,
    financialAssumptions,
    pilot,
    governance,
    references,
    documentControl
} = companyProfile;

const person = role =>
    `${role.name} — ${role.position}`;

const money = amount =>
    `CA$${amount.toLocaleString('en-CA')}`;

const reviewDate =
    documentControl.scheduledReviewDate;

const objectives = strategy.objectives;

export const example = {

    templateId:
        '01-business-objectives-and-ai-strategy',

    company: business.name,

    fictional: true,

    sections: {

        // -----------------------------------------
        // 1. Business profile and strategic context
        // -----------------------------------------

        '1': {

            fields: {

                'Business name':
                    business.name,

                'Industry':
                    business.industry,

                'Products and services':
                    business.services.join('; '),

                'Number of employees':
                    String(business.employees),

                'Primary customer segments':
                    business.customerSegments.join('; '),

                'Strategy owner':
                    person(personnel.implementationOwner),

                'Preparation date':
                    documentControl.preparationDate,

                'Next review date':
                    reviewDate
            }
        },

        // -----------------------------------------
        // 2. Current business challenges
        // -----------------------------------------

        '2': {

            fields: {

                'Primary business challenge':
                    'Repetitive administrative document preparation consumes employee capacity that could otherwise support customer service and core brokerage activities.',

                'Operational inefficiencies':
                    challenges.join('; '),

                'Customer experience challenges':
                    'Routine customer inquiries have an assumed median response time of eight business hours. Manual preparation and inconsistent response workflows may contribute to delays.',

                'Financial or resource constraints':
                    `The brokerage has ${business.employees} employees and an illustrative implementation budget of ${money(financialAssumptions.implementationBudget)}. Estimated monthly operating expenditure is ${money(projectedValue.monthlyOperatingCost)}. Additional expenditure requires management approval.`,

                'Supporting evidence':
                    'Fictional planning assumptions include 20 weekly administrative hours, an eight-business-hour median inquiry response time and 60 minutes of preparation per property listing. These assumptions require validation during the planned baseline measurement period. No actual operational evidence has been collected.'
            }
        },

        // -----------------------------------------
        // 3. Measurable business objectives
        // -----------------------------------------

        '3': {
    unusedRows: [5],
    rows: [

                [
                    `${objectives[0].id}: ${objectives[0].description}`,
                    `${objectives[0].baseline} hours per week`,
                    `${objectives[0].target} hours per week before additional oversight`,
                    person(personnel.workflowOwner),
                    pilot.evaluationDate
                ],

                [
                    `${objectives[1].id}: ${objectives[1].description}`,
                    `${objectives[1].baseline} business hours`,
                    `${objectives[1].target} business hours`,
                    person(personnel.implementationOwner),
                    reviewDate
                ],

                [
                    `${objectives[2].id}: ${objectives[2].description}`,
                    `${objectives[2].baseline} minutes per listing`,
                    `${objectives[2].target} minutes per listing`,
                    person(personnel.workflowOwner),
                    reviewDate
                ],

                [
                    `${objectives[3].id}: ${objectives[3].description}`,
                    'Not yet measured',
                    `${objectives[3].target}% of communications requiring approval`,
                    person(personnel.privacyOwner),
                    reviewDate
                ],

                [
                    'No additional objective assigned',
                    'Not applicable',
                    'Not applicable',
                    'Not applicable',
                    'Not applicable'
                ]
            ]
        },

        // -----------------------------------------
        // 4. AI adoption priorities
        // -----------------------------------------

        '4': {
    unusedRows: [4, 5],
    rows: [

                [
                    'Administrative operations',
                    `${opportunities[0].id}: ${opportunities[0].name}`,
                    'Potential reduction in repetitive document preparation time while maintaining accuracy and human oversight.',
                    'High'
                ],

                [
                    'Customer service',
                    `${opportunities[1].id}: ${opportunities[1].name}`,
                    'Potential improvement in response preparation time and communication consistency.',
                    'Medium'
                ],

                [
                    'Property marketing',
                    `${opportunities[2].id}: ${opportunities[2].name}`,
                    'Potential reduction in listing preparation time while maintaining factual accuracy.',
                    'Medium'
                ],

                [
                    'No additional area selected',
                    'Not applicable',
                    'Not applicable',
                    'Not applicable'
                ],

                [
                    'No additional area selected',
                    'Not applicable',
                    'Not applicable',
                    'Not applicable'
                ]
            ]
        },

        // -----------------------------------------
        // 5. Investment and implementation constraints
        // -----------------------------------------

        '5': {

            fields: {

                'Available implementation budget':
                    `${money(financialAssumptions.implementationBudget)} maximum planning allocation. Estimated initial implementation cost: ${money(projectedValue.initialImplementationCost)}. No expenditure is authorized by this example.`,

                'Monthly operating budget':
                    `${money(projectedValue.monthlyOperatingCost)} proposed monthly allocation, subject to management approval and verification of actual operating costs.`,

                'Available personnel and time':
                    `${pilot.participants.join(', ')} are proposed pilot participants. The financial model includes ${financialAssumptions.additionalWeeklyOversightHours} additional hour of oversight per week. Training and implementation availability must be confirmed before commencement.`,

                'Technology constraints':
                    `Existing systems include ${technology.existingSystems.join('; ')}. The proposed ${technology.proposedAITool.name} requires documented evaluation and authorization. No unapproved integrations or production system access are permitted.`,

                'Privacy and security requirements':
                    `Verify all essential safeguards: ${governance.requiredSafeguards.join('; ')}. The initial pilot must use approved non-sensitive information only.`,

                'Required human oversight':
                    `${person(personnel.workflowOwner)} reviews administrative outputs. ${person(personnel.implementationOwner)} oversees operational quality. ${person(personnel.privacyOwner)} reviews privacy and compliance requirements. Human approval is mandatory before external use.`,

                'Implementation exclusions':
                    pilot.excludedActivities.join('; '),

                'Implementation timeframe':
                    `Proposed baseline measurement: ${pilot.baselineStart} to ${pilot.baselineEnd}. Conditional four-week pilot: ${pilot.plannedStart} to ${pilot.plannedEnd}. Evaluation: ${pilot.evaluationDate}. Management review: ${reviewDate}. Dates are illustrative and dependent on authorization and safeguard verification.`
            }
        },

        // -----------------------------------------
        // 6. Management review and strategic approval
        // -----------------------------------------

        '6': {

            rows: [

                [
                    null,
                    'Four measurable objectives are defined. Baseline assumptions require verification before performance claims can be made.'
                ],

                [
                    null,
                    'Three opportunities are linked to business objectives. OPP-001 is the primary pilot candidate; OPP-002 and OPP-003 remain subject to future evaluation.'
                ],

                [
                    null,
                    `The proposed implementation allocation is ${money(financialAssumptions.implementationBudget)}. Estimated initial cost is ${money(projectedValue.initialImplementationCost)} and estimated monthly operating cost is ${money(projectedValue.monthlyOperatingCost)}. Personnel availability and actual costs require confirmation.`
                ],

                [
                    null,
                    `Privacy and security requirements are identified through ${references.governancePolicy} and ${references.riskAssessment}. Safeguard verification remains outstanding.`
                ],

                [
                    null,
                    'Human review responsibilities are assigned to the workflow owner, implementation owner and privacy lead. Approval procedures must be tested before operational use.'
                ],

                [
                    null,
                    `Outstanding dependencies include baseline validation, tool evaluation ${references.toolEvaluation}, risk assessment ${references.riskAssessment}, governance review ${references.governancePolicy} and pilot authorization ${references.pilotPlan}.`
                ]
            ],

            fields: {

                'Strategic decision':
                    'Approved — fictional strategic planning approval only. Implementation remains on hold pending verification and separate authorization.',

                'Outstanding conditions':
                    'Validate baseline measurements; complete process and opportunity assessments; evaluate the proposed AI tool; verify essential safeguards; confirm financial and personnel resources; obtain separate pilot authorization.',

                'Approved by':
                    `${person(personnel.executiveSponsor)} — fictional illustrative approval`,

                'Decision date':
                    documentControl.preparationDate,

                'Next management review':
                    reviewDate
            }
        }
    }
};
