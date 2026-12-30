/**
 * PROFETIX | AI BUSINESS STARTER KIT
 * Fictional Business Implementation Case Study
 *
 * All organizations, personnel, financial figures,
 * evidence references and implementation results
 * are fictional and intended for educational use.
 */

export const companyProfile = {
    caseStudyId: 'NBR-2027',

    fictional: true,

    disclaimer:
        'FICTIONAL COMPLETED EXAMPLE — For illustrative and educational purposes only. This document does not represent an actual client engagement, verified business result or operational authorization.',

    business: {
        name: 'Northbridge Realty Group',
        industry: 'Real Estate Services',
        businessType: 'Residential Real Estate Brokerage',
        location: 'Ontario, Canada',
        employees: 12,
        annualRevenue: 1800000,
        currency: 'CAD',

        description:
            'A fictional independent real estate brokerage providing residential property sales, buyer representation and client support services.',

        services: [
            'Residential property sales',
            'Buyer representation',
            'Property listing preparation',
            'Client inquiry management',
            'Transaction coordination'
        ],

        customerSegments: [
            'Residential property buyers',
            'Residential property sellers',
            'Property investors'
        ]
    },

    personnel: {
        executiveSponsor: {
            name: 'Sarah Mitchell',
            position: 'Managing Director'
        },

        implementationOwner: {
            name: 'Daniel Brooks',
            position: 'Operations Manager'
        },

        technologyOwner: {
            name: 'Alex Morgan',
            position: 'Technology Coordinator'
        },

        privacyOwner: {
            name: 'Rachel Bennett',
            position: 'Privacy and Compliance Lead'
        },

        workflowOwner: {
            name: 'Emma Collins',
            position: 'Administrative Coordinator'
        },

        financialReviewer: {
            name: 'Michael Reed',
            position: 'Finance Manager'
        }
    },

    strategy: {
        vision:
            'Deliver responsive and reliable real estate services through efficient, responsible and human-supervised technology adoption.',

        objectives: [
            {
                id: 'OBJ-001',
                description:
                    'Reduce repetitive administrative workload.',
                metric: 'Weekly administrative hours',
                baseline: 20,
                target: 10,
                unit: 'hours'
            },
            {
                id: 'OBJ-002',
                description:
                    'Improve routine customer inquiry response times.',
                metric: 'Median business-hours response time',
                baseline: 8,
                target: 4,
                unit: 'hours'
            },
            {
                id: 'OBJ-003',
                description:
                    'Reduce property listing preparation time.',
                metric: 'Average preparation time per listing',
                baseline: 60,
                target: 30,
                unit: 'minutes'
            },
            {
                id: 'OBJ-004',
                description:
                    'Maintain human oversight of external AI-assisted communications.',
                metric: 'Required human approval completion',
                baseline: null,
                target: 100,
                unit: 'percent'
            }
        ]
    },

    challenges: [
        'Repetitive manual administrative activities',
        'Inconsistent customer inquiry response times',
        'Time-consuming property listing preparation',
        'Limited standardized workflow documentation',
        'Limited formal AI governance procedures'
    ],

    technology: {
        existingSystems: [
            'Business email platform',
            'Customer relationship management system',
            'Cloud document storage',
            'Spreadsheet software',
            'Property listing management platform'
        ],

        proposedAITool: {
            id: 'TOOL-001',
            name: 'Illustrative Enterprise AI Assistant',
            fictional: true,

            intendedUse:
                'Drafting, summarization and structured administrative assistance.',

            approvalStatus:
                'Subject to documented evaluation and authorization',

            restrictions: [
                'No unauthorized personal information',
                'No confidential transaction documents',
                'No autonomous external communications',
                'No independent legal or financial advice',
                'Mandatory human review before external use'
            ]
        }
    },

    opportunities: [
        {
            id: 'OPP-001',
            name: 'AI-assisted administrative workflow',
            processId: 'PROC-001',
            priority: 'Primary pilot candidate'
        },
        {
            id: 'OPP-002',
            name: 'AI-assisted customer inquiry drafting',
            processId: 'PROC-002',
            priority: 'Future evaluation'
        },
        {
            id: 'OPP-003',
            name: 'AI-assisted property listing preparation',
            processId: 'PROC-003',
            priority: 'Future evaluation'
        }
    ],

    processes: [
        {
            id: 'PROC-001',
            name: 'Routine administrative document preparation',
            owner: 'Emma Collins',
            weeklyHours: 20
        },
        {
            id: 'PROC-002',
            name: 'Customer inquiry response preparation',
            owner: 'Daniel Brooks'
        },
        {
            id: 'PROC-003',
            name: 'Property listing preparation',
            owner: 'Emma Collins'
        }
    ],

    financialAssumptions: {
        currency: 'CAD',

        baselineWeeklyHours: 20,
        targetWeeklyHours: 10,
        workingWeeksPerYear: 52,
        fullyLoadedHourlyLabourCost: 35,

        implementationBudget: 1500,

        initialCosts: {
            workflowConfiguration: 500,
            employeeTraining: 300,
            testingAndValidation: 200
        },

        monthlyCosts: {
            softwareSubscription: 60,
            technicalMaintenance: 40
        },

        additionalWeeklyOversightHours: 1,

        confirmedCashSavings: 0,

        evidenceStatus: 'Illustrative projection'
    },

    pilot: {
        id: 'PILOT-001',
        opportunityId: 'OPP-001',
        processId: 'PROC-001',
        toolId: 'TOOL-001',

        name: 'AI-Assisted Administrative Workflow Pilot',

        scope:
            'AI-assisted preparation of routine administrative documents using approved non-sensitive information.',

        excludedActivities: [
            'Autonomous customer communications',
            'Processing confidential transaction records',
            'Contract preparation without qualified review',
            'Independent legal or financial decisions',
            'Unapproved system integrations'
        ],

        participants: [
            'Daniel Brooks',
            'Emma Collins',
            'Alex Morgan'
        ],

        durationWeeks: 4,

        baselineStart: '2027-01-04',
        baselineEnd: '2027-01-31',

        plannedStart: '2027-02-01',
        plannedEnd: '2027-02-28',

        evaluationDate: '2027-03-01',

        status: 'Illustrative planned pilot'
    },

    governance: {
        policyId: 'GOV-001',
        riskAssessmentId: 'RISK-ASSESS-001',
        procedureId: 'SOP-001',

        requiredSafeguards: [
            'Authorized AI tools',
            'Appropriate information handling',
            'Required privacy safeguards',
            'Appropriate security controls',
            'Authorized system access',
            'Human oversight and approval',
            'Incident response arrangements',
            'Manual fallback capability',
            'Applicable legal and contractual requirements'
        ],

        prohibitedActivities: [
            'Unauthorized disclosure of confidential information',
            'Unapproved processing of personal information',
            'Unsupervised external communications',
            'Fabrication of business records',
            'Bypassing required human approvals',
            'Use of unauthorized AI tools'
        ]
    },

    references: {
        strategy: 'STRAT-001',
        processAssessment: 'PROCESS-ASSESS-001',
        opportunityAssessment: 'OPPORTUNITY-ASSESS-001',
        toolEvaluation: 'TOOL-EVAL-001',
        pilotPlan: 'PILOT-001',
        performanceEvaluation: 'PERF-001',
        governancePolicy: 'GOV-001',
        riskAssessment: 'RISK-ASSESS-001',
        operatingProcedure: 'SOP-001'
    },

    documentControl: {
        version: '1.0',
        preparationDate: '2027-01-04',
        scheduledReviewDate: '2027-04-01',
        classification: 'Fictional educational example'
    }
};

/**
 * Calculate projected financial outcomes from
 * the shared fictional business assumptions.
 */

export function calculateProjectedValue(
    assumptions = companyProfile.financialAssumptions
) {
    const grossWeeklyHoursReclaimed =
        assumptions.baselineWeeklyHours -
        assumptions.targetWeeklyHours;

    const netWeeklyHoursReclaimed =
        grossWeeklyHoursReclaimed -
        assumptions.additionalWeeklyOversightHours;

    const annualHoursReclaimed =
        netWeeklyHoursReclaimed *
        assumptions.workingWeeksPerYear;

    const annualProductivityValue =
        annualHoursReclaimed *
        assumptions.fullyLoadedHourlyLabourCost;

    const initialImplementationCost =
        Object.values(assumptions.initialCosts)
            .reduce((total, cost) => total + cost, 0);

    const monthlyOperatingCost =
        Object.values(assumptions.monthlyCosts)
            .reduce((total, cost) => total + cost, 0);

    const annualOperatingCost =
        monthlyOperatingCost * 12;

    const firstYearTotalCost =
        initialImplementationCost +
        annualOperatingCost;

    const firstYearNetEconomicValue =
        annualProductivityValue -
        firstYearTotalCost;

    const economicROI =
        firstYearTotalCost > 0
            ? (
                firstYearNetEconomicValue /
                firstYearTotalCost
            ) * 100
            : null;

    const firstYearNetCashBenefit =
        assumptions.confirmedCashSavings -
        firstYearTotalCost;

    const cashROI =
        firstYearTotalCost > 0
            ? (
                firstYearNetCashBenefit /
                firstYearTotalCost
            ) * 100
            : null;

    return {
        currency: assumptions.currency,
        grossWeeklyHoursReclaimed,
        netWeeklyHoursReclaimed,
        annualHoursReclaimed,
        annualProductivityValue,
        initialImplementationCost,
        monthlyOperatingCost,
        annualOperatingCost,
        firstYearTotalCost,
        firstYearNetEconomicValue,
        economicROI,
        confirmedCashSavings:
            assumptions.confirmedCashSavings,
        firstYearNetCashBenefit,
        cashROI,
        evidenceStatus: 'Illustrative projection',

        disclaimer:
            'Productivity value represents estimated reclaimed labour capacity, not confirmed cash savings. All results are fictional projections.'
    };
}

export const projectedValue =
    calculateProjectedValue();