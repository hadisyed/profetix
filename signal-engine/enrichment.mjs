
import { assessOpportunity } from './scoring.mjs';

// Profetix Commercial Intelligence v0.1

const offerings = {
  starter: {
    tier: 1,
    name: 'AI Business Starter Kit',
    priceCAD: 49
  },
  automation: {
    tier: 2,
    name: 'AI Automation Toolkit',
    priceCAD: 199
  },
  custom: {
    tier: 3,
    name: 'Custom Intelligent Solutions',
    priceCAD: null
  }
};

const profiles = {
  'Administrative automation': {
    painPoints: [
      'Repetitive administrative tasks',
      'Manual data entry',
      'Time-consuming document preparation'
    ],
    solutions: [
      'Document generation workflows',
      'Data entry automation',
      'Administrative AI assistants'
    ],
    benefits: [
      'Reduced repetitive work',
      'Faster document preparation',
      'Improved operational consistency'
    ],
    questions: [
      'How many hours are spent on repetitive tasks?',
      'Which administrative processes are standardized?',
      'What software is currently being used?'
    ],
    offering: 'automation'
  },

  'Customer support automation': {
    painPoints: [
      'Repetitive customer inquiries',
      'Manual ticket classification',
      'Inconsistent response times'
    ],
    solutions: [
      'AI-assisted customer support',
      'Knowledge base workflows',
      'Ticket classification automation'
    ],
    benefits: [
      'Faster response times',
      'Reduced repetitive inquiries',
      'More consistent customer service'
    ],
    questions: [
      'How many inquiries are received weekly?',
      'Which questions occur most frequently?',
      'What customer support platform is used?'
    ],
    offering: 'automation'
  },

  'Marketing automation': {
    painPoints: [
      'Time-consuming content creation',
      'Inconsistent publishing schedules',
      'Manual campaign preparation'
    ],
    solutions: [
      'AI content preparation',
      'Marketing workflow templates',
      'Campaign planning assistance'
    ],
    benefits: [
      'Faster content production',
      'Improved publishing consistency',
      'Reduced campaign preparation time'
    ],
    questions: [
      'Which marketing channels are used?',
      'How much time is spent creating content?',
      'What marketing processes need improvement?'
    ],
    offering: 'starter'
  },

  'Workflow automation': {
    painPoints: [
      'Fragmented operational processes',
      'Manual information transfers',
      'Repetitive coordination tasks'
    ],
    solutions: [
      'Workflow automation',
      'Process documentation',
      'Intelligent system integration'
    ],
    benefits: [
      'Reduced manual coordination',
      'Improved process consistency',
      'Potential operational time savings'
    ],
    questions: [
      'Which workflows involve repetitive steps?',
      'Which systems need to exchange information?',
      'What operational bottlenecks exist?'
    ],
    offering: 'automation'
  }
};

export function enrichOpportunity(signal) {
  if (
    !signal ||
    typeof signal !== 'object' ||
    Array.isArray(signal) ||
    typeof signal.company !== 'string' ||
    !signal.company.trim() ||
    typeof signal.title !== 'string' ||
    !signal.title.trim()
  ) {
    throw new Error('Invalid business signal');
  }

  const match = assessOpportunity(signal.title);

  if (!match) return null;

  const profile = profiles[match.opportunity];

  if (!profile) return null;

  return {
    company: signal.company.trim(),
    signalTitle: signal.title.trim(),
    signalType: 'hiring',

    opportunity: match.opportunity,
    fit: match.fit,

    potentialPainPoints: [...profile.painPoints],
    proposedSolutions: [...profile.solutions],
    potentialBenefits: [...profile.benefits],

    recommendedOffering: {
      ...offerings[profile.offering]
    },

    expansionOffering: {
      ...offerings.custom
    },

    validationQuestions: [...profile.questions],

    evidenceStatus: 'unverified',
    purchasingIntent: 'unknown',
    recommendationStatus: 'hypothesis',

    evidenceLimitations: [
      'Hiring activity does not establish automation demand.',
      'Business pain points require independent validation.',
      'Product suitability requires customer confirmation.',
      'Financial benefits have not been verified.'
    ],

    manualReviewRequired: true,
    outreachAuthorized: false
  };
}

export function enrichOpportunities(signals) {
  if (!Array.isArray(signals)) {
    throw new Error('Signals must be an array');
  }

  return signals
    .map(enrichOpportunity)
    .filter(result => result !== null)
    .sort((a, b) => b.fit - a.fit);
}
