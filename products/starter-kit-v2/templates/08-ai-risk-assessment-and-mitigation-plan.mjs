const field = (label, placeholder) => ({
  label,
  placeholder
});

const blankRows = (count, values) =>
  Array.from({ length: count }, () => [...values]);

export const template = {
  id: '08-ai-risk-assessment-and-mitigation-plan',

  title: 'AI Risk Assessment and Mitigation Plan',

  filename:
    'Profetix-AI-Risk-Assessment-and-Mitigation-Plan.docx',

  version: '2.0',

  description:
    'Identify, evaluate, mitigate and monitor risks associated with artificial intelligence adoption. Establish a structured risk assessment methodology, document control effectiveness, assign accountability and support evidence-based management decisions.',

  sections: [

    // SECTION 01

    {
      title: '1. Business and assessment identification',

      instruction:
        'Identify the organization, assessment owner and AI implementation being evaluated.',

      fields: [
        field(
          'Business name',
          '[Enter business name]'
        ),
        field(
          'Industry',
          '[Enter industry or business sector]'
        ),
        field(
          'Assessment reference',
          '[Enter unique assessment identifier]'
        ),
        field(
          'Assessment version',
          '[Enter version number]'
        ),
        field(
          'AI initiative',
          '[Identify the AI initiative or implementation]'
        ),
        field(
          'Opportunity reference',
          '[Reference the AI opportunity assessment]'
        ),
        field(
          'AI tool reference',
          '[Reference the AI tool evaluation]'
        ),
        field(
          'Pilot reference',
          '[Reference the AI pilot implementation plan]'
        ),
        field(
          'Governance policy reference',
          '[Reference the applicable AI governance policy]'
        ),
        field(
          'Assessment owner',
          '[Identify responsible person]'
        ),
        field(
          'Executive sponsor',
          '[Identify management representative]'
        ),
        field(
          'Assessment date',
          '[Enter assessment date]'
        ),
        field(
          'Next scheduled review',
          '[Enter review date]'
        )
      ],

      guidance:
        'Maintain consistent reference identifiers across related Profetix templates to support traceability and management review.'
    },

    // SECTION 02

    {
      title: '2. Assessment objectives and scope',

      instruction:
        'Define the purpose, boundaries and operating context of the risk assessment.',

      fields: [
        field(
          'Assessment objective',
          '[Describe the purpose of the assessment]'
        ),
        field(
          'Business processes assessed',
          '[Identify relevant workflows and activities]'
        ),
        field(
          'AI systems assessed',
          '[Identify tools, models and integrations]'
        ),
        field(
          'Implementation stage',
          '[Planning / Pilot / Production / Expansion]'
        ),
        field(
          'Information categories',
          '[Identify information processed by the systems]'
        ),
        field(
          'Affected stakeholders',
          '[Identify employees, customers and other affected parties]'
        ),
        field(
          'System dependencies',
          '[Identify technical and operational dependencies]'
        ),
        field(
          'Assessment time horizon',
          '[Define the period over which likelihood is assessed]'
        ),
        field(
          'Applicable obligations',
          '[Identify relevant legal and contractual requirements]'
        ),
        field(
          'Scope exclusions',
          '[Document exclusions and their justification]'
        ),
        field(
          'Assessment assumptions',
          '[Document assumptions and uncertainties]'
        ),
        field(
          'Evidence limitations',
          '[Identify unavailable or incomplete evidence]'
        )
      ],

      guidance:
        'Use a consistent assessment scope and time horizon. Missing information must be recorded as uncertainty rather than assumed to indicate low risk.'
    },

    // SECTION 03

    {
      title: '3. Risk management responsibilities',

      instruction:
        'Assign responsibility for identifying, evaluating, mitigating and accepting risks.',

      table: {
        headers: [
          'Risk management role',
          'Assigned person',
          'Responsibilities'
        ],

        percentages: [30, 25, 45],

        editableColumns: [1, 2],

        rows: [
          [
            'Executive sponsor',
            '[Name or position]',
            '[Strategic oversight and authorization]'
          ],
          [
            'Assessment owner',
            '[Name or position]',
            '[Coordinate and maintain the assessment]'
          ],
          [
            'Business process owner',
            '[Name or position]',
            '[Evaluate operational consequences]'
          ],
          [
            'Technology owner',
            '[Name or position]',
            '[Evaluate technical risks and controls]'
          ],
          [
            'Privacy representative',
            '[Name or position]',
            '[Evaluate information handling risks]'
          ],
          [
            'Security representative',
            '[Name or position]',
            '[Evaluate security risks and safeguards]'
          ],
          [
            'Risk owner',
            '[Name or position]',
            '[Monitor and manage assigned risks]'
          ],
          [
            'Risk acceptance authority',
            '[Name or position]',
            '[Review and authorize eligible residual risks]'
          ]
        ]
      },

      fields: [
        field(
          'Escalation authority',
          '[Identify the responsible escalation authority]'
        ),
        field(
          'Independent review requirements',
          '[Define when additional independent review is required]'
        ),
        field(
          'Responsibility delegation',
          '[Describe permitted delegation arrangements]'
        )
      ],

      guidance:
        'Risk ownership, control implementation and risk acceptance are distinct responsibilities. Use independent review where proportionate to the risk and available resources.'
    },

    // SECTION 04

    {
      title: '4. Risk classification framework',

      instruction:
        'Consider each risk category and identify its relevance to the proposed AI implementation.',

      table: {
        headers: [
          'Risk category',
          'Example exposure',
          'Business applicability'
        ],

        percentages: [25, 45, 30],

        editableColumns: [2],

        rows: [
          [
            'Strategic',
            'Misalignment with business objectives or excessive dependency on AI.',
            '[Applicability]'
          ],
          [
            'Operational',
            'Workflow disruption, processing errors or inadequate fallback arrangements.',
            '[Applicability]'
          ],
          [
            'Financial',
            'Unexpected expenditure, weak returns or unauthorized commitments.',
            '[Applicability]'
          ],
          [
            'Technical',
            'Unreliable outputs, integration failures or model limitations.',
            '[Applicability]'
          ],
          [
            'Privacy',
            'Unauthorized processing or disclosure of personal information.',
            '[Applicability]'
          ],
          [
            'Cybersecurity',
            'Unauthorized access, malicious instructions or compromised credentials.',
            '[Applicability]'
          ],
          [
            'Legal and contractual',
            'Failure to satisfy applicable laws, licenses or contractual obligations.',
            '[Applicability]'
          ],
          [
            'Ethical and fairness',
            'Discriminatory outcomes, misleading content or inadequate human oversight.',
            '[Applicability]'
          ],
          [
            'Reputational',
            'Loss of customer confidence or publication of inaccurate information.',
            '[Applicability]'
          ],
          [
            'Third-party dependency',
            'Vendor failure, service changes or inadequate contractual protections.',
            '[Applicability]'
          ],
          [
            'Workforce',
            'Insufficient training, unclear responsibilities or inappropriate reliance on AI.',
            '[Applicability]'
          ],
          [
            'Business continuity',
            'Service interruption, unavailable systems or inadequate recovery capability.',
            '[Applicability]'
          ]
        ]
      },

      fields: [
        field(
          'Additional risk categories',
          '[Identify organization-specific risk categories]'
        ),
        field(
          'Risk identification methods',
          '[Describe interviews, testing, reviews and other methods]'
        ),
        field(
          'Supporting evidence sources',
          '[Reference relevant records and assessments]'
        )
      ],

      guidance:
        'A single risk may affect multiple categories. Assign a primary category and document related consequences without duplicating the same risk unnecessarily.'
    },

    // SECTION 05

    {
      title: '5. Likelihood assessment methodology',

      instruction:
        'Evaluate the likelihood of each identified risk event occurring within the defined assessment time horizon.',

      table: {
        headers: [
          'Score',
          'Likelihood',
          'Assessment description'
        ],

        percentages: [15, 25, 60],

        editableColumns: [],

        rows: [
          [
            '1',
            'Rare',
            'The event is considered exceptional under the assessed conditions.'
          ],
          [
            '2',
            'Unlikely',
            'The event is plausible but is not expected under normal assessed conditions.'
          ],
          [
            '3',
            'Possible',
            'The event could reasonably occur within the assessment period.'
          ],
          [
            '4',
            'Likely',
            'Available evidence indicates that the event is expected to occur.'
          ],
          [
            '5',
            'Almost certain',
            'The event is expected with very high likelihood or occurs repeatedly under comparable conditions.'
          ]
        ]
      },

      fields: [
        field(
          'Assessment time horizon',
          '[Confirm the applicable assessment period]'
        ),
        field(
          'Likelihood evidence',
          '[Identify historical records, testing and other evidence]'
        ),
        field(
          'Organization-specific calibration',
          '[Define consistent likelihood interpretation for the assessed context]'
        ),
        field(
          'Uncertainty handling',
          '[Define how insufficient evidence is recorded and escalated]'
        )
      ],

      guidance:
        'These are qualitative categories, not statistical probability estimates. Record an assessment as Unverified when evidence is insufficient to support a defensible rating.'
    },

    // SECTION 06

    {
      title: '6. Impact assessment methodology',

      instruction:
        'Evaluate the reasonably foreseeable consequences of each risk event across relevant business and stakeholder impact dimensions.',

      table: {
        headers: [
          'Score',
          'Impact',
          'Assessment description'
        ],

        percentages: [15, 25, 60],

        editableColumns: [],

        rows: [
          [
            '1',
            'Insignificant',
            'Minimal consequences with negligible disruption or harm.'
          ],
          [
            '2',
            'Minor',
            'Limited consequences requiring routine corrective action.'
          ],
          [
            '3',
            'Moderate',
            'Material but manageable consequences requiring coordinated corrective action.'
          ],
          [
            '4',
            'Major',
            'Serious consequences requiring substantial intervention or management escalation.'
          ],
          [
            '5',
            'Severe',
            'Potentially catastrophic, irreversible or otherwise unacceptable consequences.'
          ]
        ]
      },

      fields: [
        field(
          'Financial impact thresholds',
          '[Define organization-specific financial impact thresholds]'
        ),
        field(
          'Operational impact thresholds',
          '[Define disruption and recovery thresholds]'
        ),
        field(
          'Privacy and security impact criteria',
          '[Define information exposure and security consequence criteria]'
        ),
        field(
          'Stakeholder harm criteria',
          '[Define consequences affecting individuals and other stakeholders]'
        ),
        field(
          'Legal and contractual impact criteria',
          '[Define relevant obligation-related consequences]'
        ),
        field(
          'Reputational impact criteria',
          '[Define relevant customer and public confidence consequences]'
        ),
        field(
          'Impact evidence requirements',
          '[Identify evidence required to support impact ratings]'
        )
      ],

      guidance:
        'Use the highest defensible impact rating across applicable consequence dimensions. Do not average away serious harm to individuals, legal obligations or essential safeguards.'
    },

    // SECTION 07

    {
      title: '7. Risk scoring and classification',

      instruction:
        'Calculate the risk score by multiplying the likelihood rating by the impact rating. Use the matrix as a consistent qualitative prioritization aid.',

      table: {
        headers: [
          'Likelihood / Impact',
          '1',
          '2',
          '3',
          '4',
          '5'
        ],

        percentages: [35, 13, 13, 13, 13, 13],

        editableColumns: [],

        rows: [
          ['5', '5', '10', '15', '20', '25'],
          ['4', '4', '8', '12', '16', '20'],
          ['3', '3', '6', '9', '12', '15'],
          ['2', '2', '4', '6', '8', '10'],
          ['1', '1', '2', '3', '4', '5']
        ]
      },

      fields: [
        field(
          'Risk score formula',
          '[Likelihood rating multiplied by impact rating]'
        ),
        field(
          'Low risk: 1 to 4',
          '[Define routine monitoring and acceptance requirements]'
        ),
        field(
          'Moderate risk: 5 to 9',
          '[Define mitigation and review requirements]'
        ),
        field(
          'High risk: 10 to 16',
          '[Define escalation and enhanced control requirements]'
        ),
        field(
          'Critical risk: 17 to 25',
          '[Define mandatory escalation and implementation hold requirements]'
        ),
        field(
          'Severe consequence escalation',
          '[Define mandatory review of risks with impact rating 5]'
        ),
        field(
          'Unverified risk treatment',
          '[Define investigation and authorization restrictions]'
        ),
        field(
          'Risk acceptance criteria',
          '[Define permitted residual risk acceptance conditions]'
        )
      ],

      guidance:
        'The proposed classifications are Low (1-4), Moderate (5-9), High (10-16) and Critical (17-25). Use integer likelihood and impact ratings from 1 to 5. Do not calculate a score when either rating is unverified. Severe consequences require escalation regardless of numerical score. Mandatory safeguards and applicable obligations take precedence over numerical classifications. Scores are qualitative prioritization aids, not quantified probabilities or expected financial losses.'
    },

    // SECTION 08

    {
      title: '8. Inherent risk assessment register',

      instruction:
        'Identify individual risk events and evaluate their likelihood and impact before considering risk-reducing controls. Assign each risk a unique identifier.',

      table: {
        headers: [
          'Risk ID',
          'Risk event and consequence',
          'Likelihood',
          'Impact',
          'Score',
          'Class'
        ],

        percentages: [12, 38, 13, 12, 12, 13],

        editableColumns: [0, 1, 2, 3, 4, 5],

        rows: blankRows(8, [
          '[ID]',
          '[Event and consequence]',
          '[1-5]',
          '[1-5]',
          '[Score]',
          '[Class]'
        ])
      },

      fields: [
        field(
          'Risk identification approach',
          '[Describe how risk events were identified]'
        ),
        field(
          'Inherent assessment assumptions',
          '[Document assumptions before risk-reducing controls]'
        ),
        field(
          'Affected stakeholders',
          '[Identify stakeholders exposed to identified risks]'
        ),
        field(
          'Assessment evidence references',
          '[Reference evidence by risk identifier]'
        ),
        field(
          'Unverified risk assessments',
          '[Identify risks requiring further investigation]'
        ),
        field(
          'Critical inherent risks',
          '[Identify critical risks requiring priority treatment]'
        ),
        field(
          'Risk ownership records',
          '[Assign responsible owners by risk identifier]'
        )
      ],

      guidance:
        'Describe each risk using its cause, potential event and consequence. Inherent risk represents exposure before considering the effect of risk-reducing controls. Do not confuse an inherent risk rating with the residual risk remaining after controls.'
    },

    // SECTION 09

    {
      title: '9. Existing controls and effectiveness',

      instruction:
        'Identify existing preventive, detective and corrective controls. Evaluate their implementation and effectiveness using appropriate evidence.',

      table: {
        headers: [
          'Risk ID',
          'Existing control',
          'Effectiveness',
          'Evidence reference',
          'Owner'
        ],

        percentages: [12, 30, 20, 23, 15],

        editableColumns: [0, 1, 2, 3, 4],

        rows: blankRows(7, [
          '[Risk ID]',
          '[Control]',
          '[Rating]',
          '[Evidence]',
          '[Owner]'
        ])
      },

      fields: [
        field(
          'Control effectiveness criteria',
          '[Define Effective / Partially effective / Ineffective / Unverified]'
        ),
        field(
          'Control testing methodology',
          '[Describe how control performance is evaluated]'
        ),
        field(
          'Control implementation evidence',
          '[Reference records confirming implementation]'
        ),
        field(
          'Identified control weaknesses',
          '[Document weaknesses and affected risks]'
        ),
        field(
          'Control dependencies',
          '[Identify dependencies affecting control reliability]'
        ),
        field(
          'Control review owner',
          '[Identify responsible reviewer]'
        ),
        field(
          'Control review date',
          '[Enter review date]'
        )
      ],

      guidance:
        'A documented or planned control is not necessarily effective. Do not reduce a risk rating based on an unimplemented control or unsupported assumptions about its effectiveness.'
    },

    // SECTION 10

    {
      title: '10. Risk mitigation action plan',

      instruction:
        'Define specific risk treatment actions, assign ownership and establish measurable completion and verification requirements.',

      table: {
        headers: [
          'Risk ID',
          'Treatment action',
          'Owner',
          'Target date',
          'Status'
        ],

        percentages: [12, 40, 16, 16, 16],

        editableColumns: [0, 1, 2, 3, 4],

        rows: blankRows(8, [
          '[Risk ID]',
          '[Treatment and verification action]',
          '[Owner]',
          '[Date]',
          '[Status]'
        ])
      },

      fields: [
        field(
          'Risk avoidance strategy',
          '[Identify activities to discontinue or exclude]'
        ),
        field(
          'Risk reduction strategy',
          '[Describe controls intended to reduce likelihood or impact]'
        ),
        field(
          'Risk sharing or transfer',
          '[Identify applicable contractual or insurance arrangements]'
        ),
        field(
          'Proposed risk retention',
          '[Identify eligible risks proposed for formal acceptance]'
        ),
        field(
          'Required implementation resources',
          '[Identify personnel, technology and budget requirements]'
        ),
        field(
          'Mitigation dependencies',
          '[Identify prerequisites and dependencies]'
        ),
        field(
          'Mitigation verification criteria',
          '[Define measurable evidence of successful implementation]'
        ),
        field(
          'Mitigation tracking procedure',
          '[Describe how progress and overdue actions are monitored]'
        ),
        field(
          'Unresolved critical actions',
          '[Identify actions that prevent implementation authorization]'
        )
      ],

      guidance:
        'Use action statuses such as Not started, In progress, Implemented awaiting verification and Verified. Risk sharing does not eliminate organizational accountability. Planned treatments may support projected ratings but cannot establish verified residual risk.'
    },

    // SECTION 11

    {
      title: '11. Residual risk assessment',

      instruction:
        'Reassess each risk after considering implemented and evaluated controls. Retain the original risk identifier and document evidence supporting the revised assessment.',

      table: {
        headers: [
          'Risk ID',
          'Likelihood',
          'Impact',
          'Score',
          'Class',
          'Evidence status'
        ],

        percentages: [15, 15, 15, 15, 15, 25],

        editableColumns: [0, 1, 2, 3, 4, 5],

        rows: blankRows(8, [
          '[Risk ID]',
          '[1-5]',
          '[1-5]',
          '[Score]',
          '[Class]',
          '[Status]'
        ])
      },

      fields: [
        field(
          'Residual assessment date',
          '[Enter reassessment date]'
        ),
        field(
          'Implemented control references',
          '[Reference implemented controls by risk identifier]'
        ),
        field(
          'Control effectiveness evidence',
          '[Reference evidence supporting revised ratings]'
        ),
        field(
          'Rating change justification',
          '[Explain changes in likelihood or impact by risk identifier]'
        ),
        field(
          'Projected residual risks',
          '[Identify estimates dependent on planned controls]'
        ),
        field(
          'Unverified residual risks',
          '[Identify risks lacking sufficient assessment evidence]'
        ),
        field(
          'Remaining high or critical risks',
          '[Identify risks requiring further treatment or escalation]'
        ),
        field(
          'Severe consequence risks',
          '[Identify remaining impact-5 risks requiring explicit review]'
        ),
        field(
          'Proposed acceptance conditions',
          '[Document eligible risks and proposed acceptance limitations]'
        ),
        field(
          'Residual risk reviewer',
          '[Identify responsible reviewer]'
        )
      ],

      guidance:
        'Use Verified, Projected or Unverified as evidence statuses. Projected ratings describe anticipated conditions after planned treatments and must not be presented as verified residual risks. An unverified assessment cannot establish that a risk is acceptable. Risk reduction must be justified by evidence rather than by subtracting an arbitrary control score.'
    },

    // SECTION 12

    {
      title: '12. Essential safeguards verification',

      instruction:
        'Verify the essential safeguards required for the assessed AI implementation before recommending authorization or continued operation.',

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
          [
            'Authorized AI tools',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Appropriate information handling',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Required privacy safeguards',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Appropriate security controls',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Authorized system access',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Human oversight and approval',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Incident response arrangements',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Manual fallback capability',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ],
          [
            'Applicable legal and contractual requirements',
            '[Status]',
            '[Evidence reference]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field(
          'Verification scope',
          '[Identify assessed systems and activities]'
        ),
        field(
          'Unresolved critical risks',
          '[Identify unresolved critical risks or record none with evidence]'
        ),
        field(
          'Outstanding safeguard requirements',
          '[Identify safeguards requiring implementation or verification]'
        ),
        field(
          'Required corrective actions',
          '[Identify actions required before authorization]'
        ),
        field(
          'Safeguard verification owner',
          '[Identify responsible reviewer]'
        ),
        field(
          'Verification date',
          '[Enter verification date]'
        ),
        field(
          'Implementation recommendation',
          '[Hold / Restricted implementation / Proceed with controlled implementation]'
        )
      ],

      guidance:
        'Use Satisfied, Not satisfied or Unverified. Hold new implementation or suspend affected existing use if an essential safeguard is not satisfied or verified, or a critical risk remains unresolved. Restricted implementation is eligible only when all essential safeguards are verified for the proposed restricted scope and no unresolved critical risk remains within that scope. A recommendation is not management authorization.'
    },

    // SECTION 13

    {
      title: '13. Risk escalation and incident response',

      instruction:
        'Define escalation triggers, reporting channels and response requirements for emerging risks, control failures and AI-related incidents.',

      table: {
        headers: [
          'Escalation trigger',
          'Required response',
          'Responsible owner'
        ],

        percentages: [35, 40, 25],

        editableColumns: [1, 2],

        rows: [
          [
            'New critical risk identified',
            '[Suspend affected activity and escalate]',
            '[Owner]'
          ],
          [
            'High residual risk identified',
            '[Initiate enhanced review and treatment]',
            '[Owner]'
          ],
          [
            'Severe potential consequence identified',
            '[Initiate explicit management and specialist review]',
            '[Owner]'
          ],
          [
            'Essential safeguard failure',
            '[Hold or suspend affected implementation]',
            '[Owner]'
          ],
          [
            'Suspected privacy or security incident',
            '[Contain and activate incident response]',
            '[Owner]'
          ],
          [
            'Unexpected harmful or unreliable AI output',
            '[Contain, investigate and verify corrective action]',
            '[Owner]'
          ],
          [
            'Overdue critical mitigation action',
            '[Escalate and review authorization status]',
            '[Owner]'
          ],
          [
            'Material change in operating conditions',
            '[Reassess affected risks and controls]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field(
          'Primary escalation contact',
          '[Enter contact and reporting channel]'
        ),
        field(
          'Alternate escalation contact',
          '[Enter alternate contact]'
        ),
        field(
          'Internal reporting deadlines',
          '[Define reporting and escalation timeframes]'
        ),
        field(
          'External notification requirements',
          '[Identify applicable notification obligations]'
        ),
        field(
          'Emergency suspension authority',
          '[Identify personnel authorized to stop affected activities]'
        ),
        field(
          'Incident response policy reference',
          '[Reference applicable organizational procedures]'
        ),
        field(
          'Recovery and restart requirements',
          '[Define corrective action verification and restart authorization]'
        )
      ],

      guidance:
        'Do not delay necessary containment while awaiting a scheduled risk review. Restore affected activities only after appropriate corrective action, safeguard verification and authorized approval.'
    },

    // SECTION 14

    {
      title: '14. Risk monitoring and periodic review',

      instruction:
        'Establish ongoing monitoring requirements and define how risk assessments will be updated as conditions change.',

      table: {
        headers: [
          'Monitoring activity',
          'Frequency',
          'Evidence or metric',
          'Owner'
        ],

        percentages: [30, 20, 30, 20],

        editableColumns: [1, 2, 3],

        rows: [
          [
            'Risk register review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Mitigation action review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Control effectiveness testing',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Essential safeguard verification',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'AI output quality monitoring',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Incident and near-miss review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Vendor and dependency review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Accepted residual risk review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field(
          'Scheduled assessment frequency',
          '[Define reassessment interval]'
        ),
        field(
          'Material change triggers',
          '[Identify changes requiring reassessment]'
        ),
        field(
          'Risk performance indicators',
          '[Define measurable risk and control indicators]'
        ),
        field(
          'Management reporting procedure',
          '[Describe how risk findings are communicated]'
        ),
        field(
          'Overdue action escalation',
          '[Define escalation requirements for overdue actions]'
        ),
        field(
          'Risk acceptance expiry procedure',
          '[Define how expiring approvals are reviewed]'
        ),
        field(
          'Assessment record retention',
          '[Define documentation and retention requirements]'
        ),
        field(
          'Next scheduled assessment',
          '[Enter reassessment date]'
        )
      ],

      guidance:
        'Reassess risks after significant changes to AI tools, data, integrations, operating scope, vendor arrangements or applicable obligations. Risk acceptance must not continue automatically after its conditions or validity period cease to apply.'
    },

    // SECTION 15

    {
      title: '15. Management risk acceptance and authorization',

      instruction:
        'Document management review of the residual risk assessment, outstanding actions, safeguards and proposed implementation scope.',

      table: {
        headers: [
          'Risk ID',
          'Acceptance rationale',
          'Conditions',
          'Review date'
        ],

        percentages: [15, 35, 30, 20],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(5, [
          '[Risk ID]',
          '[Evidence-based rationale]',
          '[Conditions]',
          '[Date]'
        ])
      },

      fields: [
        field(
          'Management decision',
          '[Authorize controlled use / Authorize restricted use / Hold / Reject / Suspend]'
        ),
        field(
          'Decision rationale',
          '[Document evidence supporting the decision]'
        ),
        field(
          'Approved implementation scope',
          '[Identify authorized systems and activities]'
        ),
        field(
          'Approved operating limitations',
          '[Document mandatory operating restrictions]'
        ),
        field(
          'Accepted residual risk references',
          '[Identify individually reviewed and accepted risks]'
        ),
        field(
          'Outstanding corrective actions',
          '[Identify remaining actions and deadlines]'
        ),
        field(
          'Essential safeguard verification result',
          '[Record verification result and evidence reference]'
        ),
        field(
          'Unresolved critical risk confirmation',
          '[Confirm whether unresolved critical risks remain]'
        ),
        field(
          'Authorization validity period',
          '[Define approval start and expiry dates]'
        ),
        field(
          'Suspension and withdrawal conditions',
          '[Identify conditions that invalidate authorization]'
        ),
        field(
          'Responsible implementation owner',
          '[Identify responsible person]'
        ),
        field(
          'Approved by',
          '[Enter authorized management representative]'
        ),
        field(
          'Position',
          '[Enter position]'
        ),
        field(
          'Approval date',
          '[Enter approval date]'
        ),
        field(
          'Signature or approval reference',
          '[Enter signature or documented approval reference]'
        ),
        field(
          'Next management review',
          '[Enter review date]'
        )
      ],

      guidance:
        'Do not authorize affected implementation when essential safeguards are not satisfied or verified, critical risks remain unresolved, or applicable obligations cannot be met. High residual risks and severe potential consequences require explicit escalation and appropriate review before any eligible acceptance. Authorization applies only to the documented scope, conditions and validity period.'
    }

  ],

  closingNote:
    'This Profetix business template provides a customizable qualitative framework for AI risk assessment and mitigation. It is not an independently validated risk measurement standard, legal opinion, regulatory compliance certification or professional security assessment. Numerical scores support prioritization but cannot establish safety or override essential safeguards, applicable obligations or unacceptable consequences. Organizations remain responsible for verifying evidence, implementing effective controls, maintaining human accountability and obtaining qualified professional advice where necessary.'
};