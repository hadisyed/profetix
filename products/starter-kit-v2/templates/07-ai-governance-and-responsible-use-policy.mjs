const field = (label, placeholder) => ({
  label,
  placeholder
});

const blankRows = (count, values) =>
  Array.from({ length: count }, () => [...values]);

export const template = {
  id: '07-ai-governance-and-responsible-use-policy',

  title: 'AI Governance and Responsible Use Policy',

  filename:
    'Profetix-AI-Governance-and-Responsible-Use-Policy.docx',

  version: '2.0',

  description:
    'Establish a structured organizational framework for the responsible, secure, transparent and accountable use of artificial intelligence. Define approved operating practices, governance responsibilities, essential safeguards and management review requirements.',

  sections: [

    // SECTION 01

    {
      title: '1. Business and policy identification',

      instruction:
        'Identify the organization, policy ownership and applicable document control information.',

      fields: [
        field(
          'Business name',
          '[Enter registered or operating business name]'
        ),
        field(
          'Industry',
          '[Enter industry or business sector]'
        ),
        field(
          'Policy reference',
          '[Enter internal policy identifier]'
        ),
        field(
          'Internal policy version',
          '[Enter version number]'
        ),
        field(
          'Policy owner',
          '[Enter responsible person or department]'
        ),
        field(
          'Executive sponsor',
          '[Enter management representative]'
        ),
        field(
          'Prepared by',
          '[Enter name and position]'
        ),
        field(
          'Preparation date',
          '[Enter date]'
        ),
        field(
          'Effective date',
          '[Enter approved effective date]'
        ),
        field(
          'Next scheduled review',
          '[Enter review date]'
        )
      ],

      guidance:
        'This template becomes an organizational policy only after appropriate customization, review, approval and communication.'
    },

    // SECTION 02

    {
      title: '2. Policy purpose and scope',

      instruction:
        'Define why the policy exists and identify the people, systems and activities covered by it.',

      fields: [
        field(
          'Policy purpose',
          '[Describe the intended governance outcomes]'
        ),
        field(
          'Business objectives',
          '[Describe the objectives supported by responsible AI adoption]'
        ),
        field(
          'Covered departments',
          '[Identify applicable departments and business units]'
        ),
        field(
          'Covered personnel',
          '[Identify employees, contractors and other authorized users]'
        ),
        field(
          'Covered technologies',
          '[Identify AI tools, integrations and automated workflows]'
        ),
        field(
          'Applicable business activities',
          '[Identify activities governed by this policy]'
        ),
        field(
          'Geographic and jurisdictional scope',
          '[Identify applicable operating locations and jurisdictions]'
        ),
        field(
          'Related organizational policies',
          '[Reference privacy, security, employment and other relevant policies]'
        ),
        field(
          'Scope limitations',
          '[Document exclusions and their justification]'
        )
      ],

      guidance:
        'The policy should cover AI use through both organization-managed systems and external services used for business purposes.'
    },

    // SECTION 03

    {
      title: '3. AI governance principles',

      instruction:
        'Define how each governance principle will be implemented within the organization.',

      table: {
        headers: [
          'Governance principle',
          'Organizational commitment',
          'Responsible owner'
        ],

        percentages: [30, 45, 25],

        editableColumns: [1, 2],

        rows: [
          [
            'Business value',
            '[Define expected business benefits]',
            '[Owner]'
          ],
          [
            'Human accountability',
            '[Define human decision-making responsibilities]',
            '[Owner]'
          ],
          [
            'Privacy and confidentiality',
            '[Define information protection commitments]',
            '[Owner]'
          ],
          [
            'Security and reliability',
            '[Define technical and operational safeguards]',
            '[Owner]'
          ],
          [
            'Fairness and non-discrimination',
            '[Define fairness review practices]',
            '[Owner]'
          ],
          [
            'Transparency',
            '[Define disclosure and documentation practices]',
            '[Owner]'
          ],
          [
            'Accuracy and verification',
            '[Define output validation requirements]',
            '[Owner]'
          ],
          [
            'Continuous improvement',
            '[Define monitoring and improvement practices]',
            '[Owner]'
          ]
        ]
      },

      guidance:
        'AI systems support organizational activities but do not replace the accountability of authorized personnel.'
    },

    // SECTION 04

    {
      title: '4. Roles and responsibilities',

      instruction:
        'Assign governance responsibilities to appropriate personnel. Smaller organizations may assign multiple responsibilities to one qualified person.',

      table: {
        headers: [
          'Governance role',
          'Assigned person',
          'Responsibilities'
        ],

        percentages: [30, 25, 45],

        editableColumns: [1, 2],

        rows: [
          [
            'Executive sponsor',
            '[Name or position]',
            '[Approval and strategic oversight]'
          ],
          [
            'Policy owner',
            '[Name or position]',
            '[Policy maintenance and monitoring]'
          ],
          [
            'Technology owner',
            '[Name or position]',
            '[Technical evaluation and system controls]'
          ],
          [
            'Privacy representative',
            '[Name or position]',
            '[Information handling and privacy review]'
          ],
          [
            'Security representative',
            '[Name or position]',
            '[Security controls and incident coordination]'
          ],
          [
            'Business process owner',
            '[Name or position]',
            '[Workflow performance and operational oversight]'
          ],
          [
            'Authorized AI users',
            '[Personnel or department]',
            '[Responsible use and issue reporting]'
          ]
        ]
      },

      fields: [
        field(
          'Governance escalation authority',
          '[Identify the final escalation authority]'
        ),
        field(
          'Responsibility delegation process',
          '[Describe how responsibilities may be delegated]'
        ),
        field(
          'Absence and continuity arrangements',
          '[Identify alternate responsible personnel]'
        )
      ],

      guidance:
        'Assign responsibilities explicitly. Delegating an activity to an AI system does not transfer organizational accountability.'
    },

    // SECTION 05

    {
      title: '5. Authorized AI tools register',

      instruction:
        'Record AI tools approved for organizational use, including their permitted purposes and operating limitations. Reference the AI Tool Evaluation and Selection template where applicable.',

      table: {
        headers: [
          'Tool or reference ID',
          'Permitted purpose',
          'Operating restrictions',
          'Approval status',
          'Owner'
        ],

        percentages: [20, 25, 25, 15, 15],

        editableColumns: [0, 1, 2, 3, 4],

        rows: blankRows(5, [
          '[Tool / ID]',
          '[Approved purpose]',
          '[Restrictions]',
          '[Status]',
          '[Owner]'
        ])
      },

      fields: [
        field(
          'Tool approval procedure',
          '[Describe evaluation and approval requirements]'
        ),
        field(
          'Vendor review requirements',
          '[Define privacy, security and contractual review requirements]'
        ),
        field(
          'Approved account requirements',
          '[Define permitted account types and access arrangements]'
        ),
        field(
          'Tool reassessment procedure',
          '[Define when existing tools must be reassessed]'
        ),
        field(
          'Tool withdrawal procedure',
          '[Describe how authorization and access are revoked]'
        )
      ],

      guidance:
        'Use approval statuses such as Approved, Restricted, Under review or Prohibited. A tool under review is not authorized for operational use.'
    },

    // SECTION 06

    {
      title: '6. Acceptable AI usage',

      instruction:
        'Define permitted AI activities and the controls required before employees may use AI for those activities.',

      table: {
        headers: [
          'Business activity',
          'Permitted conditions',
          'Required review'
        ],

        percentages: [30, 40, 30],

        editableColumns: [1, 2],

        rows: [
          [
            'Content drafting',
            '[Define permitted content and information]',
            '[Review requirements]'
          ],
          [
            'Business research',
            '[Define approved research activities]',
            '[Source verification]'
          ],
          [
            'Administrative assistance',
            '[Define permitted administrative tasks]',
            '[Accuracy checks]'
          ],
          [
            'Data analysis',
            '[Define approved datasets and tools]',
            '[Validation requirements]'
          ],
          [
            'Customer communication',
            '[Define permitted communication activities]',
            '[Human approval requirements]'
          ],
          [
            'Workflow automation',
            '[Define approved processes and limits]',
            '[Operational monitoring]'
          ],
          [
            'Software development',
            '[Define permitted development activities]',
            '[Code and security review]'
          ]
        ]
      },

      fields: [
        field(
          'Additional permitted activities',
          '[Identify other authorized activities]'
        ),
        field(
          'Employee authorization requirements',
          '[Define training and approval prerequisites]'
        ),
        field(
          'External publication requirements',
          '[Define review and disclosure requirements]'
        )
      ],

      guidance:
        'An activity listed in this section is not automatically authorized. Applicable tool approvals, safeguards and operating restrictions must also be satisfied.'
    },

    // SECTION 07

    {
      title: '7. Prohibited and restricted AI usage',

      instruction:
        'Establish mandatory boundaries for AI use and identify activities requiring additional assessment or explicit authorization.',

      table: {
        headers: [
          'Activity',
          'Required restriction',
          'Enforcement owner'
        ],

        percentages: [35, 40, 25],

        editableColumns: [2],

        rows: [
          [
            'Unauthorized disclosure of confidential information',
            'Prohibited',
            '[Owner]'
          ],
          [
            'Use of unapproved AI tools for business operations',
            'Prohibited until authorized',
            '[Owner]'
          ],
          [
            'Circumvention of security or access controls',
            'Prohibited',
            '[Owner]'
          ],
          [
            'Deceptive impersonation or fabricated evidence',
            'Prohibited',
            '[Owner]'
          ],
          [
            'Unlawful or discriminatory activities',
            'Prohibited',
            '[Owner]'
          ],
          [
            'Unreviewed high-impact decisions affecting individuals',
            'Prohibited',
            '[Owner]'
          ],
          [
            'Autonomous financial or contractual commitments',
            'Restricted; explicit authorization required',
            '[Owner]'
          ],
          [
            'Processing sensitive personal information',
            'Restricted; appropriate safeguards and lawful authority required',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field(
          'Additional prohibited activities',
          '[Document organization-specific prohibitions]'
        ),
        field(
          'Additional restricted activities',
          '[Document activities requiring additional controls]'
        ),
        field(
          'Restricted-use approval authority',
          '[Identify authorized decision-maker]'
        ),
        field(
          'Enforcement and escalation procedure',
          '[Describe the response to policy violations]'
        )
      ],

      guidance:
        'Management authorization cannot override applicable law, contractual obligations or mandatory security and privacy requirements.'
    },

    // SECTION 08

    {
      title: '8. Data privacy and confidentiality',

      instruction:
        'Define the information that may be processed by AI systems and the safeguards required throughout the information lifecycle.',

      table: {
        headers: [
          'Information category',
          'Permitted handling',
          'Required controls'
        ],

        percentages: [30, 35, 35],

        editableColumns: [1, 2],

        rows: [
          [
            'Public information',
            '[Define permitted use]',
            '[Required controls]'
          ],
          [
            'Internal business information',
            '[Define permitted use]',
            '[Required controls]'
          ],
          [
            'Confidential business information',
            '[Define permitted use]',
            '[Required controls]'
          ],
          [
            'Personal information',
            '[Define permitted use]',
            '[Required controls]'
          ],
          [
            'Sensitive personal information',
            '[Define permitted use]',
            '[Required controls]'
          ],
          [
            'Credentials and security secrets',
            '[Define prohibited or tightly controlled handling]',
            '[Required controls]'
          ]
        ]
      },

      fields: [
        field(
          'Information classification procedure',
          '[Describe how information is classified before AI use]'
        ),
        field(
          'Data minimization requirements',
          '[Define how unnecessary information is excluded]'
        ),
        field(
          'Lawful processing requirements',
          '[Identify applicable lawful authority and consent requirements]'
        ),
        field(
          'De-identification requirements',
          '[Define appropriate anonymization or redaction practices]'
        ),
        field(
          'Vendor data processing requirements',
          '[Define contractual and processing safeguards]'
        ),
        field(
          'Data retention and deletion',
          '[Define retention periods and deletion procedures]'
        ),
        field(
          'Cross-border processing requirements',
          '[Identify applicable restrictions and review requirements]'
        ),
        field(
          'Privacy assessment requirements',
          '[Define when additional privacy assessment is required]'
        )
      ],

      guidance:
        'Do not enter confidential or personal information into an AI service unless the specific use, tool, processing arrangements and required safeguards have been appropriately authorized.'
    },

    // SECTION 09

    {
      title: '9. Security and access management',

      instruction:
        'Establish technical and administrative controls for AI systems, accounts, integrations and automated workflows.',

      table: {
        headers: [
          'Security control',
          'Implementation requirement',
          'Responsible owner'
        ],

        percentages: [30, 45, 25],

        editableColumns: [1, 2],

        rows: [
          [
            'Identity and authentication',
            '[Define authentication requirements]',
            '[Owner]'
          ],
          [
            'Least-privilege access',
            '[Define role-based access restrictions]',
            '[Owner]'
          ],
          [
            'Account lifecycle management',
            '[Define account creation and removal procedures]',
            '[Owner]'
          ],
          [
            'Credential protection',
            '[Define secure secret management]',
            '[Owner]'
          ],
          [
            'System integration security',
            '[Define integration approval and testing]',
            '[Owner]'
          ],
          [
            'Security monitoring',
            '[Define logging and monitoring requirements]',
            '[Owner]'
          ],
          [
            'Vulnerability management',
            '[Define assessment and remediation requirements]',
            '[Owner]'
          ],
          [
            'Backup and recovery',
            '[Define recovery and continuity arrangements]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field(
          'Access approval procedure',
          '[Describe how access is requested and authorized]'
        ),
        field(
          'Access review frequency',
          '[Define periodic access review requirements]'
        ),
        field(
          'Integration operating limits',
          '[Define permitted system permissions and automated actions]'
        ),
        field(
          'Untrusted content handling',
          '[Define safeguards against malicious or misleading external instructions]'
        ),
        field(
          'Emergency access suspension',
          '[Describe how access and automated actions can be suspended]'
        )
      ],

      guidance:
        'AI-generated instructions and external content must not automatically receive authority to access systems, disclose information or execute consequential actions.'
    },

    // SECTION 10

    {
      title: '10. Human oversight and output verification',

      instruction:
        'Define human review requirements according to the consequences, reliability and risk of each AI-supported activity.',

      table: {
        headers: [
          'Activity or workflow',
          'Verification requirement',
          'Approval authority',
          'Evidence retained'
        ],

        percentages: [25, 35, 20, 20],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(5, [
          '[Activity]',
          '[Verification procedure]',
          '[Reviewer]',
          '[Evidence]'
        ])
      },

      fields: [
        field(
          'Accuracy verification requirements',
          '[Define factual and numerical validation procedures]'
        ),
        field(
          'Source verification requirements',
          '[Define how supporting information is verified]'
        ),
        field(
          'Fairness and bias review',
          '[Define appropriate fairness assessment procedures]'
        ),
        field(
          'High-impact decision controls',
          '[Define meaningful human review and escalation requirements]'
        ),
        field(
          'Customer-facing output approval',
          '[Define review requirements before external distribution]'
        ),
        field(
          'Manual fallback procedure',
          '[Describe how operations continue when AI is unavailable or unreliable]'
        ),
        field(
          'Stop-use criteria',
          '[Define circumstances requiring suspension of AI use]'
        )
      ],

      guidance:
        'AI-generated outputs may be inaccurate, incomplete, biased or misleading. Reviewers must have sufficient knowledge, authority and time to challenge or reject outputs.'
    },

    // SECTION 11

    {
      title: '11. Employee training and awareness',

      instruction:
        'Establish training requirements for personnel using, supervising or managing AI systems.',

      table: {
        headers: [
          'Training topic',
          'Target personnel',
          'Completion evidence',
          'Review frequency'
        ],

        percentages: [30, 25, 25, 20],

        editableColumns: [1, 2, 3],

        rows: [
          [
            'AI capabilities and limitations',
            '[Personnel]',
            '[Evidence]',
            '[Frequency]'
          ],
          [
            'Acceptable and prohibited use',
            '[Personnel]',
            '[Evidence]',
            '[Frequency]'
          ],
          [
            'Privacy and confidentiality',
            '[Personnel]',
            '[Evidence]',
            '[Frequency]'
          ],
          [
            'Security and access controls',
            '[Personnel]',
            '[Evidence]',
            '[Frequency]'
          ],
          [
            'Output verification and human oversight',
            '[Personnel]',
            '[Evidence]',
            '[Frequency]'
          ],
          [
            'Incident identification and reporting',
            '[Personnel]',
            '[Evidence]',
            '[Frequency]'
          ]
        ]
      },

      fields: [
        field(
          'Training owner',
          '[Identify responsible person]'
        ),
        field(
          'Initial training requirements',
          '[Define training required before authorization]'
        ),
        field(
          'Refresher training requirements',
          '[Define periodic and change-triggered training]'
        ),
        field(
          'Competency verification',
          '[Describe how understanding is evaluated]'
        ),
        field(
          'Policy acknowledgment procedure',
          '[Describe how personnel acknowledge the policy]'
        )
      ],

      guidance:
        'Training should be proportionate to the responsibilities and risks associated with each authorized role.'
    },

    // SECTION 12

    {
      title: '12. Incident reporting and corrective action',

      instruction:
        'Define how suspected AI-related incidents are reported, contained, investigated and resolved.',

      table: {
        headers: [
          'Incident response stage',
          'Required action',
          'Responsible owner'
        ],

        percentages: [25, 50, 25],

        editableColumns: [1, 2],

        rows: [
          [
            'Identification',
            '[Recognize and document the suspected incident]',
            '[Owner]'
          ],
          [
            'Reporting',
            '[Notify the designated incident contact]',
            '[Owner]'
          ],
          [
            'Containment',
            '[Limit harm and suspend affected activities where necessary]',
            '[Owner]'
          ],
          [
            'Assessment',
            '[Evaluate severity, scope and affected parties]',
            '[Owner]'
          ],
          [
            'Investigation',
            '[Preserve evidence and determine contributing factors]',
            '[Owner]'
          ],
          [
            'Corrective action',
            '[Implement appropriate remediation]',
            '[Owner]'
          ],
          [
            'Recovery',
            '[Verify safeguards and authorize controlled restoration]',
            '[Owner]'
          ],
          [
            'Lessons learned',
            '[Review the incident and improve controls]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field(
          'Primary incident reporting contact',
          '[Enter designated contact and reporting channel]'
        ),
        field(
          'Alternate incident contact',
          '[Enter alternate contact]'
        ),
        field(
          'Severity classification procedure',
          '[Define incident severity and escalation criteria]'
        ),
        field(
          'Internal reporting deadlines',
          '[Define reporting and escalation timeframes]'
        ),
        field(
          'External notification requirements',
          '[Identify applicable legal and contractual obligations]'
        ),
        field(
          'Evidence preservation procedure',
          '[Describe secure evidence handling and retention]'
        ),
        field(
          'Recovery authorization authority',
          '[Identify who may approve restoration]'
        )
      ],

      guidance:
        'Suspend affected activities when necessary to prevent further harm. Restoration requires verified corrective action, appropriate safeguards and authorized approval.'
    },

    // SECTION 13

    {
      title: '13. Essential safeguards verification',

      instruction:
        'Evaluate whether the essential safeguards required for responsible AI use have been implemented and supported by appropriate evidence.',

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
          'Assessment scope',
          '[Identify systems and activities assessed]'
        ),
        field(
          'Unresolved critical risks',
          '[Identify unresolved risks or record none with supporting evidence]'
        ),
        field(
          'Required corrective actions',
          '[Describe actions required before authorization]'
        ),
        field(
          'Safeguard verification owner',
          '[Identify responsible reviewer]'
        ),
        field(
          'Verification date',
          '[Enter assessment date]'
        ),
        field(
          'Reassessment date',
          '[Enter next assessment date]'
        )
      ],

      guidance:
        'Use Satisfied, Not satisfied or Unverified. Missing or insufficient evidence must not be treated as confirmation. Hold new implementation or suspend affected existing use when essential safeguards are not satisfied or verified, or critical risks remain unresolved.'
    },

    // SECTION 14

    {
      title: '14. Compliance and policy exceptions',

      instruction:
        'Identify applicable obligations and establish a controlled procedure for reviewing requests for policy exceptions.',

      table: {
        headers: [
          'Requirement or obligation',
          'Applicability',
          'Required action',
          'Owner'
        ],

        percentages: [30, 20, 35, 15],

        editableColumns: [0, 1, 2, 3],

        rows: blankRows(5, [
          '[Requirement]',
          '[Applicability]',
          '[Required action]',
          '[Owner]'
        ])
      },

      fields: [
        field(
          'Applicable legal requirements',
          '[Identify relevant laws and regulations]'
        ),
        field(
          'Applicable contractual requirements',
          '[Identify customer, supplier and partner obligations]'
        ),
        field(
          'Industry-specific requirements',
          '[Identify relevant sector obligations]'
        ),
        field(
          'Professional review requirements',
          '[Define when qualified legal, privacy or security advice is required]'
        ),
        field(
          'Exception request procedure',
          '[Describe required justification and supporting evidence]'
        ),
        field(
          'Exception approval authority',
          '[Identify authorized reviewer]'
        ),
        field(
          'Exception duration and review',
          '[Define expiry and reassessment requirements]'
        ),
        field(
          'Exception documentation',
          '[Define required records and compensating controls]'
        )
      ],

      guidance:
        'Exceptions must be documented, risk-assessed, time-limited and explicitly authorized. Exceptions cannot waive applicable legal obligations or essential safeguards.'
    },

    // SECTION 15

    {
      title: '15. Policy monitoring and periodic review',

      instruction:
        'Define how governance performance will be monitored and how the policy will be maintained as business requirements and AI technologies evolve.',

      table: {
        headers: [
          'Monitoring activity',
          'Review frequency',
          'Evidence or metric',
          'Owner'
        ],

        percentages: [30, 20, 30, 20],

        editableColumns: [1, 2, 3],

        rows: [
          [
            'Authorized tool review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Access and permissions review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Safeguard verification',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Employee training review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Incident and corrective action review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'AI performance and reliability review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Legal and contractual review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ],
          [
            'Policy effectiveness review',
            '[Frequency]',
            '[Evidence]',
            '[Owner]'
          ]
        ]
      },

      fields: [
        field(
          'Policy review frequency',
          '[Define scheduled review interval]'
        ),
        field(
          'Unscheduled review triggers',
          '[Identify incidents, technology changes and regulatory developments]'
        ),
        field(
          'Performance reporting procedure',
          '[Define how governance findings are reported]'
        ),
        field(
          'Corrective action tracking',
          '[Define how improvements are assigned and monitored]'
        ),
        field(
          'Policy amendment procedure',
          '[Describe review, approval and communication of changes]'
        ),
        field(
          'Document retention requirements',
          '[Define retention of policy versions and review records]'
        )
      ],

      guidance:
        'Review governance arrangements whenever material changes occur. A scheduled review date does not remove the need to respond to emerging risks.'
    },

    // SECTION 16

    {
      title: '16. Management approval and authorization',

      instruction:
        'Record the formal management decision concerning adoption of the policy, including any outstanding requirements and implementation limitations.',

      fields: [
        field(
          'Management decision',
          '[Approve / Revise and resubmit / Hold / Reject]'
        ),
        field(
          'Decision rationale',
          '[Document the reasons for the decision]'
        ),
        field(
          'Outstanding requirements',
          '[Identify unresolved requirements and corrective actions]'
        ),
        field(
          'Approved organizational scope',
          '[Identify departments and activities covered]'
        ),
        field(
          'Approved operating limitations',
          '[Document applicable restrictions]'
        ),
        field(
          'Policy communication plan',
          '[Describe how the approved policy will be communicated]'
        ),
        field(
          'Implementation owner',
          '[Identify responsible person]'
        ),
        field(
          'Implementation deadline',
          '[Enter target date]'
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
          '[Enter date]'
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
        'Approval of this policy does not independently authorize individual AI tools, integrations, pilots or production deployments. Each activity must satisfy its applicable approval requirements, operating limitations and essential safeguards.'
    }

  ],

  closingNote:
    'This Profetix business template provides a customizable framework for AI governance and responsible use. It is not legal advice, a regulatory compliance certification or an independent security assessment. Organizations remain responsible for evaluating applicable obligations, implementing appropriate safeguards, maintaining human accountability and obtaining qualified professional advice where necessary. Review and update this policy as organizational requirements, AI technologies and applicable obligations evolve.'
};