
export const template = {
    id: '02-business-process-and-workflow-assessment',

    title: 'Business Process and Workflow Assessment',

    filename: 'Profetix-Business-Process-and-Workflow-Assessment.docx',

    version: '2.0',

    description:
        'Document existing business processes, identify operational inefficiencies and evaluate opportunities for controlled AI adoption and workflow automation.',

    sections: [
        {
            title: '1. Business process profile',

            instruction:
                'Complete one assessment for each business process. Establish its purpose, boundaries, ownership and relationship to business objectives.',

            fields: [
                {
                    label: 'Business name',
                    placeholder: '[Enter business name]'
                },
                {
                    label: 'Department or business area',
                    placeholder: '[Enter department or area]'
                },
                {
                    label: 'Process name',
                    placeholder: '[Identify the process]'
                },
                {
                    label: 'Process owner',
                    placeholder: '[Enter responsible name or role]'
                },
                {
                    label: 'Process objective',
                    placeholder: '[Describe the intended business outcome]'
                },
                {
                    label: 'Process trigger',
                    placeholder: '[Describe what initiates the process]'
                },
                {
                    label: 'Process completion condition',
                    placeholder: '[Describe when the process is complete]'
                },
                {
                    label: 'Process frequency',
                    placeholder: '[Daily / Weekly / Monthly / Other]'
                },
                {
                    label: 'Participating personnel',
                    placeholder: '[Identify involved roles]'
                },
                {
                    label: 'Assessment date',
                    placeholder: '[YYYY-MM-DD]'
                }
            ]
        },

        {
            title: '2. Current workflow documentation',

            instruction:
                'Document the existing workflow in sequence. Include manual activities, system interactions, approvals and handoffs between personnel.',

            table: {
                headers: [
                    'Step',
                    'Activity',
                    'Responsible role',
                    'Tool or system',
                    'Output'
                ],

                percentages: [8, 32, 20, 20, 20],

                editableColumns: [1, 2, 3, 4],

                rows: Array.from(
                    { length: 8 },
                    (_, index) => [
                        String(index + 1),
                        '[Activity]',
                        '[Role]',
                        '[System]',
                        '[Output]'
                    ]
                )
            },

            fields: [
                {
                    label: 'Required inputs',
                    placeholder: '[Identify information and resources required]'
                },
                {
                    label: 'Expected outputs',
                    placeholder: '[Describe completed deliverables]'
                },
                {
                    label: 'External dependencies',
                    placeholder: '[Identify third-party or system dependencies]'
                },
                {
                    label: 'Exceptions and alternative paths',
                    placeholder: '[Describe unusual cases and how they are handled]'
                }
            ],

            guidance:
                'Document how the process actually operates rather than how it is intended to operate. Add rows where necessary.'
        },

        {
            title: '3. Operational performance baseline',

            instruction:
                'Establish current performance using available measurements. Record the measurement period, units and supporting evidence. Identify unavailable measurements as unknown rather than zero.',

            table: {
                headers: [
                    'Performance indicator',
                    'Current value',
                    'Target value',
                    'Evidence source'
                ],

                percentages: [35, 20, 20, 25],

                editableColumns: [1, 2, 3],

                rows: [
                    [
                        'Process volume per week',
                        '[Volume]',
                        '[Target]',
                        '[Source]'
                    ],
                    [
                        'Average processing time',
                        '[Time]',
                        '[Target]',
                        '[Source]'
                    ],
                    [
                        'Weekly personnel hours',
                        '[Hours]',
                        '[Target]',
                        '[Source]'
                    ],
                    [
                        'Average cost per transaction',
                        '[Cost]',
                        '[Target]',
                        '[Source]'
                    ],
                    [
                        'Error or rework rate',
                        '[Rate]',
                        '[Target]',
                        '[Source]'
                    ],
                    [
                        'Customer response time',
                        '[Time]',
                        '[Target]',
                        '[Source]'
                    ]
                ]
            },

            fields: [
                {
                    label: 'Measurement period',
                    placeholder: '[Enter start and end dates]'
                },
                {
                    label: 'Measurement limitations',
                    placeholder: '[Identify missing data or unreliable estimates]'
                },
                {
                    label: 'Measurement owner',
                    placeholder: '[Enter responsible name or role]'
                }
            ],

            guidance:
                'Illustrative example: A process currently requires 20 personnel hours per week. A proposed target of 15 hours represents a 25 percent reduction, subject to validation and maintained quality.'
        },

        {
            title: '4. Operational inefficiencies and bottlenecks',

            instruction:
                'Identify activities that create unnecessary effort, delays, errors or avoidable costs. Investigate underlying causes before proposing automation.',

            table: {
                headers: [
                    'Inefficiency',
                    'Underlying cause',
                    'Business impact',
                    'Evidence',
                    'Priority'
                ],

                percentages: [23, 23, 22, 20, 12],

                editableColumns: [0, 1, 2, 3, 4],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[Issue]',
                        '[Cause]',
                        '[Impact]',
                        '[Evidence]',
                        '[Priority]'
                    ]
                )
            },

            fields: [
                {
                    label: 'Repetitive manual activities',
                    placeholder: '[Identify recurring manual work]'
                },
                {
                    label: 'Unnecessary process steps',
                    placeholder: '[Identify activities that could be removed]'
                },
                {
                    label: 'Information duplication',
                    placeholder: '[Identify repeated data entry or document creation]'
                },
                {
                    label: 'Approval and communication delays',
                    placeholder: '[Describe delays and their causes]'
                }
            ],

            guidance:
                'Consider eliminating unnecessary activities and simplifying existing processes before introducing AI. Assign High, Medium or Low priority based on documented business impact.'
        },

        {
            title: '5. Automation and AI suitability',

            instruction:
                'Evaluate individual workflow activities for potential improvement. Consider conventional automation as well as AI. Treat expected benefits as hypotheses until measured.',

            table: {
                headers: [
                    'Activity',
                    'Proposed approach',
                    'Expected benefit',
                    'Suitability'
                ],

                percentages: [25, 30, 30, 15],

                editableColumns: [0, 1, 2, 3],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[Activity]',
                        '[Approach]',
                        '[Benefit]',
                        '[Rating]'
                    ]
                )
            },

            fields: [
                {
                    label: 'Process standardization',
                    placeholder: '[Describe consistency and documented procedures]'
                },
                {
                    label: 'Information availability and quality',
                    placeholder: '[Assess required information and its reliability]'
                },
                {
                    label: 'Technology and integration feasibility',
                    placeholder: '[Identify systems, interfaces and limitations]'
                },
                {
                    label: 'Required human judgment',
                    placeholder: '[Identify decisions requiring human expertise]'
                },
                {
                    label: 'Estimated implementation resources',
                    placeholder: '[Record preliminary cost, time and personnel estimates]'
                },
                {
                    label: 'Preferred improvement opportunity',
                    placeholder: '[Identify the proposed activity and explain why]'
                }
            ],

            guidance:
                'Use High, Medium, Low or Not assessed for suitability. High indicates a potentially suitable candidate with clear requirements and measurable benefits. Medium indicates unresolved feasibility questions. Low indicates substantial limitations. Not assessed indicates insufficient evidence. No rating independently authorizes implementation.'
        },

        {
            title: '6. Operational risks and safeguards',

            instruction:
                'Evaluate safeguards for the proposed improvement scope. Record supporting evidence and identify any outstanding requirements before recommending implementation.',

            table: {
                headers: [
                    'Safeguard',
                    'Status',
                    'Evidence or required action'
                ],

                percentages: [40, 20, 40],

                editableColumns: [1, 2],

                rows: [
                    [
                        'Authorized tools and systems',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Appropriate information handling',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Privacy and confidentiality protection',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Security and access controls',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Human review and approval',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Output quality and reliability',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Exception and incident handling',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Manual fallback capability',
                        '[Status]',
                        '[Evidence / Action]'
                    ],
                    [
                        'Legal and contractual requirements',
                        '[Status]',
                        '[Evidence / Action]'
                    ]
                ]
            },

            fields: [
                {
                    label: 'Proposed operating scope',
                    placeholder: '[Define activities and operating boundaries]'
                },
                {
                    label: 'Sensitive information involved',
                    placeholder: '[Identify information categories without entering sensitive records]'
                },
                {
                    label: 'Outstanding critical risks',
                    placeholder: '[Describe unresolved risks or record none with evidence]'
                },
                {
                    label: 'Required corrective actions',
                    placeholder: '[Identify actions, owners and target dates]'
                },
                {
                    label: 'Responsible safeguard owner',
                    placeholder: '[Enter authorized name or role]'
                }
            ],

            guidance:
                'Record Satisfied, Not satisfied or Unverified for each safeguard. Do not proceed with implementation while essential safeguards remain unsatisfied or unverified, or while critical risks remain unresolved.'
        },

        {
            title: '7. Management review and recommended action',

            instruction:
                'Review the documented process, performance evidence, improvement opportunities and safeguards before deciding the next appropriate action.',

            table: {
                headers: [
                    'Review criterion',
                    'Assessment and evidence'
                ],

                percentages: [55, 45],

                editableColumns: [1],

                rows: [
                    [
                        'Process scope and ownership are established',
                        '[Record assessment]'
                    ],
                    [
                        'Current workflow is documented',
                        '[Record assessment]'
                    ],
                    [
                        'Performance baseline is supported by evidence',
                        '[Record assessment]'
                    ],
                    [
                        'Operational inefficiencies are understood',
                        '[Record assessment]'
                    ],
                    [
                        'Proposed improvement supports business objectives',
                        '[Record assessment]'
                    ],
                    [
                        'Implementation resources and limitations are identified',
                        '[Record assessment]'
                    ],
                    [
                        'Essential safeguards have been reviewed',
                        '[Record assessment]'
                    ],
                    [
                        'Human oversight and fallback arrangements are defined',
                        '[Record assessment]'
                    ]
                ]
            },

            fields: [
                {
                    label: 'Management recommendation',
                    placeholder: '[Investigate / Simplify / Pilot planning / Defer / Reject]'
                },
                {
                    label: 'Selected improvement opportunity',
                    placeholder: '[Describe the recommended opportunity]'
                },
                {
                    label: 'Decision rationale',
                    placeholder: '[Explain the evidence supporting the decision]'
                },
                {
                    label: 'Outstanding conditions',
                    placeholder: '[Record required actions before implementation]'
                },
                {
                    label: 'Responsible implementation owner',
                    placeholder: '[Enter responsible name or role]'
                },
                {
                    label: 'Success criteria',
                    placeholder: '[Define measurable outcomes and quality requirements]'
                },
                {
                    label: 'Reviewed by',
                    placeholder: '[Enter authorized name and role]'
                },
                {
                    label: 'Decision date',
                    placeholder: '[YYYY-MM-DD]'
                },
                {
                    label: 'Next review date',
                    placeholder: '[YYYY-MM-DD]'
                }
            ],

            guidance:
                'A recommendation for pilot planning does not authorize deployment. Implementation requires a separately approved scope, verified essential safeguards, appropriate testing and documented management authorization.'
        }
    ],

    closingNote:
        'This template supports operational assessment and informed business decision-making. It does not constitute legal, financial, security or regulatory advice. Estimated improvements are not guaranteed outcomes. AI implementation requires appropriate safeguards, validation, human oversight and authorization.'
};
