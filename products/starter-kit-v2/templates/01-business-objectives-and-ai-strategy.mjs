
export const template = {
    id: '01-business-objectives-and-ai-strategy',

    title: 'Business Objectives and AI Strategy',

    filename: 'Profetix-Business-Objectives-and-AI-Strategy.docx',

    version: '2.0',

    description:
        'Define measurable business objectives and establish a controlled AI adoption strategy aligned with organizational priorities.',

    sections: [
        {
            title: '1. Business profile and strategic context',

            instruction:
                'Record the business context in which AI adoption will be considered.',

            fields: [
                {
                    label: 'Business name',
                    placeholder: '[Enter business name]'
                },
                {
                    label: 'Industry',
                    placeholder: '[Enter industry]'
                },
                {
                    label: 'Products and services',
                    placeholder: '[Describe primary offerings]'
                },
                {
                    label: 'Number of employees',
                    placeholder: '[Enter workforce size]'
                },
                {
                    label: 'Primary customer segments',
                    placeholder: '[Identify target customers]'
                },
                {
                    label: 'Strategy owner',
                    placeholder: '[Enter name or role]'
                },
                {
                    label: 'Preparation date',
                    placeholder: '[YYYY-MM-DD]'
                },
                {
                    label: 'Next review date',
                    placeholder: '[YYYY-MM-DD]'
                }
            ]
        },

        {
            title: '2. Current business challenges',

            instruction:
                'Identify business problems before selecting AI tools. Record supporting evidence rather than relying solely on assumptions.',

            fields: [
                {
                    label: 'Primary business challenge',
                    placeholder: '[Describe the most significant challenge]'
                },
                {
                    label: 'Operational inefficiencies',
                    placeholder: '[Identify repetitive work, delays or bottlenecks]'
                },
                {
                    label: 'Customer experience challenges',
                    placeholder: '[Describe customer-facing problems]'
                },
                {
                    label: 'Financial or resource constraints',
                    placeholder: '[Describe relevant limitations]'
                },
                {
                    label: 'Supporting evidence',
                    placeholder: '[Record measurements, observations or reports]'
                }
            ]
        },

        {
            title: '3. Measurable business objectives',

            instruction:
                'Define measurable outcomes. Establish a baseline, target, responsible owner and review date for each objective.',

            table: {
                headers: [
                    'Objective',
                    'Baseline',
                    'Target',
                    'Owner',
                    'Review date'
                ],

                percentages: [30, 17, 17, 18, 18],

                editableColumns: [0, 1, 2, 3, 4],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[Objective]',
                        '[Current]',
                        '[Target]',
                        '[Owner]',
                        '[Date]'
                    ]
                )
            },

            guidance:
                'Illustrative example: Reduce weekly administrative processing time from 20 hours to 15 hours within 90 days while maintaining existing quality standards.'
        },

        {
            title: '4. AI adoption priorities',

            instruction:
                'Identify where AI may support the defined business objectives. Treat anticipated benefits as hypotheses until validated.',

            table: {
                headers: [
                    'Business area',
                    'AI opportunity',
                    'Expected benefit',
                    'Priority'
                ],

                percentages: [25, 30, 30, 15],

                editableColumns: [0, 1, 2, 3],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[Area]',
                        '[Opportunity]',
                        '[Benefit]',
                        '[Priority]'
                    ]
                )
            },

            guidance:
                'Assign High, Medium or Low priority after considering business impact, feasibility, cost, implementation dependencies and risk.'
        },

        {
            title: '5. Investment and implementation constraints',

            instruction:
                'Establish the operating boundaries for AI adoption before authorizing expenditure or implementation.',

            fields: [
                {
                    label: 'Available implementation budget',
                    placeholder: '[Amount and currency]'
                },
                {
                    label: 'Monthly operating budget',
                    placeholder: '[Amount and currency]'
                },
                {
                    label: 'Available personnel and time',
                    placeholder: '[Identify available resources]'
                },
                {
                    label: 'Technology constraints',
                    placeholder: '[Describe existing systems and limitations]'
                },
                {
                    label: 'Privacy and security requirements',
                    placeholder: '[Record applicable requirements]'
                },
                {
                    label: 'Required human oversight',
                    placeholder: '[Define review and approval responsibilities]'
                },
                {
                    label: 'Implementation exclusions',
                    placeholder: '[Identify prohibited or unauthorized activities]'
                },
                {
                    label: 'Implementation timeframe',
                    placeholder: '[Enter proposed timeframe]'
                }
            ]
        },

        {
            title: '6. Management review and strategic approval',

            instruction:
                'Review the strategy before authorizing further implementation. Strategic approval does not independently authorize an AI deployment.',

            table: {
                headers: [
                    'Review criterion',
                    'Assessment and evidence'
                ],

                percentages: [55, 45],

                editableColumns: [1],

                rows: [
                    [
                        'Business objectives are measurable',
                        '[Record assessment]'
                    ],
                    [
                        'AI priorities support business objectives',
                        '[Record assessment]'
                    ],
                    [
                        'Financial and resource limits are defined',
                        '[Record assessment]'
                    ],
                    [
                        'Privacy and security requirements are identified',
                        '[Record assessment]'
                    ],
                    [
                        'Human oversight responsibilities are defined',
                        '[Record assessment]'
                    ],
                    [
                        'Outstanding risks and dependencies are documented',
                        '[Record assessment]'
                    ]
                ]
            },

            fields: [
                {
                    label: 'Strategic decision',
                    placeholder: '[Approved / Revise / Deferred / Rejected]'
                },
                {
                    label: 'Outstanding conditions',
                    placeholder: '[Record required actions or conditions]'
                },
                {
                    label: 'Approved by',
                    placeholder: '[Enter authorized name and role]'
                },
                {
                    label: 'Decision date',
                    placeholder: '[YYYY-MM-DD]'
                },
                {
                    label: 'Next management review',
                    placeholder: '[YYYY-MM-DD]'
                }
            ]
        }
    ],

    closingNote:
        'This template supports business planning and informed decision-making. It does not constitute legal, financial, security or regulatory advice. AI implementation requires appropriate safeguards, validation and authorization.'
};
