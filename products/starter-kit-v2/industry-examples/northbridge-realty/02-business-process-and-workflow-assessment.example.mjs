
/**
 * PROFETIX | AI BUSINESS STARTER KIT
 *
 * Northbridge Realty Group
 * Example 02 — Business Process and Workflow Assessment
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
    pilot,
    references,
    documentControl
} = companyProfile;

const person = role =>
    `${role.name} — ${role.position}`;

const money = amount =>
    `CA$${amount.toLocaleString('en-CA')}`;

const process = processes[0];
const opportunity = opportunities[0];
const objective = strategy.objectives[0];

const netTargetHours =
    financialAssumptions.targetWeeklyHours +
    financialAssumptions.additionalWeeklyOversightHours;

const baselinePeriod =
    `${pilot.baselineStart} to ${pilot.baselineEnd}`;

const baselineEvidence =
    'Fictional planning assumption; measurement pending.';

export const example = {

    templateId:
        '02-business-process-and-workflow-assessment',

    company: business.name,

    fictional: true,

    sections: {

        // -----------------------------------------
        // 1. Business process profile
        // -----------------------------------------

        '1': {

            fields: {

                'Business name':
                    business.name,

                'Department or business area':
                    'Administrative operations',

                'Process name':
                    `${process.id}: ${process.name}`,

                'Process owner':
                    person(personnel.workflowOwner),

                'Process objective':
                    `Support ${objective.id} by reducing repetitive administrative work while maintaining document accuracy, confidentiality and human oversight.`,

                'Process trigger':
                    'Receipt of an internal request for a routine administrative document.',

                'Process completion condition':
                    'The document has been prepared, reviewed, approved where required and stored or distributed through an authorized business system.',

                'Process frequency':
                    'Daily, subject to incoming administrative requests.',

                'Participating personnel':
                    [
                        person(personnel.workflowOwner),
                        person(personnel.implementationOwner),
                        'Authorized requesting personnel'
                    ].join('; '),

                'Assessment date':
                    documentControl.preparationDate
            }
        },

        // -----------------------------------------
        // 2. Current workflow documentation
        // -----------------------------------------

        '2': {

            rows: [

                [
                    null,
                    'Receive and record the administrative request.',
                    'Administrative Coordinator',
                    'Business email / CRM',
                    'Recorded request'
                ],

                [
                    null,
                    'Determine document requirements and applicable restrictions.',
                    'Administrative Coordinator',
                    'Email / existing procedures',
                    'Document requirements'
                ],

                [
                    null,
                    'Collect authorized source information.',
                    'Administrative Coordinator',
                    'CRM / document storage',
                    'Required information'
                ],

                [
                    null,
                    'Locate an appropriate document template.',
                    'Administrative Coordinator',
                    'Cloud document storage',
                    'Selected template'
                ],

                [
                    null,
                    'Manually prepare the document.',
                    'Administrative Coordinator',
                    'Document editing software',
                    'Draft document'
                ],

                [
                    null,
                    'Review accuracy, completeness and confidentiality.',
                    'Administrative Coordinator',
                    'Document editing software',
                    'Reviewed draft'
                ],

                [
                    null,
                    'Obtain required approval and resolve exceptions.',
                    'Operations Manager / authorized reviewer',
                    'Business email',
                    'Approved document'
                ],

                [
                    null,
                    'Store or distribute the approved document and update the request record.',
                    'Administrative Coordinator',
                    'Document storage / CRM',
                    'Completed request'
                ]
            ],

            fields: {

                'Required inputs':
                    'Administrative request, authorized source information, applicable document template, business instructions and approval requirements.',

                'Expected outputs':
                    'Accurate and appropriately approved administrative documents, together with a completed request record.',

                'External dependencies':
                    'Availability of authorized business systems, source information and responsible reviewers.',

                'Exceptions and alternative paths':
                    'Incomplete requests are returned for clarification. Sensitive or regulated matters are referred to authorized personnel. Documents failing review are corrected before release.'
            }
        },

        // -----------------------------------------
        // 3. Operational performance baseline
        // -----------------------------------------

        '3': {

            rows: [

                [
                    null,
                    'Unknown',
                    'Establish comparable workload',
                    'Planned request-volume register'
                ],

                [
                    null,
                    'Unknown',
                    'Establish after baseline measurement',
                    'Planned task-duration records'
                ],

                [
                    null,
                    `${financialAssumptions.baselineWeeklyHours} hours per week — assumed`,
                    `${netTargetHours} hours per week including additional oversight`,
                    baselineEvidence
                ],

                [
                    null,
                    'Unknown',
                    'Establish after volume and cost validation',
                    'Planned finance and workload records'
                ],

                [
                    null,
                    'Unknown',
                    'No deterioration from validated baseline',
                    'Planned quality and rework register'
                ],

                [
                    null,
                    'Not measured for this process',
                    'Evaluate separately under PROC-002',
                    'Separate customer inquiry assessment'
                ]
            ],

            fields: {

                'Measurement period':
                    `Planned baseline: ${baselinePeriod}. Conditional pilot: ${pilot.plannedStart} to ${pilot.plannedEnd}.`,

                'Measurement limitations':
                    'No actual operational measurements have been collected. Weekly personnel hours are fictional planning assumptions. Transaction volume, processing duration, transaction costs and rework rates require measurement. Compare equivalent workloads and include review and correction time without double counting.',

                'Measurement owner':
                    person(personnel.workflowOwner)
            }
        },

        // -----------------------------------------
        // 4. Operational inefficiencies
        // -----------------------------------------

        '4': {

            rows: [

                [
                    'Repetitive document drafting',
                    'Manual preparation of similar documents',
                    'Potential loss of productive employee capacity',
                    'Fictional process hypothesis',
                    'High'
                ],

                [
                    'Repeated information entry',
                    'Manual transfer between business systems',
                    'Potential duplication and transcription errors',
                    'Requires workflow observation',
                    'High'
                ],

                [
                    'Time spent locating templates',
                    'Inconsistent document organization',
                    'Potential preparation delays',
                    'Requires document inventory',
                    'Medium'
                ],

                [
                    'Approval delays',
                    'Dependence on reviewer availability',
                    'Potentially longer completion times',
                    'Requires approval timing records',
                    'Medium'
                ],

                [
                    'Document corrections',
                    'Potentially inconsistent drafting practices',
                    'Additional review and rework',
                    'Requires quality baseline',
                    'Medium'
                ]
            ],

            fields: {

                'Repetitive manual activities':
                    'Routine drafting, formatting, template selection, information transfer and document preparation.',

                'Unnecessary process steps':
                    'Investigate redundant formatting and duplicate recording. Do not remove required quality checks or approvals.',

                'Information duplication':
                    'Potential repeated entry of authorized information between request records, templates and completed documents.',

                'Approval and communication delays':
                    'Potential delays caused by incomplete requests, unavailable reviewers and repeated clarification. Actual causes and frequency require validation.'
            }
        },

        // -----------------------------------------
        // 5. Automation and AI suitability
        // -----------------------------------------

        '5': {

            rows: [

                [
                    'Request intake',
                    'Standardized request form',
                    'Potentially fewer incomplete requests',
                    'Medium'
                ],

                [
                    'Template selection',
                    'Centralized approved template library',
                    'Potentially reduced search time',
                    'Medium'
                ],

                [
                    'Routine document drafting',
                    'Controlled AI-assisted drafting using approved non-sensitive information',
                    'Potential reduction in repetitive preparation time',
                    'Medium'
                ],

                [
                    'Document formatting',
                    'Conventional document templates and formatting rules',
                    'Potentially improved consistency',
                    'Medium'
                ],

                [
                    'Final document approval',
                    'Retain authorized human review and approval',
                    'Preserve accountability and quality',
                    'Low'
                ]
            ],

            fields: {

                'Process standardization':
                    'An illustrative eight-step workflow has been documented. Actual procedures, document categories and exceptions require validation before implementation.',

                'Information availability and quality':
                    'Existing business systems may provide required source information. Completeness, accuracy, permissions and permitted AI usage must be verified.',

                'Technology and integration feasibility':
                    `The proposed ${technology.proposedAITool.name} requires evaluation under ${references.toolEvaluation}. No direct production integrations or unapproved system access are included in the initial pilot.`,

                'Required human judgment':
                    'Document accuracy, confidentiality, exception handling, business commitments and final approval remain the responsibility of authorized personnel.',

                'Estimated implementation resources':
                    `Illustrative initial cost: ${money(projectedValue.initialImplementationCost)}. Monthly operating cost: ${money(projectedValue.monthlyOperatingCost)}. Proposed implementation allocation: ${money(financialAssumptions.implementationBudget)}. Personnel availability and actual expenditure require confirmation.`,

                'Preferred improvement opportunity':
                    `${opportunity.id}: ${opportunity.name}. Prioritize controlled drafting assistance because repetitive document preparation may offer measurable productivity improvements. Suitability remains conditional on evidence, tool evaluation and safeguards.`
            }
        },

        // -----------------------------------------
        // 6. Operational risks and safeguards
        // -----------------------------------------

        '6': {

            rows: [

                [
                    null,
                    'Unverified',
                    `Complete ${references.toolEvaluation} and document tool authorization.`
                ],

                [
                    null,
                    'Unverified',
                    'Define permitted information categories and test information-handling restrictions.'
                ],

                [
                    null,
                    'Unverified',
                    `Complete privacy and confidentiality review under ${references.governancePolicy}.`
                ],

                [
                    null,
                    'Unverified',
                    'Verify access permissions, account security and relevant vendor controls.'
                ],

                [
                    null,
                    'Unverified',
                    'Assign authorized reviewers and test mandatory approval procedures.'
                ],

                [
                    null,
                    'Unverified',
                    'Establish quality criteria and validate representative document outputs.'
                ],

                [
                    null,
                    'Unverified',
                    'Document escalation, reporting and corrective-action procedures.'
                ],

                [
                    null,
                    'Unverified',
                    'Retain and test the existing manual document preparation workflow.'
                ],

                [
                    null,
                    'Unverified',
                    'Obtain appropriate review of applicable legal, contractual and professional obligations.'
                ]
            ],

            fields: {

                'Proposed operating scope':
                    pilot.scope,

                'Sensitive information involved':
                    'Potential categories include customer contact information, property transaction records, financial information and confidential correspondence. Such information is excluded from the proposed initial AI pilot.',

                'Outstanding critical risks':
                    'Critical-risk clearance has not been established. Tool authorization, information handling, privacy, security, output reliability and approval controls remain unverified. Implementation remains on hold.',

                'Required corrective actions':
                    `${person(personnel.technologyOwner)}: evaluate the tool and security controls. ${person(personnel.privacyOwner)}: review information handling and applicable obligations. ${person(personnel.workflowOwner)}: establish baseline and quality criteria. ${person(personnel.implementationOwner)}: verify approvals, incident procedures and manual fallback. Complete all essential actions before pilot authorization.`,

                'Responsible safeguard owner':
                    person(personnel.privacyOwner)
            }
        },

        // -----------------------------------------
        // 7. Management review
        // -----------------------------------------

        '7': {

            rows: [

                [
                    null,
                    `${process.id} is defined with an assigned process owner and preliminary operating boundaries.`
                ],

                [
                    null,
                    'An illustrative eight-step workflow is documented. Actual operating practices require confirmation.'
                ],

                [
                    null,
                    'The 20-hour weekly baseline is a planning assumption. Measurement evidence remains outstanding.'
                ],

                [
                    null,
                    'Five potential inefficiencies are identified. Their causes, frequency and business impact require validation.'
                ],

                [
                    null,
                    `${opportunity.id} supports ${objective.id} and may improve administrative productivity. Benefits are not yet demonstrated.`
                ],

                [
                    null,
                    `Initial expenditure of ${money(projectedValue.initialImplementationCost)} and monthly expenditure of ${money(projectedValue.monthlyOperatingCost)} are illustrative estimates. Resource availability remains unconfirmed.`
                ],

                [
                    null,
                    'All nine operational safeguards remain unverified. Implementation is not authorized.'
                ],

                [
                    null,
                    'Human review and manual fallback are proposed. Responsibilities and procedures require operational testing.'
                ]
            ],

            fields: {

                'Management recommendation':
                    'Pilot planning — fictional recommendation only. Implementation remains on hold.',

                'Selected improvement opportunity':
                    `${opportunity.id}: ${opportunity.name}, limited to routine administrative document preparation under ${process.id}.`,

                'Decision rationale':
                    `The proposed workflow addresses repetitive administrative activities. The illustrative target is ${financialAssumptions.targetWeeklyHours} processing hours plus ${financialAssumptions.additionalWeeklyOversightHours} additional oversight hour per week. This represents a projected net reduction of ${projectedValue.netWeeklyHoursReclaimed} weekly hours, subject to comparable workloads and maintained quality.`,

                'Outstanding conditions':
                    `Validate the baseline; confirm workflow requirements; complete ${references.opportunityAssessment}, ${references.toolEvaluation}, ${references.riskAssessment} and ${references.governancePolicy}; verify essential safeguards; confirm resources; obtain separate authorization under ${references.pilotPlan}.`,

                'Responsible implementation owner':
                    person(personnel.implementationOwner),

                'Success criteria':
                    `Target ${netTargetHours} total weekly personnel hours, including additional oversight, against a validated comparable baseline. Maintain or improve document quality, record all required approvals, comply with authorized operating limits and resolve critical risks. No autonomous external communications.`,

                'Reviewed by':
                    `${person(personnel.executiveSponsor)} — fictional planning review`,

                'Decision date':
                    documentControl.preparationDate,

                'Next review date':
                    pilot.evaluationDate
            }
        }
    }
};
