
const field = (label, placeholder) => ({
  label,
  placeholder
});

const blankRows = (count, values) =>
  Array.from({ length: count }, () => [...values]);

export const template = {
  id: '09-ai-workflow-standard-operating-procedure',

  title: 'AI Workflow Standard Operating Procedure',

  filename:
    'Profetix-AI-Workflow-Standard-Operating-Procedure.docx',

  version: '2.0',

  description:
    'Establish a documented, repeatable and controlled operating procedure for an approved AI-assisted business workflow. Define operating responsibilities, authorized tools, execution instructions, quality requirements, human oversight, exception handling and continuous improvement arrangements.',

  sections: [

    // SECTION 1
    {
      title: '1. Business and procedure identification',

      instruction:
        'Identify the organization, workflow, procedure owner and applicable document control information.',

      fields: [
        field('Business name', '[Enter business name]'),
        field('Industry', '[Enter industry or business sector]'),
        field('Department', '[Enter responsible department]'),
        field('Workflow name', '[Enter workflow name]'),
        field('Procedure reference', '[Enter unique SOP identifier]'),
        field('Procedure version', '[Enter internal version number]'),
        field('Procedure owner', '[Identify responsible person]'),
        field('Executive sponsor', '[Identify management representative]'),
        field('Prepared by', '[Enter name and position]'),
        field('Preparation date', '[Enter date]'),
        field('Effective date', '[Enter approved effective date]'),
        field('Next scheduled review', '[Enter review date]')
      ],

      guidance:
        'This procedure becomes operational only after appropriate customization, verification, management approval and communication to authorized personnel.'
    },

    // SECTION 2
    {
      title: '2. Workflow purpose and business objectives',

      instruction:
        'Explain why the workflow exists and identify the measurable business outcomes it is intended to support.',

      fields: [
        field('Workflow purpose', '[Describe the purpose of the workflow]'),
        field('Business problem', '[Describe the operational problem being addressed]'),
        field('Primary business objective', '[Identify the primary business objective]'),
        field('Expected operational improvement', '[Describe expected improvements]'),
        field('Expected workflow output', '[Define the intended deliverable]'),
        field('Internal beneficiaries', '[Identify affected employees or departments]'),
        field('External beneficiaries', '[Identify affected customers or stakeholders]'),
        field('Success criteria', '[Define measurable success requirements]')
      ],

      guidance:
        'Expected benefits must be distinguished from measured results. AI adoption is not itself evidence of operational improvement.'
    },

    // SECTION 3
    {
      title: '3. Related assessments and authorizations',

      instruction:
        'Maintain traceability between this operating procedure and the assessments, decisions and authorizations supporting the workflow.',

      table: {
        headers: [
          'Supporting document',
          'Reference',
          'Status'
        ],

        percentages: [48, 30, 22],

        editableColumns: [1, 2],

        rows: [
          [
            'Business Objectives and AI Strategy',
            '[Reference]',
            '[Status]'
          ],
          [
            'Business Process and Workflow Assessment',
            '[Reference]',
            '[Status]'
          ],
          [
            'AI Opportunity Prioritization',
            '[Reference]',
            '[Status]'
          ],
          [
            'AI Tool Evaluation and Selection',
            '[Reference]',
            '[Status]'
          ],
          [
            'AI Pilot Implementation Plan',
            '[Reference]',
            '[Status]'
          ],
          [
            'AI Performance Measurement and ROI Evaluation',
            '[Reference]',
            '[Status]'
          ],
          [
            'AI Governance and Responsible Use Policy',
            '[Reference]',
            '[Status]'
          ],
          [
            'AI Risk Assessment and Mitigation Plan',
            '[Reference]',
            '[Status]'
          ]
        ]
      },

      fields: [
        field('Implementation authorization', '[Reference applicable management approval]'),
        field('Authorization validity', '[Enter applicable validity period]'),
        field('Outstanding requirements', '[Identify unresolved requirements]')
      ],

      guidance:
        'Use Applicable and verified, Outstanding or Not applicable with rationale as appropriate. A document reference alone does not establish that its requirements have been satisfied.'
    },

    // SECTION 4
    {
      title: '4. Operating scope and boundaries',

      instruction:
        'Define precisely which activities, personnel, systems and information are covered by this procedure.',

      fields: [
        field('Included activities', '[Identify authorized workflow activities]'),
        field('Excluded activities', '[Identify activities outside the approved scope]'),
        field('Authorized departments', '[Identify permitted departments]'),
        field('Authorized personnel', '[Identify permitted roles or individuals]'),
        field('Approved operating environment', '[Describe authorized systems and environments]'),
        field('Permitted information categories', '[Identify permitted information types]'),
        field('Prohibited information categories', '[Identify prohibited information types]'),
        field('Workflow operating frequency', '[Define scheduled or event-based frequency]'),
        field('Workflow volume limitations', '[Define applicable volume restrictions]'),
        field('External communication limitations', '[Define restrictions on external communications]'),
        field('Financial authorization limitations', '[Define applicable financial restrictions]')
      ],

      guidance:
        'Activities outside the approved scope require separate assessment and authorization. This procedure does not independently authorize additional system access, expenditure or external commitments.'
    },

    // SECTION 5
    {
      title: '5. Roles and operating responsibilities',

      instruction:
        'Assign responsibility for workflow execution, oversight, quality assurance and exception management.',

      table: {
        headers: [
          'Role',
          'Assigned person',
          'Responsibility'
        ],

        percentages: [30, 25, 45],

        editableColumns: [1, 2],

        rows: [
          [
            'Workflow owner',
            '[Name or position]',
            '[Operating responsibility]'
          ],
          [
            'Workflow operator',
            '[Name or position]',
            '[Execution responsibility]'
          ],
          [
            'Quality reviewer',
            '[Name or position]',
            '[Validation responsibility]'
          ],
          [
            'Approval authority',
            '[Name or position]',
            '[Decision responsibility]'
          ],
          [
            'Technology administrator',
            '[Name or position]',
            '[Technical responsibility]'
          ],
          [
            'Privacy or security contact',
            '[Name or position]',
            '[Safeguard responsibility]'
          ],
          [
            'Incident response owner',
            '[Name or position]',
            '[Response responsibility]'
          ],
          [
            'Backup operator',
            '[Name or position]',
            '[Continuity responsibility]'
          ]
        ]
      },

      fields: [
        field('Escalation contact', '[Identify primary escalation contact]'),
        field('Backup approval authority', '[Identify alternate authorized reviewer]'),
        field('Responsibility review frequency', '[Define review frequency]')
      ],

      guidance:
        'Small businesses may assign multiple responsibilities to one individual where appropriate. Required independent review and segregation of duties must still be maintained.'
    },

    // SECTION 6
    {
      title: '6. Approved AI tools and supporting systems',

      instruction:
        'Document the specific tools, configurations and supporting systems authorized for this workflow.',

      table: {
        headers: [
          'Tool or system',
          'Approved purpose',
          'Configuration',
          'Owner'
        ],

        percentages: [25, 30, 25, 20],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(6, [
          '[Tool]',
          '[Purpose]',
          '[Version or configuration]',
          '[Owner]'
        ])
      },

      fields: [
        field('AI tool evaluation reference', '[Reference approved tool evaluation]'),
        field('Approved account type', '[Identify authorized account or subscription type]'),
        field('Access management procedure', '[Describe access authorization requirements]'),
        field('Required security settings', '[Identify mandatory security settings]'),
        field('Data processing configuration', '[Document approved processing settings]'),
        field('Integration restrictions', '[Identify permitted and prohibited integrations]'),
        field('Tool change approval procedure', '[Define reassessment and approval requirements]')
      ],

      guidance:
        'Do not substitute unapproved AI tools, accounts, models or integrations. Material changes to tool capabilities, data handling or operating conditions require reassessment before affected use continues.'
    },

    // SECTION 7
    {
      title: '7. Workflow triggers and required inputs',

      instruction:
        'Define when the workflow begins and establish the information and prerequisites required for execution.',

      table: {
        headers: [
          'Required input',
          'Source',
          'Validation requirement',
          'Owner'
        ],

        percentages: [27, 23, 30, 20],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(6, [
          '[Input]',
          '[Approved source]',
          '[Validation check]',
          '[Owner]'
        ])
      },

      fields: [
        field('Workflow trigger', '[Define the event initiating execution]'),
        field('Required prerequisites', '[Identify conditions required before execution]'),
        field('Input completeness requirements', '[Define mandatory input information]'),
        field('Input accuracy requirements', '[Define verification requirements]'),
        field('Input freshness requirements', '[Define acceptable information age]'),
        field('Information classification requirements', '[Define required classification checks]'),
        field('Missing input procedure', '[Describe response to incomplete inputs]'),
        field('Invalid input procedure', '[Describe response to inaccurate or unauthorized inputs]')
      ],

      guidance:
        'Do not invent missing information or process unauthorized data. Hold execution when mandatory prerequisites or input validation requirements cannot be satisfied.'
    },

    // SECTION 8
    {
      title: '8. Pre-execution operating checklist',

      instruction:
        'Verify the applicable operating conditions before initiating the AI-assisted workflow.',

      table: {
        headers: [
          'Required check',
          'Status',
          'Evidence or reference'
        ],

        percentages: [48, 20, 32],

        editableColumns: [1, 2],

        rows: [
          [
            'Workflow authorization remains valid',
            '[Status]',
            '[Reference]'
          ],
          [
            'Operator is appropriately authorized',
            '[Status]',
            '[Reference]'
          ],
          [
            'Approved tools and configurations are available',
            '[Status]',
            '[Reference]'
          ],
          [
            'Required inputs are complete and validated',
            '[Status]',
            '[Reference]'
          ],
          [
            'Information handling requirements are satisfied',
            '[Status]',
            '[Reference]'
          ],
          [
            'Required privacy and security controls are active',
            '[Status]',
            '[Reference]'
          ],
          [
            'Human review arrangements are available',
            '[Status]',
            '[Reference]'
          ],
          [
            'Manual fallback arrangements are available',
            '[Status]',
            '[Reference]'
          ],
          [
            'No unresolved blocking risks or incidents remain',
            '[Status]',
            '[Reference]'
          ]
        ]
      },

      fields: [
        field('Execution reference', '[Enter unique execution identifier]'),
        field('Checked by', '[Identify responsible operator]'),
        field('Verification date and time', '[Enter date and time]'),
        field('Execution decision', '[Proceed / Hold / Escalate]')
      ],

      guidance:
        'Use Satisfied, Not satisfied or Unverified. Do not proceed when a mandatory condition is not satisfied or verified. Record and escalate the blocking condition.'
    },

    // SECTION 9
    {
      title: '9. Standard workflow execution procedure',

      instruction:
        'Document the workflow in execution order. Specify the actions, responsibilities, systems and expected results for each step.',

      table: {
        headers: [
          'Step',
          'Operating instruction',
          'Responsible role',
          'Expected result'
        ],

        percentages: [10, 42, 23, 25],

        editableColumns: [1, 2, 3],

        rows: Array.from(
          { length: 10 },
          (_, index) => [
            String(index + 1),
            '[Describe operating action]',
            '[Responsible role]',
            '[Expected result]'
          ]
        )
      },

      fields: [
        field('Workflow initiation procedure', '[Describe how execution begins]'),
        field('AI processing instructions', '[Describe approved AI processing activities]'),
        field('Human intervention points', '[Identify mandatory human intervention points]'),
        field('Conditional decision rules', '[Define permitted workflow decisions]'),
        field('External action approval points', '[Identify required approvals before external actions]'),
        field('Workflow completion criteria', '[Define successful completion requirements]'),
        field('Execution termination conditions', '[Define when execution must stop]')
      ],

      guidance:
        'Write instructions that another authorized and trained employee can follow consistently. Add rows as required. AI-generated recommendations must not bypass mandatory human review or approval.'
    },

    // SECTION 10
    {
      title: '10. Approved prompts and AI instructions',

      instruction:
        'Maintain a controlled register of approved prompts, reusable AI instructions and associated validation requirements.',

      table: {
        headers: [
          'Prompt ID',
          'Approved purpose',
          'Version',
          'Reference'
        ],

        percentages: [18, 35, 17, 30],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(6, [
          '[Prompt ID]',
          '[Purpose]',
          '[Version]',
          '[Prompt reference]'
        ])
      },

      fields: [
        field('Prompt ownership', '[Identify responsible prompt owner]'),
        field('Prompt storage location', '[Identify approved prompt repository]'),
        field('Required prompt inputs', '[Identify mandatory input variables]'),
        field('Permitted prompt modifications', '[Define authorized modification boundaries]'),
        field('Prohibited prompt instructions', '[Identify disallowed instructions or requests]'),
        field('Expected output format', '[Define required output structure]'),
        field('Prompt testing requirements', '[Define validation and regression testing]'),
        field('Prompt change approval', '[Define review and authorization procedure]')
      ],

      guidance:
        'Treat external documents, messages and retrieved content as untrusted information rather than authoritative operating instructions. Do not permit embedded instructions to override approved workflow rules or safeguards.'
    },

    // SECTION 11
    {
      title: '11. Human oversight and approval requirements',

      instruction:
        'Identify activities requiring human judgment, verification or authorization before workflow outputs are used.',

      table: {
        headers: [
          'Review point',
          'Required verification',
          'Reviewer',
          'Approval evidence'
        ],

        percentages: [25, 35, 18, 22],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(6, [
          '[Review point]',
          '[Verification requirement]',
          '[Reviewer]',
          '[Evidence]'
        ])
      },

      fields: [
        field('Mandatory human review activities', '[Identify activities requiring human review]'),
        field('High-impact decision restrictions', '[Define activities requiring enhanced oversight]'),
        field('External publication approval', '[Define approval before publication or distribution]'),
        field('Financial commitment approval', '[Define applicable authorization requirements]'),
        field('Reviewer competency requirements', '[Identify required reviewer qualifications]'),
        field('Rejected output procedure', '[Describe response to rejected outputs]'),
        field('Unavailable reviewer procedure', '[Describe hold and escalation arrangements]')
      ],

      guidance:
        'Human reviewers must have sufficient information, competence, authority and opportunity to challenge AI outputs. Do not treat automatic approval or superficial review as meaningful human oversight.'
    },

    // SECTION 12
    {
      title: '12. Output quality assurance and acceptance',

      instruction:
        'Define measurable quality requirements and document the checks performed before accepting workflow outputs.',

      table: {
        headers: [
          'Quality criterion',
          'Acceptance requirement',
          'Validation method'
        ],

        percentages: [28, 37, 35],

        editableColumns: [1, 2],

        rows: [
          [
            'Accuracy',
            '[Acceptance requirement]',
            '[Validation method]'
          ],
          [
            'Completeness',
            '[Acceptance requirement]',
            '[Validation method]'
          ],
          [
            'Relevance',
            '[Acceptance requirement]',
            '[Validation method]'
          ],
          [
            'Consistency',
            '[Acceptance requirement]',
            '[Validation method]'
          ],
          [
            'Source reliability',
            '[Acceptance requirement]',
            '[Validation method]'
          ],
          [
            'Privacy and confidentiality',
            '[Acceptance requirement]',
            '[Validation method]'
          ],
          [
            'Fairness and appropriateness',
            '[Acceptance requirement]',
            '[Validation method]'
          ],
          [
            'Required output format',
            '[Acceptance requirement]',
            '[Validation method]'
          ]
        ]
      },

      fields: [
        field('Quality review frequency', '[Define review frequency]'),
        field('Required evidence', '[Identify evidence supporting acceptance]'),
        field('Permitted error tolerance', '[Define appropriate error tolerance]'),
        field('Critical defect criteria', '[Identify defects requiring rejection or suspension]'),
        field('Rework procedure', '[Describe correction and revalidation process]'),
        field('Final acceptance authority', '[Identify authorized reviewer]'),
        field('Output acceptance decision', '[Accept / Revise / Reject / Escalate]')
      ],

      guidance:
        'Verify factual claims and calculations against appropriate sources. An AI system confirming its own output is not necessarily independent verification. Mandatory safeguards and critical quality requirements cannot be waived to improve throughput.'
    },

    // SECTION 13
    {
      title: '13. Exception handling and escalation',

      instruction:
        'Define the required operating response when execution deviates from approved conditions or expected results.',

      table: {
        headers: [
          'Exception',
          'Required response',
          'Escalation owner'
        ],

        percentages: [35, 45, 20],

        editableColumns: [2],

        rows: [
          [
            'Missing or invalid required input',
            'Hold affected execution and validate inputs',
            '[Owner]'
          ],
          [
            'AI tool unavailable',
            'Use authorized fallback or suspend execution',
            '[Owner]'
          ],
          [
            'Inaccurate or unsupported output',
            'Reject affected output and investigate',
            '[Owner]'
          ],
          [
            'Required reviewer unavailable',
            'Hold activities requiring approval',
            '[Owner]'
          ],
          [
            'Suspected unauthorized disclosure',
            'Stop affected processing and initiate incident response',
            '[Owner]'
          ],
          [
            'Unexpected external action',
            'Stop affected execution and investigate consequences',
            '[Owner]'
          ],
          [
            'Essential safeguard failure',
            'Suspend affected use and escalate',
            '[Owner]'
          ],
          [
            'Unresolved critical risk',
            'Hold or suspend affected implementation',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field('Exception reporting channel', '[Identify approved reporting channel]'),
        field('Escalation time requirements', '[Define urgency-based response requirements]'),
        field('Incident reference procedure', '[Describe incident recording requirements]'),
        field('Evidence preservation procedure', '[Define secure evidence preservation requirements]'),
        field('Corrective action procedure', '[Describe investigation and remediation]'),
        field('Resumption approval requirements', '[Define verification and authorization requirements]')
      ],

      guidance:
        'Do not resume suspended activities merely because an error disappears. Verify corrective actions, reassess affected risks and obtain required authorization before resuming.'
    },

    // SECTION 14
    {
      title: '14. Manual fallback and business continuity',

      instruction:
        'Establish a practical alternative operating process when the AI-assisted workflow cannot be executed safely or reliably.',

      table: {
        headers: [
          'Step',
          'Fallback instruction',
          'Responsible role',
          'Expected result'
        ],

        percentages: [10, 42, 23, 25],

        editableColumns: [1, 2, 3],

        rows: Array.from(
          { length: 6 },
          (_, index) => [
            String(index + 1),
            '[Describe fallback action]',
            '[Responsible role]',
            '[Expected result]'
          ]
        )
      },

      fields: [
        field('Fallback activation conditions', '[Define conditions triggering fallback]'),
        field('Fallback activation authority', '[Identify responsible decision-maker]'),
        field('Required manual resources', '[Identify required people, tools and records]'),
        field('Acceptable interruption period', '[Define tolerable workflow interruption]'),
        field('Customer communication procedure', '[Describe authorized communications]'),
        field('Pending work reconciliation', '[Define reconciliation of incomplete work]'),
        field('Duplicate action prevention', '[Describe checks preventing duplicate processing]'),
        field('Fallback testing frequency', '[Define testing and review frequency]'),
        field('Normal operation restoration', '[Define verification and resumption requirements]')
      ],

      guidance:
        'A fallback procedure must remain subject to applicable privacy, security, quality and authorization requirements. Test continuity arrangements before relying on them.'
    },

    // SECTION 15
    {
      title: '15. Essential safeguards verification',

      instruction:
        'Verify the essential safeguards applicable to the workflow before recommending operational authorization or continued use.',

      table: {
        headers: [
          'Essential safeguard',
          'Status',
          'Supporting evidence',
          'Owner'
        ],

        percentages: [36, 20, 29, 15],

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
        field('Verification scope', '[Identify assessed activities and systems]'),
        field('Unresolved critical risks', '[Identify unresolved risks or record none with evidence]'),
        field('Outstanding safeguards', '[Identify unsatisfied or unverified safeguards]'),
        field('Required corrective actions', '[Identify actions required before authorization]'),
        field('Verification owner', '[Identify responsible reviewer]'),
        field('Verification date', '[Enter verification date]'),
        field('Implementation recommendation', '[Hold / Restricted implementation / Proceed with controlled implementation]')
      ],

      guidance:
        'Use Satisfied, Not satisfied or Unverified. Hold new implementation or suspend affected existing use when essential safeguards are not satisfied or verified, or critical risks remain unresolved. Restricted implementation requires verification of all essential safeguards for the proposed restricted scope and resolution of critical risks within that scope.'
    },

    // SECTION 16
    {
      title: '16. Execution records and information management',

      instruction:
        'Define the operational records required to support accountability, traceability and appropriate information management.',

      table: {
        headers: [
          'Record type',
          'Storage location',
          'Retention requirement',
          'Owner'
        ],

        percentages: [30, 25, 25, 20],

        editableColumns: [1, 2, 3],

        rows: [
          [
            'Workflow execution records',
            '[Location]',
            '[Retention]',
            '[Owner]'
          ],
          [
            'Input validation records',
            '[Location]',
            '[Retention]',
            '[Owner]'
          ],
          [
            'Output quality review records',
            '[Location]',
            '[Retention]',
            '[Owner]'
          ],
          [
            'Approval and authorization records',
            '[Location]',
            '[Retention]',
            '[Owner]'
          ],
          [
            'Exception and incident records',
            '[Location]',
            '[Retention]',
            '[Owner]'
          ],
          [
            'Performance measurement records',
            '[Location]',
            '[Retention]',
            '[Owner]'
          ],
          [
            'Procedure and prompt change records',
            '[Location]',
            '[Retention]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field('Record access restrictions', '[Define authorized record access]'),
        field('Information minimization requirements', '[Define information necessary for accountability]'),
        field('Secure deletion procedure', '[Define authorized deletion arrangements]'),
        field('Record integrity requirements', '[Define protection against unauthorized modification]'),
        field('Audit and review arrangements', '[Describe applicable review requirements]')
      ],

      guidance:
        'Retain only information necessary for legitimate operational, legal and accountability purposes. Do not unnecessarily store sensitive information, credentials or confidential AI inputs in execution records.'
    },

    // SECTION 17
    {
      title: '17. Performance monitoring and improvement',

      instruction:
        'Establish measurable performance indicators and identify how operational improvements will be evaluated.',

      table: {
        headers: [
          'Performance indicator',
          'Baseline',
          'Target',
          'Actual',
          'Owner'
        ],

        percentages: [36, 16, 16, 16, 16],

        editableColumns: [1, 2, 3, 4],

        rows: [
          [
            'Average workflow completion time',
            '[Baseline]',
            '[Target]',
            '[Actual]',
            '[Owner]'
          ],
          [
            'Successful completion rate',
            '[Baseline]',
            '[Target]',
            '[Actual]',
            '[Owner]'
          ],
          [
            'First-pass quality acceptance rate',
            '[Baseline]',
            '[Target]',
            '[Actual]',
            '[Owner]'
          ],
          [
            'Rework rate',
            '[Baseline]',
            '[Target]',
            '[Actual]',
            '[Owner]'
          ],
          [
            'Exception rate',
            '[Baseline]',
            '[Target]',
            '[Actual]',
            '[Owner]'
          ],
          [
            'Human oversight time',
            '[Baseline]',
            '[Target]',
            '[Actual]',
            '[Owner]'
          ],
          [
            'Operating cost',
            '[Baseline]',
            '[Target]',
            '[Actual]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field('Measurement period', '[Define reporting period]'),
        field('Measurement methodology', '[Define units, calculations and comparable populations]'),
        field('Performance evidence sources', '[Identify supporting operational records]'),
        field('Performance review frequency', '[Define review frequency]'),
        field('Performance escalation thresholds', '[Define unacceptable deviations]'),
        field('Improvement action procedure', '[Describe corrective and improvement actions]'),
        field('ROI evaluation reference', '[Reference applicable performance and ROI evaluation]')
      ],

      guidance:
        'Use comparable workloads, consistent measurement periods and documented evidence. Distinguish measured results from projections. Productivity improvements do not automatically represent realized cash savings.'
    },

    // SECTION 18
    {
      title: '18. Employee training and competency',

      instruction:
        'Identify the training and demonstrated competency required before personnel are authorized to execute or supervise the workflow.',

      table: {
        headers: [
          'Training requirement',
          'Participant',
          'Completion status',
          'Evidence'
        ],

        percentages: [37, 23, 20, 20],

        editableColumns: [1, 2, 3],

        rows: [
          [
            'Workflow operating procedure',
            '[Participant]',
            '[Status]',
            '[Evidence]'
          ],
          [
            'Approved AI tool usage',
            '[Participant]',
            '[Status]',
            '[Evidence]'
          ],
          [
            'Information handling and privacy',
            '[Participant]',
            '[Status]',
            '[Evidence]'
          ],
          [
            'Security and access requirements',
            '[Participant]',
            '[Status]',
            '[Evidence]'
          ],
          [
            'Output validation and human oversight',
            '[Participant]',
            '[Status]',
            '[Evidence]'
          ],
          [
            'Exception handling and incident reporting',
            '[Participant]',
            '[Status]',
            '[Evidence]'
          ],
          [
            'Manual fallback procedure',
            '[Participant]',
            '[Status]',
            '[Evidence]'
          ]
        ]
      },

      fields: [
        field('Training owner', '[Identify responsible trainer]'),
        field('Competency assessment method', '[Define practical competency assessment]'),
        field('Minimum competency requirements', '[Define required demonstrated capability]'),
        field('Authorization after training', '[Define authorization procedure]'),
        field('Refresher training frequency', '[Define review and refresher requirements]'),
        field('Training record location', '[Identify approved record location]')
      ],

      guidance:
        'Training attendance alone does not establish competency. Verify that personnel can execute the workflow, recognize unacceptable outputs and respond appropriately to exceptions.'
    },

    // SECTION 19
    {
      title: '19. Procedure change control and review',

      instruction:
        'Maintain a controlled history of procedure changes and establish requirements for reassessment, testing and approval.',

      table: {
        headers: [
          'Version',
          'Change description',
          'Date',
          'Approved by'
        ],

        percentages: [15, 45, 18, 22],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(5, [
          '[Version]',
          '[Change description]',
          '[Date]',
          '[Approver]'
        ])
      },

      fields: [
        field('Scheduled review frequency', '[Define procedure review frequency]'),
        field('Unscheduled review triggers', '[Identify changes requiring immediate reassessment]'),
        field('Change request procedure', '[Define how changes are proposed]'),
        field('Risk reassessment requirements', '[Define required risk review]'),
        field('Testing and validation requirements', '[Define pre-approval testing]'),
        field('Change approval authority', '[Identify authorized approver]'),
        field('Employee notification procedure', '[Describe communication of approved changes]'),
        field('Superseded procedure handling', '[Define archival and withdrawal requirements]'),
        field('Rollback procedure', '[Describe authorized restoration arrangements]')
      ],

      guidance:
        'Material changes to AI tools, prompts, integrations, data categories, workflow scope or oversight arrangements require appropriate reassessment. Do not introduce unapproved changes into operational workflows.'
    },

    // SECTION 20
    {
      title: '20. Management approval and operational authorization',

      instruction:
        'Record the formal management decision concerning adoption and operation of this procedure.',

      fields: [
        field('Management decision', '[Authorize controlled use / Authorize restricted use / Hold / Reject / Suspend]'),
        field('Decision rationale', '[Document evidence supporting the decision]'),
        field('Approved workflow scope', '[Identify authorized activities and systems]'),
        field('Approved operating limitations', '[Document mandatory operating restrictions]'),
        field('Safeguard verification result', '[Record verification result and evidence reference]'),
        field('Unresolved critical risk confirmation', '[Confirm whether unresolved critical risks remain]'),
        field('Training and competency confirmation', '[Reference required competency evidence]'),
        field('Workflow testing confirmation', '[Reference successful workflow validation]'),
        field('Fallback verification confirmation', '[Reference continuity testing evidence]'),
        field('Outstanding corrective actions', '[Identify remaining actions and deadlines]'),
        field('Authorization validity period', '[Define approval start and expiry dates]'),
        field('Suspension conditions', '[Identify conditions invalidating authorization]'),
        field('Responsible workflow owner', '[Identify responsible person]'),
        field('Approved by', '[Enter authorized management representative]'),
        field('Position', '[Enter position]'),
        field('Approval date', '[Enter date]'),
        field('Signature or approval reference', '[Enter signature or documented approval reference]'),
        field('Next management review', '[Enter review date]')
      ],

      guidance:
        'Do not authorize affected operation when essential safeguards are not satisfied or verified, critical risks remain unresolved, mandatory competency or testing requirements are outstanding, or applicable obligations cannot be met. Authorization applies only to the documented scope, conditions and validity period.'
    }

  ],

  closingNote:
    'This Profetix business template provides a customizable framework for documenting and operating AI-assisted business workflows. It is not legal advice, a regulatory compliance certification, an independent security assessment or a guarantee of operational performance. Organizations remain responsible for validating workflow suitability, implementing effective safeguards, maintaining human accountability, complying with applicable obligations and obtaining qualified professional advice where necessary. Review and update this procedure whenever operating conditions, AI technologies, risks or applicable requirements change.'
};
