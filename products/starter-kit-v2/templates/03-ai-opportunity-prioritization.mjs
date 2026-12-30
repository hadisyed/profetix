
export const template = {

    id: '03-ai-opportunity-prioritization',

    title: 'AI Opportunity Prioritization',

    filename: 'Profetix-AI-Opportunity-Prioritization.docx',

    version: '2.0',

    description:
        'Evaluate, compare and prioritize AI opportunities based on measurable business value, implementation feasibility, financial requirements and operational risk.',

    sections: [

        {
            title: '1. Business context and evaluation scope',

            instruction:
                'Establish the business context and boundaries for evaluating potential AI opportunities.',

            fields: [
                {
                    label: 'Business name',
                    placeholder: '[Enter business name]'
                },
                {
                    label: 'Business department',
                    placeholder: '[Enter department or function]'
                },
                {
                    label: 'Evaluation owner',
                    placeholder: '[Enter responsible name or role]'
                },
                {
                    label: 'Strategic business objective',
                    placeholder: '[Identify the relevant business objective]'
                },
                {
                    label: 'Evaluation scope',
                    placeholder: '[Define included processes and activities]'
                },
                {
                    label: 'Available budget',
                    placeholder: '[Amount and currency]'
                },
                {
                    label: 'Evaluation date',
                    placeholder: '[YYYY-MM-DD]'
                },
                {
                    label: 'Next review date',
                    placeholder: '[YYYY-MM-DD]'
                }
            ]
        },

        {
            title: '2. AI opportunity register',

            instruction:
                'Identify potential opportunities using the Business Objectives and AI Strategy template and the Business Process and Workflow Assessment template.',

            table: {
                headers: [
                    'ID',
                    'Business process',
                    'AI opportunity',
                    'Expected outcome'
                ],

                percentages: [13, 25, 29, 33],

                editableColumns: [0, 1, 2, 3],

                rows: Array.from(
                    { length: 5 },
                    (_, index) => [
                        `AI-0${index + 1}`,
                        '[Process]',
                        '[Opportunity]',
                        '[Outcome]'
                    ]
                )
            },

            guidance:
                'Assign a unique identifier to each opportunity. Describe the business problem and expected outcome before selecting a specific AI tool.'
        },

        {
            title: '3. Business value and measurable benefits',

            instruction:
                'Evaluate the potential business value of each opportunity using documented baselines and reasonable assumptions.',

            table: {
                headers: [
                    'ID',
                    'Benefit metric',
                    'Baseline',
                    'Target',
                    'Evidence'
                ],

                percentages: [15, 23, 18, 19, 25],

                editableColumns: [0, 1, 2, 3, 4],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[ID]',
                        '[Metric]',
                        '[Current]',
                        '[Target]',
                        '[Evidence]'
                    ]
                )
            },

            fields: [
                {
                    label: 'Expected productivity improvement',
                    placeholder: '[Describe potential time savings]'
                },
                {
                    label: 'Expected quality improvement',
                    placeholder: '[Describe potential quality benefits]'
                },
                {
                    label: 'Expected customer benefit',
                    placeholder: '[Describe potential customer outcomes]'
                },
                {
                    label: 'Measurement method',
                    placeholder: '[Explain how benefits will be measured]'
                },
                {
                    label: 'Key assumptions',
                    placeholder: '[Document assumptions and uncertainties]'
                }
            ],

            guidance:
                'Illustrative example: Reduce weekly document preparation time from 10 hours to 7 hours while maintaining existing accuracy standards. Expected benefits must be validated during a controlled pilot.'
        },

        {
            title: '4. Implementation feasibility and financial requirements',

            instruction:
                'Assess the practical requirements and estimated costs associated with each opportunity.',

            table: {
                headers: [
                    'ID',
                    'Feasibility',
                    'Initial cost',
                    'Monthly cost',
                    'Dependencies'
                ],

                percentages: [13, 18, 16, 16, 37],

                editableColumns: [0, 1, 2, 3, 4],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[ID]',
                        '[Rating]',
                        '[Amount]',
                        '[Amount]',
                        '[Requirements]'
                    ]
                )
            },

            fields: [
                {
                    label: 'Required technology',
                    placeholder: '[Identify systems, tools and integrations]'
                },
                {
                    label: 'Data requirements',
                    placeholder: '[Identify required data and access permissions]'
                },
                {
                    label: 'Personnel requirements',
                    placeholder: '[Identify required skills and available time]'
                },
                {
                    label: 'Training requirements',
                    placeholder: '[Describe necessary training]'
                },
                {
                    label: 'Estimated implementation timeframe',
                    placeholder: '[Enter estimated duration]'
                },
                {
                    label: 'Financial assumptions',
                    placeholder: '[Record currency, cost assumptions and exclusions]'
                }
            ],

            guidance:
                'Rate feasibility as High, Medium or Low. Consider integration complexity, available resources, data quality and implementation dependencies. Include training, maintenance, oversight and recurring costs. Do not treat productivity value as guaranteed cash savings.'
        },

        {
            title: '5. Risk assessment and essential safeguards',

            instruction:
                'Identify material risks and verify the safeguards required for the proposed implementation scope.',

            table: {
                headers: [
                    'ID',
                    'Identified risk',
                    'Severity',
                    'Required control',
                    'Owner'
                ],

                percentages: [13, 24, 15, 28, 20],

                editableColumns: [0, 1, 2, 3, 4],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[ID]',
                        '[Risk]',
                        '[Severity]',
                        '[Control]',
                        '[Owner]'
                    ]
                )
            },

            fields: [
                {
                    label: 'Privacy requirements',
                    placeholder: '[Record applicable privacy requirements]'
                },
                {
                    label: 'Security requirements',
                    placeholder: '[Record required security controls]'
                },
                {
                    label: 'Human oversight',
                    placeholder: '[Define review and approval responsibilities]'
                },
                {
                    label: 'Manual fallback capability',
                    placeholder: '[Describe alternative operating procedures]'
                },
                {
                    label: 'Unresolved critical risks',
                    placeholder: '[Identify unresolved risks or record none with evidence]'
                },
                {
                    label: 'Safeguard verification',
                    placeholder: '[Reference supporting readiness assessment evidence]'
                }
            ],

            guidance:
                'Use the Critical Safeguards section of the Business AI Readiness Assessment. Opportunities with unresolved critical risks or unverified essential safeguards must remain on hold. High business value does not override safeguard requirements.'
        },

        {
            title: '6. Opportunity prioritization matrix',

            instruction:
                'Compare opportunities using consistent evaluation criteria. Record supporting evidence for every rating.',

            table: {
                headers: [
                    'ID',
                    'Impact',
                    'Feasibility',
                    'Affordability',
                    'Score / 15'
                ],

                percentages: [12, 20, 23, 23, 22],

                editableColumns: [0, 1, 2, 3, 4],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[ID]',
                        '[1-5]',
                        '[1-5]',
                        '[1-5]',
                        '[Total]'
                    ]
                )
            },

            guidance:
                'Assign each criterion a rating from 1 to 5 using the scoring reference below. Add the three ratings manually. Do not calculate a total when evidence is insufficient to support any rating.'
        },

        {
            title: '7. Scoring reference',

            instruction:
                'Apply the following rating definitions consistently across all evaluated opportunities.',

            table: {
                headers: [
                    'Score',
                    'Business impact',
                    'Feasibility',
                    'Affordability'
                ],

                percentages: [10, 30, 30, 30],

                editableColumns: [],

                rows: [
                    [
                        '1',
                        'Minimal benefit',
                        'Major barriers',
                        'Substantially exceeds budget'
                    ],
                    [
                        '2',
                        'Limited benefit',
                        'Significant barriers',
                        'Exceeds available budget'
                    ],
                    [
                        '3',
                        'Moderate benefit',
                        'Manageable requirements',
                        'Within budget with trade-offs'
                    ],
                    [
                        '4',
                        'Substantial benefit',
                        'Mostly ready',
                        'Within available budget'
                    ],
                    [
                        '5',
                        'Very substantial benefit',
                        'Strong implementation readiness',
                        'Comfortably within budget'
                    ]
                ]
            },

            guidance:
                'Total score = Impact + Feasibility + Affordability. Scores range from 3 to 15. Suggested priorities: 3-6 Low, 7-11 Medium, and 12-15 High. These are illustrative planning thresholds, not independently validated industry benchmarks.'
        },

        {
            title: '8. Prioritization decision register',

            instruction:
                'Record the preliminary priority and safeguard status separately. Resolve critical risks before authorizing implementation.',

            table: {
                headers: [
                    'ID',
                    'Score',
                    'Priority',
                    'Safeguards',
                    'Next action'
                ],

                percentages: [13, 17, 20, 18, 32],

                editableColumns: [0, 1, 2, 3, 4],

                rows: Array.from(
                    { length: 5 },
                    () => [
                        '[ID]',
                        '[Total]',
                        '[Priority]',
                        '[Status]',
                        '[Action]'
                    ]
                )
            },

            guidance:
                'Record safeguard status as Verified, Not satisfied or Unverified. If essential safeguards are not satisfied or remain unverified, record the implementation decision as Hold. A high priority score is not deployment authorization.'
        },

        {
            title: '9. Management review and opportunity selection',

            instruction:
                'Review the evaluation evidence, financial requirements, dependencies and safeguards before selecting an opportunity for further planning.',

            table: {
                headers: [
                    'Review criterion',
                    'Assessment and evidence'
                ],

                percentages: [45, 55],

                editableColumns: [1],

                rows: [
                    [
                        'Opportunity supports business objectives',
                        '[Record assessment]'
                    ],
                    [
                        'Expected benefits are measurable',
                        '[Record assessment]'
                    ],
                    [
                        'Ratings are supported by evidence',
                        '[Record assessment]'
                    ],
                    [
                        'Implementation feasibility is understood',
                        '[Record assessment]'
                    ],
                    [
                        'Financial requirements are acceptable',
                        '[Record assessment]'
                    ],
                    [
                        'Essential safeguards have been verified',
                        '[Record assessment]'
                    ],
                    [
                        'Critical risks have been resolved',
                        '[Record assessment]'
                    ],
                    [
                        'Human oversight and fallback are defined',
                        '[Record assessment]'
                    ]
                ]
            },

            fields: [
                {
                    label: 'Selected opportunity ID',
                    placeholder: '[Enter selected opportunity ID]'
                },
                {
                    label: 'Management decision',
                    placeholder: '[Investigate / Pilot planning / Hold / Reject]'
                },
                {
                    label: 'Decision rationale',
                    placeholder: '[Explain the supporting evidence]'
                },
                {
                    label: 'Proposed budget',
                    placeholder: '[Amount and currency]'
                },
                {
                    label: 'Responsible owner',
                    placeholder: '[Enter responsible name or role]'
                },
                {
                    label: 'Outstanding conditions',
                    placeholder: '[Record required corrective actions]'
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
                'Selection for pilot planning does not authorize deployment. Implementation requires a separately approved scope, verified essential safeguards, appropriate testing and documented management authorization.'
        }

    ],

    closingNote:
    'Scoring thresholds and estimated benefits are illustrative, not guaranteed. This template does not constitute legal, financial, security or regulatory advice. AI implementation requires safeguards, validation, human oversight and authorization.'
};
