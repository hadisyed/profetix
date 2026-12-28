
const field = (label, placeholder) => ({
    label,
    placeholder
});

const blankRows = (count, values) =>
    Array.from({ length: count }, () => [...values]);

export const template = {

    id: '05-ai-pilot-implementation-plan',

    title: 'AI Pilot Implementation Plan',

    filename: 'Profetix-AI-Pilot-Implementation-Plan.docx',

    version: '2.0',

    description:
        'Plan, authorize, execute and evaluate a controlled AI pilot with measurable business objectives, defined responsibilities and appropriate operational safeguards.',

    sections: [

        {
            title: '1. Business context and pilot identification',

            instruction:
                'Establish the business context and identify the approved opportunity and selected AI tool.',

            fields: [
                field('Business name', '[Enter business name]'),
                field('Business department', '[Enter department or function]'),
                field('Pilot name', '[Enter pilot name]'),
                field('Pilot identifier', '[Enter unique pilot ID]'),
                field('Selected opportunity ID', '[Reference Template 03]'),
                field('Selected AI tool ID', '[Reference Template 04]'),
                field('Pilot sponsor', '[Enter authorized sponsor]'),
                field('Pilot owner', '[Enter responsible name or role]'),
                field('Preparation date', '[YYYY-MM-DD]'),
                field('Proposed start date', '[YYYY-MM-DD]'),
                field('Proposed completion date', '[YYYY-MM-DD]'),
                field('Next review date', '[YYYY-MM-DD]')
            ]
        },

        {
            title: '2. Pilot objectives and business justification',

            instruction:
                'Define the business problem, expected improvement and measurable objectives before implementation.',

            fields: [
                field('Business problem', '[Describe the problem]'),
                field('Strategic business objective', '[Identify the relevant objective]'),
                field('Proposed AI-enabled improvement', '[Describe the proposed improvement]'),
                field('Expected business value', '[Describe anticipated benefits]'),
                field('Supporting evidence', '[Reference available measurements and findings]'),
                field('Key assumptions', '[Record assumptions requiring validation]')
            ],

            table: {
                headers: [
                    'Pilot objective',
                    'Baseline',
                    'Target',
                    'Owner'
                ],

                percentages: [40, 20, 20, 20],

                editableColumns: [0, 1, 2, 3],

                rows: blankRows(4, [
                    '[Objective]',
                    '[Baseline]',
                    '[Target]',
                    '[Owner]'
                ])
            },

            guidance:
                'Expected benefits are hypotheses until supported by measured pilot results.'
        },

        {
            title: '3. Pilot scope and operating boundaries',

            instruction:
                'Define what the pilot includes and excludes. Limit implementation to the specifically authorized scope.',

            fields: [
                field('Target business process', '[Identify the process]'),
                field('Included activities', '[Describe authorized activities]'),
                field('Excluded activities', '[Describe prohibited activities]'),
                field('Participating employees', '[Identify authorized participants]'),
                field('Participating customers', '[Identify approved customer involvement or none]'),
                field('Approved operating environment', '[Identify test or controlled environment]'),
                field('Permitted information types', '[Describe authorized information]'),
                field('Prohibited information types', '[Describe restricted information]'),
                field('Maximum pilot volume', '[Define transaction or activity limits]'),
                field('Human approval requirements', '[Identify mandatory approval points]')
            ],

            guidance:
                'Changes to scope, information access or operational permissions require documented review and authorization.'
        },

        {
            title: '4. Selected technology and configuration',

            instruction:
                'Record the approved AI technology, supporting systems and configuration requirements.',

            fields: [
                field('Selected AI tool', '[Enter tool name]'),
                field('Technology provider', '[Enter provider]'),
                field('Approved pricing plan', '[Identify subscription or licensing plan]'),
                field('Approved tool version', '[Enter version or model where applicable]'),
                field('Account administrator', '[Identify responsible administrator]'),
                field('Approved integrations', '[List authorized integrations]'),
                field('Configuration requirements', '[Describe required settings]'),
                field('Access restrictions', '[Define access permissions]'),
                field('Configuration evidence', '[Reference approved configuration records]')
            ],

            table: {
                headers: [
                    'Component',
                    'Purpose',
                    'Configuration owner',
                    'Verification'
                ],

                percentages: [25, 30, 25, 20],

                editableColumns: [0, 1, 2, 3],

                rows: blankRows(4, [
                    '[Component]',
                    '[Purpose]',
                    '[Owner]',
                    '[Status]'
                ])
            }
        },

        {
            title: '5. Resources and financial requirements',

            instruction:
                'Identify the resources and expenditure required to complete the pilot within approved limits.',

            fields: [
                field('Maximum approved pilot budget', '[Amount and currency]'),
                field('Maximum recurring expenditure', '[Amount and currency per month]'),
                field('Available employee time', '[Enter available hours]'),
                field('Required external support', '[Identify external resources or none]'),
                field('Financial approval owner', '[Enter authorized name or role]')
            ],

            table: {
                headers: [
                    'Cost category',
                    'Estimated cost',
                    'Actual cost',
                    'Notes'
                ],

                percentages: [35, 20, 20, 25],

                editableColumns: [1, 2, 3],

                rows: [
                    ['Software and licensing', '[Amount]', '[Amount]', '[Notes]'],
                    ['Configuration and integration', '[Amount]', '[Amount]', '[Notes]'],
                    ['Employee implementation time', '[Amount]', '[Amount]', '[Notes]'],
                    ['Training and documentation', '[Amount]', '[Amount]', '[Notes]'],
                    ['Testing and validation', '[Amount]', '[Amount]', '[Notes]'],
                    ['External professional support', '[Amount]', '[Amount]', '[Notes]'],
                    ['Contingency', '[Amount]', '[Amount]', '[Notes]'],
                    ['Total pilot cost', '[Total]', '[Total]', '[Currency]']
                ]
            },

            guidance:
                'Calculate totals manually and verify that estimated and actual expenditure remain within authorized limits.'
        },

        {
            title: '6. Roles and responsibilities',

            instruction:
                'Assign clear accountability for implementation, testing, oversight and management decisions.',

            table: {
                headers: [
                    'Responsibility',
                    'Assigned owner',
                    'Required action'
                ],

                percentages: [35, 25, 40],

                editableColumns: [1, 2],

                rows: [
                    ['Executive sponsorship', '[Owner]', '[Action]'],
                    ['Pilot management', '[Owner]', '[Action]'],
                    ['Technical configuration', '[Owner]', '[Action]'],
                    ['Business process ownership', '[Owner]', '[Action]'],
                    ['Privacy and information handling', '[Owner]', '[Action]'],
                    ['Security and access management', '[Owner]', '[Action]'],
                    ['Output quality review', '[Owner]', '[Action]'],
                    ['Employee training', '[Owner]', '[Action]'],
                    ['Incident response', '[Owner]', '[Action]'],
                    ['Final management evaluation', '[Owner]', '[Action]']
                ]
            },

            guidance:
                'One individual may perform multiple roles in a small business, provided responsibilities and required approval arrangements remain clear.'
        },

        {
            title: '7. Essential safeguards and risk assessment',

            instruction:
                'Verify essential safeguards for the specific pilot scope before authorizing operational use.',

            table: {
                headers: [
                    'Essential safeguard',
                    'Status',
                    'Supporting evidence',
                    'Owner'
                ],

                percentages: [35, 20, 30, 15],

                editableColumns: [1, 2, 3],

                rows: [
                    ['Authorized AI tools', '[Status]', '[Evidence]', '[Owner]'],
                    ['Appropriate information handling', '[Status]', '[Evidence]', '[Owner]'],
                    ['Required privacy safeguards', '[Status]', '[Evidence]', '[Owner]'],
                    ['Appropriate security controls', '[Status]', '[Evidence]', '[Owner]'],
                    ['Authorized system access', '[Status]', '[Evidence]', '[Owner]'],
                    ['Human oversight and approval', '[Status]', '[Evidence]', '[Owner]'],
                    ['Incident response arrangements', '[Status]', '[Evidence]', '[Owner]'],
                    ['Manual fallback capability', '[Status]', '[Evidence]', '[Owner]'],
                    ['Applicable legal and contractual requirements', '[Status]', '[Evidence]', '[Owner]']
                ]
            },

            fields: [
                field('Outstanding critical risks', '[Describe unresolved critical risks or none]'),
                field('Required corrective actions', '[Identify corrective actions]'),
                field('Safeguard verification owner', '[Enter responsible name or role]'),
                field('Safeguard verification date', '[YYYY-MM-DD]')
            ],

            guidance:
                'Use Satisfied, Not satisfied or Unverified. Do not authorize operational implementation while essential safeguards remain unsatisfied or unverified, or critical risks remain unresolved.'
        },

        {
            title: '8. Implementation milestones',

            instruction:
                'Establish implementation milestones and completion criteria. Progress must depend on verified completion rather than elapsed time alone.',

            table: {
                headers: [
                    'Milestone',
                    'Owner',
                    'Target date',
                    'Status'
                ],

                percentages: [45, 20, 20, 15],

                editableColumns: [1, 2, 3],

                rows: [
                    ['Confirm scope and objectives', '[Owner]', '[Date]', '[Status]'],
                    ['Verify essential safeguards', '[Owner]', '[Date]', '[Status]'],
                    ['Configure approved environment', '[Owner]', '[Date]', '[Status]'],
                    ['Document existing workflow', '[Owner]', '[Date]', '[Status]'],
                    ['Record performance baseline', '[Owner]', '[Date]', '[Status]'],
                    ['Complete controlled testing', '[Owner]', '[Date]', '[Status]'],
                    ['Train participating employees', '[Owner]', '[Date]', '[Status]'],
                    ['Obtain operational authorization', '[Owner]', '[Date]', '[Status]'],
                    ['Execute controlled pilot', '[Owner]', '[Date]', '[Status]'],
                    ['Evaluate results and limitations', '[Owner]', '[Date]', '[Status]'],
                    ['Complete management review', '[Owner]', '[Date]', '[Status]']
                ]
            },

            guidance:
                'Use Not started, In progress, Blocked or Complete. Record evidence supporting completed milestones.'
        },

        {
            title: '9. Testing and validation plan',

            instruction:
                'Define representative tests and acceptance criteria before allowing the AI-enabled workflow to affect business operations.',

            table: {
                headers: [
                    'Test scenario',
                    'Expected result',
                    'Actual result',
                    'Outcome'
                ],

                percentages: [30, 30, 25, 15],

                editableColumns: [0, 1, 2, 3],

                rows: blankRows(6, [
                    '[Scenario]',
                    '[Expected]',
                    '[Actual]',
                    '[Outcome]'
                ])
            },

            fields: [
                field('Test environment', '[Identify controlled environment]'),
                field('Approved test information', '[Describe permitted test data]'),
                field('Minimum acceptance criteria', '[Define measurable requirements]'),
                field('Unresolved test failures', '[Describe failures or none]'),
                field('Required corrective actions', '[Record actions]'),
                field('Testing reviewer', '[Enter responsible reviewer]'),
                field('Testing completion date', '[YYYY-MM-DD]')
            ],

            guidance:
                'Include normal inputs, incomplete inputs, incorrect outputs, unavailable services, unauthorized access attempts in an approved test environment and manual fallback. Record Pass, Fail or Not tested.'
        },

        {
            title: '10. Human oversight and employee training',

            instruction:
                'Ensure participating employees understand approved usage, limitations, review responsibilities and escalation requirements.',

            fields: [
                field('Required employee competencies', '[Define required knowledge and skills]'),
                field('Training materials', '[Reference approved materials]'),
                field('Training owner', '[Enter responsible trainer]'),
                field('Output review requirements', '[Define review frequency and criteria]'),
                field('Mandatory human approval points', '[Identify decisions requiring approval]'),
                field('Prohibited autonomous actions', '[Identify unauthorized automated actions]'),
                field('Escalation contact', '[Enter responsible contact]')
            ],

            table: {
                headers: [
                    'Participant',
                    'Training completed',
                    'Competency verified',
                    'Reviewer'
                ],

                percentages: [30, 25, 25, 20],

                editableColumns: [0, 1, 2, 3],

                rows: blankRows(5, [
                    '[Name or role]',
                    '[Date]',
                    '[Status]',
                    '[Reviewer]'
                ])
            }
        },

        {
            title: '11. Performance measurement framework',

            instruction:
                'Establish consistent baseline and pilot measurement methods. Compare equivalent work volumes and quality requirements.',

            table: {
                headers: [
                    'Performance measure',
                    'Baseline',
                    'Target',
                    'Actual'
                ],

                percentages: [40, 20, 20, 20],

                editableColumns: [1, 2, 3],

                rows: [
                    ['Average processing time', '[Value]', '[Value]', '[Value]'],
                    ['Weekly employee hours', '[Value]', '[Value]', '[Value]'],
                    ['Output accuracy or quality', '[Value]', '[Value]', '[Value]'],
                    ['Error or rework rate', '[Value]', '[Value]', '[Value]'],
                    ['Completed work volume', '[Value]', '[Value]', '[Value]'],
                    ['Operating expenditure', '[Value]', '[Value]', '[Value]'],
                    ['Customer service performance', '[Value]', '[Value]', '[Value]']
                ]
            },

            fields: [
                field('Measurement period', '[Enter start and end dates]'),
                field('Measurement method', '[Describe measurement procedure]'),
                field('Measurement units', '[Specify units for each measure]'),
                field('Minimum acceptable quality', '[Define quality threshold]'),
                field('Performance measurement owner', '[Enter responsible owner]'),
                field('Evidence location', '[Reference supporting records]'),
                field('Measurement limitations', '[Describe limitations]')
            ],

            guidance:
                'Distinguish reclaimed employee time from actual cash savings. Do not treat estimated productivity value as realized financial savings.'
        },

        {
            title: '12. Incident response and manual fallback',

            instruction:
                'Define conditions requiring intervention, suspension or a return to the approved manual workflow.',

            table: {
                headers: [
                    'Trigger',
                    'Required response',
                    'Responsible owner'
                ],

                percentages: [35, 45, 20],

                editableColumns: [1, 2],

                rows: [
                    ['Suspected information disclosure', '[Response]', '[Owner]'],
                    ['Unauthorized system access', '[Response]', '[Owner]'],
                    ['Materially incorrect AI output', '[Response]', '[Owner]'],
                    ['Failure of required human oversight', '[Response]', '[Owner]'],
                    ['AI service unavailable', '[Response]', '[Owner]'],
                    ['Unapproved expenditure', '[Response]', '[Owner]'],
                    ['Unresolved critical operational risk', '[Response]', '[Owner]']
                ]
            },

            fields: [
                field('Pilot suspension authority', '[Identify authorized person or role]'),
                field('Manual fallback procedure', '[Describe approved manual workflow]'),
                field('Fallback verification', '[Reference fallback test evidence]'),
                field('Incident reporting procedure', '[Describe reporting and escalation]'),
                field('Recovery requirements', '[Define conditions for recovery]'),
                field('Restart authorization', '[Identify authorized decision-maker]')
            ],

            guidance:
                'Suspend affected activities when essential safeguards fail or critical risks arise. Resume only after appropriate investigation, corrective action, validation and documented authorization.'
        },

        {
            title: '13. Pre-launch authorization',

            instruction:
                'Complete the readiness review before allowing the pilot to enter its authorized operational environment.',

            table: {
                headers: [
                    'Authorization criterion',
                    'Assessment and evidence'
                ],

                percentages: [55, 45],

                editableColumns: [1],

                rows: [
                    ['Pilot scope and objectives are documented', '[Record assessment]'],
                    ['Required resources are available', '[Record assessment]'],
                    ['Expenditure is authorized', '[Record assessment]'],
                    ['Essential safeguards are verified', '[Record assessment]'],
                    ['Critical risks are resolved', '[Record assessment]'],
                    ['Acceptance testing is complete', '[Record assessment]'],
                    ['Participating employees are trained', '[Record assessment]'],
                    ['Human oversight is operational', '[Record assessment]'],
                    ['Manual fallback is verified', '[Record assessment]'],
                    ['Performance baseline is documented', '[Record assessment]']
                ]
            },

            fields: [
                field('Authorization decision', '[Authorize / Hold / Reject]'),
                field('Authorized pilot scope', '[Describe approved scope]'),
                field('Approved operating limits', '[Record enforceable limits]'),
                field('Outstanding conditions', '[Record conditions or none]'),
                field('Authorized by', '[Enter authorized name and role]'),
                field('Authorization date', '[YYYY-MM-DD]'),
                field('Authorization expiry or review date', '[YYYY-MM-DD]')
            ],

            guidance:
                'Authorization must not be granted when essential safeguards remain unsatisfied or unverified, critical risks remain unresolved, or mandatory acceptance criteria have not been met.'
        },

        {
            title: '14. Pilot execution and monitoring',

            instruction:
                'Maintain a record of pilot activities, observations, deviations and corrective actions throughout execution.',

            table: {
                headers: [
                    'Date',
                    'Activity or observation',
                    'Action taken',
                    'Owner'
                ],

                percentages: [15, 35, 30, 20],

                editableColumns: [0, 1, 2, 3],

                rows: blankRows(6, [
                    '[Date]',
                    '[Observation]',
                    '[Action]',
                    '[Owner]'
                ])
            },

            fields: [
                field('Actual pilot start date', '[YYYY-MM-DD]'),
                field('Monitoring frequency', '[Define review frequency]'),
                field('Monitoring owner', '[Enter responsible owner]'),
                field('Current pilot status', '[Not started / Active / Suspended / Complete]'),
                field('Outstanding operational issues', '[Describe unresolved issues]'),
                field('Next monitoring review', '[YYYY-MM-DD]')
            ]
        },

        {
            title: '15. Pilot results and business value',

            instruction:
                'Evaluate actual results against the established objectives, financial requirements and acceptance criteria.',

            table: {
                headers: [
                    'Evaluation area',
                    'Actual outcome',
                    'Supporting evidence'
                ],

                percentages: [35, 30, 35],

                editableColumns: [1, 2],

                rows: [
                    ['Business objective achievement', '[Outcome]', '[Evidence]'],
                    ['Time and productivity improvement', '[Outcome]', '[Evidence]'],
                    ['Output quality and reliability', '[Outcome]', '[Evidence]'],
                    ['Financial performance', '[Outcome]', '[Evidence]'],
                    ['Employee experience', '[Outcome]', '[Evidence]'],
                    ['Customer experience', '[Outcome]', '[Evidence]'],
                    ['Safeguard effectiveness', '[Outcome]', '[Evidence]'],
                    ['Operational sustainability', '[Outcome]', '[Evidence]']
                ]
            },

            fields: [
                field('Actual pilot completion date', '[YYYY-MM-DD]'),
                field('Total actual implementation cost', '[Amount and currency]'),
                field('Actual recurring operating cost', '[Amount and currency per month]'),
                field('Measured employee time reclaimed', '[Hours per measurement period]'),
                field('Estimated productivity value', '[Amount, currency and assumptions]'),
                field('Verified cash savings', '[Amount and supporting evidence or none]'),
                field('Remaining limitations', '[Describe limitations]'),
                field('Lessons learned', '[Record practical findings]')
            ],

            guidance:
                'Report measured outcomes separately from estimates. A successful pilot does not establish that the same results will occur at greater scale.'
        },

        {
            title: '16. Final management review and decision',

            instruction:
                'Review the complete pilot evidence before deciding whether to maintain, revise, expand, suspend or discontinue the workflow.',

            table: {
                headers: [
                    'Review criterion',
                    'Assessment and evidence'
                ],

                percentages: [55, 45],

                editableColumns: [1],

                rows: [
                    ['Pilot objectives have been evaluated', '[Record assessment]'],
                    ['Measured results support the decision', '[Record assessment]'],
                    ['Output quality meets requirements', '[Record assessment]'],
                    ['Financial requirements are acceptable', '[Record assessment]'],
                    ['Essential safeguards remain effective', '[Record assessment]'],
                    ['Critical risks have been resolved', '[Record assessment]'],
                    ['Human oversight remains appropriate', '[Record assessment]'],
                    ['Operational responsibilities are established', '[Record assessment]'],
                    ['Remaining limitations are understood', '[Record assessment]'],
                    ['Proposed next steps are supported by evidence', '[Record assessment]']
                ]
            },

            fields: [
                field('Management decision', '[Maintain / Revise / Expansion planning / Suspend / Discontinue]'),
                field('Decision rationale', '[Explain supporting evidence]'),
                field('Approved next steps', '[Describe authorized actions]'),
                field('Outstanding conditions', '[Record required corrective actions]'),
                field('Responsible owner', '[Enter responsible name or role]'),
                field('Reviewed by', '[Enter authorized name and role]'),
                field('Decision date', '[YYYY-MM-DD]'),
                field('Next management review', '[YYYY-MM-DD]')
            ],

            guidance:
                'A decision to consider expansion does not authorize broader deployment. Expanded use requires reassessment of scope, resources, risks, safeguards, testing and management authorization.'
        }

    ],

    closingNote:
        'This template supports controlled AI implementation and informed business decision-making. It does not constitute legal, financial, security or regulatory advice. Estimated benefits are not guaranteed outcomes. Implementation requires appropriate safeguards, validation, human oversight and documented authorization.'

};
