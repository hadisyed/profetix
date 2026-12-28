
export const template = {
    id: '04-ai-tool-evaluation-and-selection',

    title: 'AI Tool Evaluation and Selection',

    filename: 'Profetix-AI-Tool-Evaluation-and-Selection.docx',

    version: '2.0',

    description:
        'Evaluate and select AI tools based on business requirements, functional suitability, technical compatibility, financial value, operational reliability and essential safeguards.',

    sections: [
        {
            title: '1. Business context and evaluation requirements',

            instruction:
                'Establish the business requirements and operating boundaries before evaluating AI tools.',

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
                    label: 'Selected opportunity ID',
                    placeholder: '[Reference the prioritized AI opportunity]'
                },
                {
                    label: 'Business objective',
                    placeholder: '[Describe the measurable business objective]'
                },
                {
                    label: 'Target business process',
                    placeholder: '[Identify the process to be improved]'
                },
                {
                    label: 'Required capabilities',
                    placeholder: '[Describe essential tool capabilities]'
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
            title: '2. Candidate AI tool register',

            instruction:
                'Identify candidate tools and maintain consistent identifiers throughout the evaluation.',

            table: {
                headers: [
                    'Tool ID',
                    'Tool name',
                    'Provider',
                    'Intended use'
                ],

                percentages: [12, 28, 25, 35],

                editableColumns: [0, 1, 2, 3],

                rows: Array.from(
                    { length: 5 },
                    (_, index) => [
                        `T-0${index + 1}`,
                        '[Tool name]',
                        '[Provider]',
                        '[Business use]'
                    ]
                )
            },

            fields: [
                {
                    label: 'Information sources',
                    placeholder: '[Record official documentation and references]'
                },
                {
                    label: 'Information verification date',
                    placeholder: '[YYYY-MM-DD]'
                },
                {
                    label: 'Evaluation limitations',
                    placeholder: '[Identify unavailable or unverified information]'
                }
            ],

            guidance:
                'Verify the current product version, pricing plan, contractual terms and available features. Do not assume that vendor marketing claims represent validated capabilities.'
        },

        {
            title: '3. Functional suitability',

            instruction:
                'Evaluate each candidate against the actual business requirements. Duplicate this section for additional candidate tools where necessary.',

            fields: [
                {
                    label: 'Candidate tool ID',
                    placeholder: '[Enter tool ID]'
                },
                {
                    label: 'Primary business use case',
                    placeholder: '[Describe intended application]'
                },
                {
                    label: 'Required outputs',
                    placeholder: '[Define expected outputs and quality]'
                }
            ],

            table: {
                headers: [
                    'Evaluation criterion',
                    'Assessment',
                    'Evidence or limitation'
                ],

                percentages: [40, 20, 40],

                editableColumns: [1, 2],

                rows: [
                    [
                        'Required business functionality',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Output quality and accuracy',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Ease of use',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Customization capabilities',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Accessibility requirements',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Human review capabilities',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Handling of exceptions',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Support for required workflows',
                        '[Assessment]',
                        '[Evidence]'
                    ]
                ]
            },

            guidance:
                'Use Meets, Partially meets, Does not meet or Unverified. A tool should not be considered suitable solely because it performs well in a demonstration.'
        },

        {
            title: '4. Technical compatibility and integration',

            instruction:
                'Assess compatibility with existing business systems, infrastructure and technical resources.',

            fields: [
                {
                    label: 'Candidate tool ID',
                    placeholder: '[Enter tool ID]'
                },
                {
                    label: 'Existing business systems',
                    placeholder: '[Identify relevant systems]'
                },
                {
                    label: 'Required integrations',
                    placeholder: '[Describe integration requirements]'
                },
                {
                    label: 'Deployment requirements',
                    placeholder: '[Cloud / Local / Hybrid / Other]'
                },
                {
                    label: 'Authentication requirements',
                    placeholder: '[Describe identity and access requirements]'
                },
                {
                    label: 'Technical dependencies',
                    placeholder: '[Identify required services or components]'
                },
                {
                    label: 'Data import and export',
                    placeholder: '[Describe supported formats and limitations]'
                },
                {
                    label: 'Technical implementation owner',
                    placeholder: '[Enter responsible name or role]'
                }
            ],

            table: {
                headers: [
                    'Technical requirement',
                    'Assessment',
                    'Required action'
                ],

                percentages: [40, 25, 35],

                editableColumns: [1, 2],

                rows: [
                    [
                        'System compatibility',
                        '[Assessment]',
                        '[Action]'
                    ],
                    [
                        'Integration availability',
                        '[Assessment]',
                        '[Action]'
                    ],
                    [
                        'Performance and capacity',
                        '[Assessment]',
                        '[Action]'
                    ],
                    [
                        'Access management',
                        '[Assessment]',
                        '[Action]'
                    ],
                    [
                        'Data portability',
                        '[Assessment]',
                        '[Action]'
                    ],
                    [
                        'Maintenance requirements',
                        '[Assessment]',
                        '[Action]'
                    ],
                    [
                        'Manual fallback capability',
                        '[Assessment]',
                        '[Action]'
                    ]
                ]
            }
        },

        {
            title: '5. Financial evaluation and ownership costs',

            instruction:
                'Estimate the complete cost of acquiring, implementing, operating and eventually replacing the candidate tool.',

            fields: [
                {
                    label: 'Candidate tool ID',
                    placeholder: '[Enter tool ID]'
                },
                {
                    label: 'Pricing plan',
                    placeholder: '[Identify evaluated subscription or licence]'
                },
                {
                    label: 'Currency',
                    placeholder: '[Enter currency]'
                },
                {
                    label: 'Evaluation period',
                    placeholder: '[Enter number of months]'
                },
                {
                    label: 'Expected usage volume',
                    placeholder: '[Enter estimated users or usage]'
                }
            ],

            table: {
                headers: [
                    'Cost category',
                    'One-time cost',
                    'Monthly cost'
                ],

                percentages: [50, 25, 25],

                editableColumns: [1, 2],

                rows: [
                    [
                        'Licence or subscription',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Implementation and configuration',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Integration and development',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Employee training',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Usage and consumption charges',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Support and maintenance',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Security and compliance',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Other applicable costs',
                        '[Amount]',
                        '[Amount]'
                    ],
                    [
                        'Total estimated costs',
                        '[Total]',
                        '[Total]'
                    ]
                ]
            },

            guidance:
                'Calculate estimated ownership cost as total one-time costs plus monthly recurring costs multiplied by the evaluation period, plus additional applicable non-monthly costs. Include usage variability, taxes where applicable and potential migration or termination expenses. Avoid double-counting costs.',

            fields: [
                {
                    label: 'Candidate tool ID',
                    placeholder: '[Enter tool ID]'
                },
                {
                    label: 'Pricing plan',
                    placeholder: '[Identify evaluated subscription or licence]'
                },
                {
                    label: 'Currency',
                    placeholder: '[Enter currency]'
                },
                {
                    label: 'Evaluation period',
                    placeholder: '[Enter number of months]'
                },
                {
                    label: 'Expected usage volume',
                    placeholder: '[Enter estimated users or usage]'
                },
                {
                    label: 'Additional non-monthly costs',
                    placeholder: '[Record applicable additional costs]'
                },
                {
                    label: 'Estimated ownership cost',
                    placeholder: '[Enter calculated total]'
                },
                {
                    label: 'Expected measurable benefit',
                    placeholder: '[Record estimated benefit and assumptions]'
                },
                {
                    label: 'Budget assessment',
                    placeholder: '[Within budget / Exceeds budget / Unverified]'
                },
                {
                    label: 'Financial evidence',
                    placeholder: '[Reference pricing and cost estimates]'
                }
            ]
        },

        {
            title: '6. Privacy, security and essential safeguards',

            instruction:
                'Evaluate the safeguards applicable to the intended use before approving any implementation.',

            fields: [
                {
                    label: 'Candidate tool ID',
                    placeholder: '[Enter tool ID]'
                },
                {
                    label: 'Proposed data categories',
                    placeholder: '[Identify information to be processed]'
                },
                {
                    label: 'Applicable requirements',
                    placeholder: '[Record legal, contractual and internal requirements]'
                },
                {
                    label: 'Security review owner',
                    placeholder: '[Enter responsible name or role]'
                }
            ],

            table: {
                headers: [
                    'Essential safeguard',
                    'Status',
                    'Supporting evidence'
                ],

                percentages: [45, 20, 35],

                editableColumns: [1, 2],

                rows: [
                    [
                        'Authorized tool and intended use',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Appropriate information handling',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Required privacy protections',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Appropriate security controls',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Authorized system access',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Human oversight and approval',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Incident response arrangements',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Manual fallback capability',
                        '[Status]',
                        '[Evidence]'
                    ],
                    [
                        'Applicable legal and contractual requirements',
                        '[Status]',
                        '[Evidence]'
                    ]
                ]
            },

            guidance:
                'Record Satisfied, Not satisfied or Unverified. Essential safeguards must be supported by sufficient evidence. Unresolved critical risks or unverified essential safeguards prevent deployment authorization. A high comparative score cannot override these requirements.'
        },

        {
            title: '7. Vendor reliability and operational sustainability',

            instruction:
                'Evaluate the ability of the provider and product to support reliable business operations over time.',

            fields: [
                {
                    label: 'Candidate tool ID',
                    placeholder: '[Enter tool ID]'
                },
                {
                    label: 'Provider and product version',
                    placeholder: '[Identify evaluated provider and product]'
                },
                {
                    label: 'Contractual commitments',
                    placeholder: '[Record applicable service commitments]'
                }
            ],

            table: {
                headers: [
                    'Evaluation criterion',
                    'Assessment',
                    'Evidence or limitation'
                ],

                percentages: [40, 25, 35],

                editableColumns: [1, 2],

                rows: [
                    [
                        'Product documentation',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Support availability',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Service reliability',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Incident communication',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Product maintenance and updates',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Pricing and contractual transparency',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Data export and migration',
                        '[Assessment]',
                        '[Evidence]'
                    ],
                    [
                        'Vendor dependency and exit arrangements',
                        '[Assessment]',
                        '[Evidence]'
                    ]
                ]
            },

            guidance:
                'Record verified commitments separately from assumptions. Identify how business operations would continue if the provider changed pricing, discontinued functionality or became unavailable.'
        },

        {
            title: '8. Testing and validation',

            instruction:
                'Define and document controlled tests using authorized, appropriate test information before making a selection decision.',

            fields: [
                {
                    label: 'Candidate tool ID',
                    placeholder: '[Enter tool ID]'
                },
                {
                    label: 'Authorized testing scope',
                    placeholder: '[Define permitted testing activities]'
                },
                {
                    label: 'Test information',
                    placeholder: '[Identify approved or synthetic test data]'
                },
                {
                    label: 'Testing owner',
                    placeholder: '[Enter responsible name or role]'
                },
                {
                    label: 'Testing authorization',
                    placeholder: '[Record authorization reference]'
                },
                {
                    label: 'Testing date',
                    placeholder: '[YYYY-MM-DD]'
                }
            ],

            table: {
                headers: [
                    'Test case',
                    'Acceptance criterion',
                    'Actual result',
                    'Status'
                ],

                percentages: [25, 30, 30, 15],

                editableColumns: [0, 1, 2, 3],

                rows: Array.from(
                    { length: 6 },
                    () => [
                        '[Test]',
                        '[Criterion]',
                        '[Result]',
                        '[Status]'
                    ]
                )
            },

            guidance:
                'Use Pass, Fail or Not tested. Include normal operations, inaccurate outputs, exception handling, human review and fallback scenarios. Testing authorization does not constitute production deployment approval.'
        },

        {
            title: '9. Comparative evaluation and scoring',

            instruction:
                'Compare candidates using consistent, evidence-supported ratings. Evaluate safeguards separately from comparative scores.',

            table: {
                headers: [
                    'Evaluation dimension',
                    'Maximum score',
                    'Rating basis'
                ],

                percentages: [40, 20, 40],

                editableColumns: [],

                rows: [
                    [
                        'Functional suitability',
                        '5',
                        'Alignment with business requirements'
                    ],
                    [
                        'Technical compatibility',
                        '5',
                        'Integration and operational feasibility'
                    ],
                    [
                        'Financial suitability',
                        '5',
                        'Ownership costs and budget alignment'
                    ],
                    [
                        'Vendor reliability',
                        '5',
                        'Support and operational sustainability'
                    ],
                    [
                        'Testing and validation',
                        '5',
                        'Evidence of acceptable performance'
                    ],
                    [
                        'Maximum total',
                        '25',
                        'Sum of five dimension ratings'
                    ]
                ]
            },

            guidance:
                'Use the scoring reference below. Assign ratings only where sufficient evaluation evidence exists.'
        },

        {
            title: '10. Scoring reference',

            instruction:
                'Apply the same scoring definitions to every candidate.',

            table: {
                headers: [
                    'Score',
                    'Interpretation'
                ],

                percentages: [15, 85],

                editableColumns: [],

                rows: [
                    [
                        '0',
                        'Verified evidence demonstrates that the requirement is not met.'
                    ],
                    [
                        '1',
                        'Major deficiencies exist with limited suitability.'
                    ],
                    [
                        '2',
                        'Some requirements are met, but significant improvements are necessary.'
                    ],
                    [
                        '3',
                        'Core requirements are met with manageable limitations.'
                    ],
                    [
                        '4',
                        'Requirements are substantially met with minor limitations.'
                    ],
                    [
                        '5',
                        'Requirements are fully met and supported by sufficient evidence.'
                    ],
                    [
                        'Unverified',
                        'Insufficient evidence exists to assign a defensible rating.'
                    ]
                ]
            },

            guidance:
                'Do not convert missing evidence into a numeric score. A candidate with any unverified dimension remains incomplete and must not receive a final comparative classification.'
        },

        {
            title: '11. Candidate comparison and selection register',

            instruction:
                'Record the comparative results for each candidate using the established scoring reference.',

            table: {
                headers: [
                    'Tool ID',
                    'Function',
                    'Technical',
                    'Financial',
                    'Vendor',
                    'Testing',
                    'Total'
                ],

                percentages: [13, 15, 15, 15, 14, 14, 14],

                editableColumns: [0, 1, 2, 3, 4, 5, 6],

                rows: Array.from(
                    { length: 5 },
                    (_, index) => [
                        `T-0${index + 1}`,
                        '[0-5]',
                        '[0-5]',
                        '[0-5]',
                        '[0-5]',
                        '[0-5]',
                        '[0-25]'
                    ]
                )
            },

            guidance:
                'Calculate the total manually only when all five ratings are supported by sufficient evidence. The maximum possible score is 25. Comparative scores do not constitute deployment approval.'
        },

        {
            title: '12. Comparative score interpretation',

            instruction:
                'Use these illustrative thresholds to support comparative decision-making.',

            table: {
                headers: [
                    'Total score',
                    'Interpretation'
                ],

                percentages: [25, 75],

                editableColumns: [],

                rows: [
                    [
                        '0-5',
                        'Very limited suitability'
                    ],
                    [
                        '6-10',
                        'Limited suitability'
                    ],
                    [
                        '11-15',
                        'Moderate suitability'
                    ],
                    [
                        '16-20',
                        'Strong suitability'
                    ],
                    [
                        '21-25',
                        'Very strong suitability'
                    ],
                    [
                        'Incomplete',
                        'Additional evaluation evidence required'
                    ]
                ]
            },

            guidance:
                'These thresholds are illustrative rather than independently validated benchmarks. Essential business requirements, financial constraints and unresolved risks may override comparative rankings.'
        },

        {
            title: '13. Candidate decision register',

            instruction:
                'Document the safeguard status and recommended next action for each candidate.',

            table: {
                headers: [
                    'Tool ID',
                    'Safeguard status',
                    'Recommendation',
                    'Outstanding action'
                ],

                percentages: [12, 28, 25, 35],

                editableColumns: [0, 1, 2, 3],

                rows: Array.from(
                    { length: 5 },
                    (_, index) => [
                        `T-0${index + 1}`,
                        '[Status]',
                        '[Decision]',
                        '[Action]'
                    ]
                )
            },

            guidance:
                'Use Investigate, Select for pilot planning, Hold or Reject. Record unresolved requirements and corrective actions. Candidates with unresolved critical risks or unverified essential safeguards must not proceed to deployment.'
        },

        {
            title: '14. Management review and selection approval',

            instruction:
                'Review the complete evaluation evidence before authorizing further planning.',

            table: {
                headers: [
                    'Review criterion',
                    'Assessment and evidence'
                ],

                percentages: [55, 45],

                editableColumns: [1],

                rows: [
                    [
                        'Business requirements are adequately addressed',
                        '[Record assessment]'
                    ],
                    [
                        'Technical compatibility is established',
                        '[Record assessment]'
                    ],
                    [
                        'Ownership costs are acceptable',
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
                        'Testing evidence supports the selection',
                        '[Record assessment]'
                    ],
                    [
                        'Human oversight and fallback are defined',
                        '[Record assessment]'
                    ],
                    [
                        'Vendor dependencies and exit arrangements are understood',
                        '[Record assessment]'
                    ]
                ]
            },

            fields: [
                {
                    label: 'Selected tool ID',
                    placeholder: '[Enter selected tool ID]'
                },
                {
                    label: 'Selected provider and pricing plan',
                    placeholder: '[Identify provider and plan]'
                },
                {
                    label: 'Management decision',
                    placeholder: '[Investigate / Pilot planning / Hold / Reject]'
                },
                {
                    label: 'Decision rationale',
                    placeholder: '[Explain supporting evidence]'
                },
                {
                    label: 'Proposed financial commitment',
                    placeholder: '[Amount and currency]'
                },
                {
                    label: 'Outstanding conditions',
                    placeholder: '[Record required actions]'
                },
                {
                    label: 'Responsible implementation owner',
                    placeholder: '[Enter responsible name or role]'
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
                    label: 'Next management review',
                    placeholder: '[YYYY-MM-DD]'
                }
            ],

            guidance:
                'Selection approval does not independently authorize expenditure or deployment. Implementation requires separately approved scope, verified safeguards, appropriate testing and documented management authorization.'
        }
    ],

    closingNote:
        'This template supports informed business decisions. Ratings and estimated benefits are illustrative. It does not constitute professional legal, financial, security or regulatory advice. Implementation requires appropriate safeguards and authorization.'
};
