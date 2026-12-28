
const field = (label, placeholder) => ({
    label,
    placeholder
});

const blankRows = (count, values) =>
    Array.from({ length: count }, () => [...values]);

export const template = {

    id: '06-ai-performance-measurement-and-roi-evaluation',

    title: 'AI Performance Measurement and ROI Evaluation',

    filename: 'Profetix-AI-Performance-Measurement-and-ROI-Evaluation.docx',

    version: '2.0',

    description:
        'Measure AI implementation outcomes, evaluate productivity and financial performance, verify operational reliability and support evidence-based management decisions.',

    sections: [

        {
            title: '1. Business context and evaluation scope',

            instruction:
                'Identify the implemented AI workflow and establish the boundaries of the performance evaluation.',

            fields: [
                field('Business name', '[Enter business name]'),
                field('Business department', '[Enter department or function]'),
                field('Workflow name', '[Enter implemented workflow]'),
                field('Pilot identifier', '[Reference Template 05]'),
                field('Opportunity identifier', '[Reference Template 03]'),
                field('Selected AI tool', '[Reference Template 04]'),
                field('Implementation owner', '[Enter responsible name or role]'),
                field('Evaluation owner', '[Enter responsible name or role]'),
                field('Implementation date', '[YYYY-MM-DD]'),
                field('Baseline measurement period', '[Start and end dates]'),
                field('Evaluation period', '[Start and end dates]'),
                field('Reporting currency', '[Enter currency]'),
                field('Evaluation date', '[YYYY-MM-DD]'),
                field('Next review date', '[YYYY-MM-DD]')
            ]
        },

        {
            title: '2. Performance objectives and success criteria',

            instruction:
                'Reference the approved pilot objectives and establish measurable evaluation criteria.',

            fields: [
                field('Strategic business objective', '[Identify the relevant objective]'),
                field('Original business problem', '[Describe the problem addressed]'),
                field('Expected operational improvement', '[Describe expected improvement]'),
                field('Mandatory acceptance criteria', '[Record approved acceptance criteria]'),
                field('Measurement methodology', '[Describe how outcomes are measured]')
            ],

            table: {
                headers: [
                    'Performance indicator',
                    'Target',
                    'Measurement method',
                    'Owner'
                ],
                percentages: [30, 20, 30, 20],
                editableColumns: [0, 1, 2, 3],
                rows: blankRows(6, [
                    '[Indicator]',
                    '[Target]',
                    '[Method]',
                    '[Owner]'
                ])
            },

            guidance:
                'Do not retrospectively change success criteria to make implementation results appear more favorable. Document any approved changes separately.'
        },

        {
            title: '3. Baseline performance measurement',

            instruction:
                'Record the business process performance before AI implementation using reliable supporting evidence.',

            table: {
                headers: [
                    'Baseline indicator',
                    'Measured value',
                    'Evidence source'
                ],
                percentages: [40, 25, 35],
                editableColumns: [1, 2],
                rows: [
                    ['Average processing time', '[Value and unit]', '[Evidence]'],
                    ['Weekly transaction volume', '[Volume]', '[Evidence]'],
                    ['Weekly labor hours', '[Hours]', '[Evidence]'],
                    ['Error rate', '[Percentage]', '[Evidence]'],
                    ['Rework requirements', '[Value and unit]', '[Evidence]'],
                    ['Operating expenditure', '[Amount and period]', '[Evidence]'],
                    ['Customer service performance', '[Value and unit]', '[Evidence]'],
                    ['Output quality', '[Value and unit]', '[Evidence]']
                ]
            },

            fields: [
                field('Baseline data source', '[Identify measurement records]'),
                field('Baseline sample size', '[Enter observations or transactions]'),
                field('Baseline limitations', '[Describe data limitations]'),
                field('Baseline verification owner', '[Enter responsible name or role]')
            ],

            guidance:
                'Use comparable measurement periods, transaction types and operating conditions. Document material differences in workload, staffing or process complexity.'
        },

        {
            title: '4. Actual performance and measured outcomes',

            instruction:
                'Compare observed post-implementation performance against the documented baseline and approved targets.',

            table: {
                headers: [
                    'Indicator',
                    'Baseline',
                    'Target',
                    'Actual',
                    'Status'
                ],
                percentages: [28, 18, 18, 18, 18],
                editableColumns: [0, 1, 2, 3, 4],
                rows: blankRows(8, [
                    '[Indicator]',
                    '[Baseline]',
                    '[Target]',
                    '[Actual]',
                    '[Status]'
                ])
            },

            fields: [
                field('Actual measurement period', '[Start and end dates]'),
                field('Actual sample size', '[Enter observations or transactions]'),
                field('Supporting evidence', '[Reference performance records]'),
                field('Material operating changes', '[Describe changes or none]'),
                field('Measurement limitations', '[Record limitations]'),
                field('Attribution assessment', '[Assess whether changes are attributable to AI]')
            ],

            guidance:
                'Use Met, Partially met, Not met or Unverified. Do not attribute all observed improvements to AI when other business changes may have contributed.'
        },

        {
            title: '5. Productivity and time savings analysis',

            instruction:
                'Quantify time reclaimed through the AI-enabled workflow while accounting for additional review and correction activities.',

            fields: [
                field('Comparable weekly workload', '[Transactions or activities]'),
                field('Baseline time per activity', '[Minutes or hours]'),
                field('Current time per activity', '[Minutes or hours]'),
                field('Additional weekly oversight time', '[Hours not already included]'),
                field('Additional weekly rework time', '[Hours not already included]'),
                field('Net weekly hours reclaimed', '[Calculated hours]'),
                field('Annual operating weeks', '[Enter applicable weeks]'),
                field('Annual hours reclaimed', '[Calculated hours]'),
                field('Fully loaded hourly labor cost', '[Amount per hour]'),
                field('Annual productivity value', '[Calculated amount]'),
                field('Productive use of reclaimed time', '[Describe actual or planned use]')
            ],

            table: {
                headers: [
                    'Calculation',
                    'Method'
                ],
                percentages: [35, 65],
                editableColumns: [],
                rows: [
                    [
                        'Gross weekly hours reclaimed',
                        'Weekly workload multiplied by the difference between baseline and current time per activity, expressed in hours.'
                    ],
                    [
                        'Net weekly hours reclaimed',
                        'Gross weekly hours reclaimed minus additional oversight and rework hours not already included.'
                    ],
                    [
                        'Annual hours reclaimed',
                        'Net weekly hours reclaimed multiplied by applicable annual operating weeks.'
                    ],
                    [
                        'Annual productivity value',
                        'Annual hours reclaimed multiplied by the fully loaded hourly labor cost.'
                    ]
                ]
            },

            guidance:
                'Productivity value represents the estimated economic value of reclaimed capacity. It is not automatically a reduction in payroll or cash expenditure. Negative results must be retained.'
        },

        {
            title: '6. One-time implementation costs',

            instruction:
                'Record all attributable initial implementation costs, distinguishing cash expenditure from internal resource costs.',

            table: {
                headers: [
                    'Cost category',
                    'Cash cost',
                    'Internal cost',
                    'Evidence'
                ],
                percentages: [34, 20, 20, 26],
                editableColumns: [1, 2, 3],
                rows: [
                    ['Initial software acquisition', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Configuration and integration', '[Amount]', '[Amount]', '[Evidence]'],
                    ['External professional services', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Employee training', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Testing and validation', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Security and privacy preparation', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Process redesign', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Other implementation costs', '[Amount]', '[Amount]', '[Evidence]']
                ]
            },

            fields: [
                field('Total initial cash expenditure', '[Calculated amount]'),
                field('Total initial internal resource cost', '[Calculated amount]'),
                field('Total economic implementation cost', '[Calculated amount]'),
                field('Approved implementation budget', '[Amount]'),
                field('Budget variance', '[Actual cost minus comparable budget]'),
                field('Cost verification owner', '[Enter responsible name or role]')
            ],

            guidance:
                'Avoid counting the same expenditure as both a cash cost and an internal resource cost. Identify the cost basis used in subsequent calculations.'
        },

        {
            title: '7. Recurring operating costs',

            instruction:
                'Identify ongoing expenditure and internal resource requirements associated with operating the AI-enabled workflow.',

            table: {
                headers: [
                    'Recurring cost',
                    'Monthly cash',
                    'Monthly internal',
                    'Evidence'
                ],
                percentages: [34, 20, 20, 26],
                editableColumns: [1, 2, 3],
                rows: [
                    ['Software subscriptions', '[Amount]', '[Amount]', '[Evidence]'],
                    ['API and usage charges', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Infrastructure and hosting', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Maintenance and support', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Human oversight', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Quality assurance', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Security and compliance activities', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Continuing employee training', '[Amount]', '[Amount]', '[Evidence]'],
                    ['Other recurring costs', '[Amount]', '[Amount]', '[Evidence]']
                ]
            },

            fields: [
                field('Total monthly cash expenditure', '[Calculated amount]'),
                field('Total monthly internal resource cost', '[Calculated amount]'),
                field('Total monthly economic operating cost', '[Calculated amount]'),
                field('Projected annual cash operating cost', '[Calculated amount]'),
                field('Projected annual economic operating cost', '[Calculated amount]'),
                field('Cost variability and usage assumptions', '[Describe assumptions]')
            ],

            guidance:
                'Use representative operating costs and account for variable usage charges. Do not deduct oversight or rework costs again in economic ROI if those costs are already reflected in net productivity value.'
        },

        {
            title: '8. Financial benefits and value realization',

            instruction:
                'Distinguish verified financial benefits from estimated productivity value and unverified opportunities.',

            table: {
                headers: [
                    'Benefit category',
                    'Annual value',
                    'Evidence status',
                    'Evidence source'
                ],
                percentages: [34, 20, 20, 26],
                editableColumns: [1, 2, 3],
                rows: [
                    ['Realized cash expenditure reductions', '[Amount]', '[Status]', '[Evidence]'],
                    ['Incremental contribution from sales', '[Amount]', '[Status]', '[Evidence]'],
                    ['Reclaimed productive capacity', '[Amount]', '[Status]', '[Evidence]'],
                    ['Avoided future expenditure', '[Amount]', '[Status]', '[Evidence]'],
                    ['Other measurable benefits', '[Amount]', '[Status]', '[Evidence]']
                ]
            },

            fields: [
                field('Verified annual cash benefits', '[Calculated amount]'),
                field('Additional non-overlapping economic benefits', '[Calculated amount]'),
                field('Total annual economic benefits', '[Calculated amount]'),
                field('Unverified potential benefits', '[Record separately]'),
                field('Benefit attribution method', '[Describe attribution]'),
                field('Double-counting review', '[Explain how overlap was excluded]'),
                field('Financial verification owner', '[Enter responsible name or role]')
            ],

            guidance:
                'Use incremental contribution after attributable variable costs rather than gross sales revenue. Exclude overlapping benefits, unsupported projections and unrealized cost avoidance from verified cash benefits.'
        },

        {
            title: '9. Return on investment and payback evaluation',

            instruction:
                'Evaluate financial performance using consistent benefit and cost definitions over the same measurement horizon.',

            table: {
                headers: [
                    'Financial measure',
                    'Calculation method'
                ],
                percentages: [35, 65],
                editableColumns: [],
                rows: [
                    [
                        'First-year cash cost',
                        'Initial cash expenditure plus cash operating expenditure during the first year.'
                    ],
                    [
                        'First-year net cash benefit',
                        'First-year cash benefits minus first-year cash cost.'
                    ],
                    [
                        'First-year cash ROI',
                        'First-year net cash benefit divided by first-year cash cost, multiplied by 100.'
                    ],
                    [
                        'First-year economic cost',
                        'Initial economic implementation cost plus non-overlapping economic operating costs during the first year.'
                    ],
                    [
                        'First-year net economic value',
                        'First-year economic benefits minus first-year economic cost.'
                    ],
                    [
                        'First-year economic ROI',
                        'First-year net economic value divided by first-year economic cost, multiplied by 100.'
                    ],
                    [
                        'Monthly net cash benefit',
                        'Representative monthly cash benefits minus monthly cash operating expenditure.'
                    ],
                    [
                        'Simple cash payback period',
                        'Initial cash expenditure divided by positive monthly net cash benefit, expressed in months.'
                    ]
                ]
            },

            fields: [
                field('First-year cash benefits', '[Amount]'),
                field('First-year cash cost', '[Amount]'),
                field('First-year net cash benefit', '[Amount]'),
                field('First-year cash ROI', '[Percentage or not applicable]'),
                field('First-year economic benefits', '[Amount]'),
                field('First-year economic cost', '[Amount]'),
                field('First-year net economic value', '[Amount]'),
                field('First-year economic ROI', '[Percentage or not applicable]'),
                field('Monthly net cash benefit', '[Amount]'),
                field('Simple cash payback period', '[Months or not achieved]'),
                field('Calculation evidence status', '[Measured / Projected / Unverified]'),
                field('Financial assumptions and limitations', '[Record assumptions]')
            ],

            guidance:
                'ROI is undefined when the relevant cost denominator is zero. Payback is not achieved under constant assumptions when net monthly cash benefit is nonpositive and an initial cash investment remains unrecovered. Simple payback assumes reasonably stable monthly benefits and costs. Use cumulative cash flows for materially uneven periods. These calculations exclude the time value of money, financing and tax effects unless separately modeled.'
        },

        {
            title: '10. Output quality and operational reliability',

            instruction:
                'Evaluate whether the AI-enabled workflow continues to meet approved quality and reliability requirements.',

            table: {
                headers: [
                    'Quality indicator',
                    'Target',
                    'Actual',
                    'Evidence'
                ],
                percentages: [40, 18, 18, 24],
                editableColumns: [1, 2, 3],
                rows: [
                    ['Output accuracy', '[Target]', '[Actual]', '[Evidence]'],
                    ['Output completeness', '[Target]', '[Actual]', '[Evidence]'],
                    ['Error frequency', '[Target]', '[Actual]', '[Evidence]'],
                    ['Rework frequency', '[Target]', '[Actual]', '[Evidence]'],
                    ['Human intervention rate', '[Target]', '[Actual]', '[Evidence]'],
                    ['Service availability', '[Target]', '[Actual]', '[Evidence]'],
                    ['Exception handling effectiveness', '[Target]', '[Actual]', '[Evidence]'],
                    ['Customer satisfaction', '[Target]', '[Actual]', '[Evidence]']
                ]
            },

            fields: [
                field('Quality assessment method', '[Describe testing methodology]'),
                field('Observed failure patterns', '[Describe recurring issues]'),
                field('Operational interruptions', '[Record interruptions or none]'),
                field('Acceptance criteria assessment', '[Met / Not met / Unverified]'),
                field('Required quality improvements', '[Describe corrective actions]')
            ],

            guidance:
                'Financial improvements do not compensate for unacceptable output quality, unresolved critical risks or failure to meet mandatory operational requirements.'
        },

        {
            title: '11. Continued safeguards and risk verification',

            instruction:
                'Verify that essential safeguards remain effective for the current authorized operating scope.',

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
                field('Outstanding critical risks', '[Describe unresolved risks or none]'),
                field('Reported incidents', '[Reference incident records or none]'),
                field('Changes to operating scope', '[Describe changes or none]'),
                field('Required corrective actions', '[Identify corrective actions]'),
                field('Safeguard verification owner', '[Enter responsible name or role]'),
                field('Safeguard verification date', '[YYYY-MM-DD]')
            ],

            guidance:
                'Use Satisfied, Not satisfied or Unverified. Suspend affected operational use when essential safeguards are unsatisfied or unverified, or critical risks remain unresolved. Resume only after appropriate corrective action, verification and authorization.'
        },

        {
            title: '12. Continuous improvement and corrective actions',

            instruction:
                'Record performance deficiencies, operational improvements and corrective actions supported by evaluation evidence.',

            table: {
                headers: [
                    'Issue or improvement',
                    'Required action',
                    'Owner',
                    'Due date',
                    'Status'
                ],
                percentages: [27, 28, 15, 15, 15],
                editableColumns: [0, 1, 2, 3, 4],
                rows: blankRows(6, [
                    '[Issue]',
                    '[Action]',
                    '[Owner]',
                    '[Date]',
                    '[Status]'
                ])
            },

            fields: [
                field('Highest-priority improvement', '[Identify priority]'),
                field('Required resources', '[Describe resources]'),
                field('Expected improvement outcome', '[Describe measurable outcome]'),
                field('Verification method', '[Describe verification]'),
                field('Improvement review date', '[YYYY-MM-DD]')
            ],

            guidance:
                'Prioritize critical risk remediation and mandatory quality requirements before pursuing additional financial or productivity improvements.'
        },

        {
            title: '13. Expansion and scalability assessment',

            instruction:
                'Evaluate whether verified performance supports consideration of broader AI adoption.',

            table: {
                headers: [
                    'Expansion criterion',
                    'Assessment and evidence'
                ],
                percentages: [50, 50],
                editableColumns: [1],
                rows: [
                    ['Existing workflow performance is acceptable', '[Record assessment]'],
                    ['Financial value is supported by evidence', '[Record assessment]'],
                    ['Essential safeguards remain effective', '[Record assessment]'],
                    ['Critical risks have been resolved', '[Record assessment]'],
                    ['Additional operating costs are understood', '[Record assessment]'],
                    ['Technical capacity supports expansion', '[Record assessment]'],
                    ['Employee capability supports expansion', '[Record assessment]'],
                    ['Human oversight can be maintained', '[Record assessment]'],
                    ['Fallback arrangements remain appropriate', '[Record assessment]']
                ]
            },

            fields: [
                field('Proposed expansion opportunity', '[Describe opportunity]'),
                field('Proposed additional scope', '[Describe proposed scope]'),
                field('Estimated additional investment', '[Amount and currency]'),
                field('Estimated recurring costs', '[Amount and period]'),
                field('Expected incremental benefits', '[Describe estimated benefits]'),
                field('Additional risks and dependencies', '[Describe risks and dependencies]'),
                field('Required reassessment and testing', '[Describe requirements]'),
                field('Expansion recommendation', '[Investigate / Defer / Reject]')
            ],

            guidance:
                'Successful implementation within one workflow does not establish suitability for other workflows. Expansion requires a separate evaluation, appropriate safeguards, testing and documented authorization.'
        },

        {
            title: '14. Final management review and decision',

            instruction:
                'Review the complete performance evaluation before deciding whether to maintain, revise, suspend, discontinue or consider expansion.',

            table: {
                headers: [
                    'Management review criterion',
                    'Assessment and evidence'
                ],
                percentages: [50, 50],
                editableColumns: [1],
                rows: [
                    ['Performance objectives have been evaluated', '[Record assessment]'],
                    ['Baseline and actual measurements are comparable', '[Record assessment]'],
                    ['Productivity improvements are supported by evidence', '[Record assessment]'],
                    ['Cash benefits and economic value are distinguished', '[Record assessment]'],
                    ['Implementation and operating costs are complete', '[Record assessment]'],
                    ['Financial calculations have been reviewed', '[Record assessment]'],
                    ['Output quality meets mandatory requirements', '[Record assessment]'],
                    ['Essential safeguards remain effective', '[Record assessment]'],
                    ['Critical risks have been resolved', '[Record assessment]'],
                    ['Remaining limitations are understood', '[Record assessment]'],
                    ['Proposed next steps are supported by evidence', '[Record assessment]']
                ]
            },

            fields: [
                field('Management decision', '[Maintain / Revise / Expansion planning / Suspend / Discontinue]'),
                field('Decision rationale', '[Explain supporting evidence]'),
                field('Approved next steps', '[Describe authorized actions]'),
                field('Approved operating limits', '[Record applicable limits]'),
                field('Outstanding conditions', '[Record corrective actions or none]'),
                field('Responsible owner', '[Enter responsible name or role]'),
                field('Reviewed by', '[Enter authorized name and role]'),
                field('Decision date', '[YYYY-MM-DD]'),
                field('Next management review', '[YYYY-MM-DD]')
            ],

            guidance:
                'Do not authorize continued affected operations solely on the basis of favorable financial results when essential safeguards remain unsatisfied or unverified, critical risks remain unresolved or mandatory quality requirements have not been met. Expansion planning does not authorize broader deployment.'
        }

    ],

    closingNote:
        'This template supports structured performance measurement and informed business decision-making. Financial calculations and projected benefits are illustrative and do not guarantee outcomes. This document does not constitute professional financial, accounting, legal, security or regulatory advice. Continued operation and expansion require appropriate safeguards, validation, human oversight and documented authorization.'

};
