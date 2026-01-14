
import { MSCStrand, Topic, UserProfile, UserRole } from './types';

export const TERMS = ['1.1', '1.2', '2.1', '2.2', '3.1', '3.2'];

export const CURRICULUM_TOPICS: Topic[] = [
  // --- YEAR 7 ---
  { id: 'y7-21-w1', yearGroup: 'YR7', term: '2.1', week: 1, title: 'Project: Physical Health', description: 'To create awareness about Physical Health through project-based learning.', strand: MSCStrand.CULTURAL },
  { id: 'y7-21-w3a', yearGroup: 'YR7', term: '2.1', week: 3, title: 'Impact of the Renaissance', description: 'Analyse the impact of the Renaissance on European society.', strand: MSCStrand.SOCIAL },
  { id: 'y7-21-w3b', yearGroup: 'YR7', term: '2.1', week: 3, title: 'The Printing Press', description: 'Historical and economic impact of the invention of mass printing.', strand: MSCStrand.SOCIAL },
  { id: 'y7-21-w4a', yearGroup: 'YR7', term: '2.1', week: 4, title: 'Tolerance & Diversity', description: 'Demonstrate respect for the beliefs, values, and traditions of others.', strand: MSCStrand.SOCIAL },
  { id: 'y7-21-w5', yearGroup: 'YR7', term: '2.1', week: 5, title: 'Age of Discovery', description: 'Social and economic causes of the exploration and discovery of new territories.', strand: MSCStrand.SOCIAL },
  { id: 'y7-21-w6', yearGroup: 'YR7', term: '2.1', week: 6, title: 'Retrieval Practice', description: 'Consolidate and reflect on learning progress across the studied topics.', strand: MSCStrand.MORAL },
  { id: 'y7-22-w7', yearGroup: 'YR7', term: '2.2', week: 7, title: 'Fur and Spice Trades', description: 'Economic causes and effects of historical trade routes.', strand: MSCStrand.SOCIAL },
  { id: 'y7-22-w8', yearGroup: 'YR7', term: '2.2', week: 8, title: 'History of Gold', description: 'Economic issues and implications associated with using gold as currency.', strand: MSCStrand.SOCIAL },
  { id: 'y7-22-w9', yearGroup: 'YR7', term: '2.2', week: 9, title: 'Age of Sailing', description: 'Daily life and experiences of sailors during the 15th and 16th centuries.', strand: MSCStrand.SOCIAL },
  { id: 'y7-22-w10', yearGroup: 'YR7', term: '2.2', week: 10, title: 'East India Company', description: 'Role of trading companies in shaping global economies.', strand: MSCStrand.SOCIAL },
  { id: 'y7-22-w11', yearGroup: 'YR7', term: '2.2', week: 11, title: 'Museums in the UAE', description: 'Evaluating the role of museums in preserving national cultural heritage.', strand: MSCStrand.CULTURAL },
  { id: 'y7-22-w12', yearGroup: 'YR7', term: '2.2', week: 12, title: 'Government Functions', description: 'Responsibilities of political leaders and public servants in the UAE.', strand: MSCStrand.SOCIAL },

  // --- YEAR 8 ---
  { id: 'y8-21-w1', yearGroup: 'YR8', term: '2.1', week: 1, title: 'Geography of South Asia', description: 'Characteristics of places including natural and human features.', strand: MSCStrand.CULTURAL },
  { id: 'y8-21-w2', yearGroup: 'YR8', term: '2.1', week: 2, title: 'Ancient Civilisations of South Asia', description: 'Harappan city-states and Mohenjo-Daro along the Indus River.', strand: MSCStrand.CULTURAL },
  { id: 'y8-21-w3', yearGroup: 'YR8', term: '2.1', week: 3, title: 'Mauryan & Gupta Empires', description: 'Development of early Indian society and culture during major empires.', strand: MSCStrand.SOCIAL },
  { id: 'y8-21-w4', yearGroup: 'YR8', term: '2.1', week: 4, title: 'Understanding Globalisation', description: 'Concept of globalisation and its influence worldwide.', strand: MSCStrand.SOCIAL },
  { id: 'y8-21-w5', yearGroup: 'YR8', term: '2.1', week: 5, title: 'Factors of Globalisation', description: 'Trade freedom, transport, and labour availability in a global context.', strand: MSCStrand.SOCIAL },
  { id: 'y8-22-w6', yearGroup: 'YR8', term: '2.2', week: 6, title: 'Globalisation and the UAE', description: 'UAE as a transport hub and its rapid growth in a connected world.', strand: MSCStrand.SOCIAL },
  { id: 'y8-22-w7', yearGroup: 'YR8', term: '2.2', week: 7, title: 'Arrival of Islamic Civilisation', description: 'Delhi Sultanate and the influence on Indian political and social systems.', strand: MSCStrand.SOCIAL },
  { id: 'y8-22-w8', yearGroup: 'YR8', term: '2.2', week: 8, title: 'Life Necessities', description: 'Human needs and wants in relation to human dignity.', strand: MSCStrand.SOCIAL },
  { id: 'y8-22-w9', yearGroup: 'YR8', term: '2.2', week: 9, title: 'Value of Human Life', description: 'Commitment to protecting life through civic engagement and ethics.', strand: MSCStrand.MORAL },
  { id: 'y8-22-w10', yearGroup: 'YR8', term: '2.2', week: 10, title: 'Term Project: South Asia', description: 'Research on cultural richness, economic growth, and challenges.', strand: MSCStrand.CULTURAL },

  // --- YEAR 9 ---
  { id: 'y9-21-w1', yearGroup: 'YR9', term: '2.1', week: 1, title: 'Indigenous People of North America', description: 'Geographical features and natural resources of the continent.', strand: MSCStrand.SOCIAL },
  { id: 'y9-21-w3', yearGroup: 'YR9', term: '2.1', week: 3, title: 'Majlis: Consultation', description: 'Traditional political heritage based on consensus in the UAE.', strand: MSCStrand.MORAL },
  { id: 'y9-21-w4', yearGroup: 'YR9', term: '2.1', week: 4, title: 'Colonial North America', description: 'Settlement by various European colonists and its historical impact.', strand: MSCStrand.SOCIAL },
  { id: 'y9-21-w5', yearGroup: 'YR9', term: '2.1', week: 5, title: 'Sheikh Zayed & FNC', description: 'Traditional political heritage influencing modern governance.', strand: MSCStrand.MORAL },
  { id: 'y9-22-w6', yearGroup: 'YR9', term: '2.2', week: 6, title: 'American Civil War', description: 'Long-term influence of reconstruction and the abolition of slavery.', strand: MSCStrand.SOCIAL },
  { id: 'y9-22-w7', yearGroup: 'YR9', term: '2.2', week: 7, title: 'Modern Canada', description: 'Creation of the Dominion of Canada and its importance in the world.', strand: MSCStrand.SOCIAL },
  { id: 'y9-22-w8', yearGroup: 'YR9', term: '2.2', week: 8, title: 'Consultative Governance UAE', description: 'Understanding governance processes focusing on achieving consensus.', strand: MSCStrand.MORAL },
  { id: 'y9-22-w9', yearGroup: 'YR9', term: '2.2', week: 9, title: 'South America', description: 'Evaluating landforms and features using political maps and data.', strand: MSCStrand.SOCIAL },
  { id: 'y9-22-w10', yearGroup: 'YR9', term: '2.2', week: 10, title: 'Project: Civilisations', description: 'Collaborative exploration of American civilisations.', strand: MSCStrand.SOCIAL },
  { id: 'y9-22-w11', yearGroup: 'YR9', term: '2.2', week: 11, title: 'Government & Tech', description: 'Traditional elements of UAE government combined with new technologies.', strand: MSCStrand.MORAL },

  // --- YEAR 10 ---
  { id: 'y10-2-w1', yearGroup: 'YR10', term: '2.1', week: 1, title: 'UAE Constitution', description: 'Principal bodies and activities of the UAE judiciary and government.', strand: MSCStrand.SOCIAL },
  { id: 'y10-2-w2', yearGroup: 'YR10', term: '2.1', week: 2, title: 'Federal Authorities', description: 'Implementation of principles expressed in the UAE Constitution.', strand: MSCStrand.SOCIAL },
  { id: 'y10-2-w3', yearGroup: 'YR10', term: '2.1', week: 3, title: 'Law and Order', description: 'Relationship between Federal and Local governments in the UAE.', strand: MSCStrand.SOCIAL },
  { id: 'y10-2-w4', yearGroup: 'YR10', term: '2.1', week: 4, title: 'Rise of Islamic Civilisation', description: 'Spread of Islamic civilisation into the Lower Gulf region.', strand: MSCStrand.CULTURAL },
  { id: 'y10-2-w5', yearGroup: 'YR10', term: '2.1', week: 5, title: 'Bani Yas & Qawasim', description: 'Impact of tribal groups and exploration on present-day UAE.', strand: MSCStrand.CULTURAL },
  { id: 'y10-2-w6', yearGroup: 'YR10', term: '2.2', week: 6, title: 'Heritage Preservation', description: 'Preserving Emirati heritage and links to natural environments.', strand: MSCStrand.CULTURAL },
  { id: 'y10-2-w7', yearGroup: 'YR10', term: '2.2', week: 7, title: 'Maritime National Identity', description: 'How colonisation influenced shaped national identity.', strand: MSCStrand.SOCIAL },
  { id: 'y10-2-w8', yearGroup: 'YR10', term: '2.2', week: 8, title: 'Trucial States', description: 'Analysing the transitional role of Trucial States in nation building.', strand: MSCStrand.SOCIAL },
  { id: 'y10-2-w9', yearGroup: 'YR10', term: '2.2', week: 9, title: 'Reflection on Learning', description: 'Deep reflection and self-assessment of annual progress.', strand: MSCStrand.MORAL },
  { id: 'y10-2-w10', yearGroup: 'YR10', term: '2.2', week: 10, title: 'Sheikh Zayed Legacy', description: 'Life and work of the founding father in national formation.', strand: MSCStrand.SOCIAL },
];

export const MOCK_STUDENTS: UserProfile[] = [
  { id: 's1', name: 'Veer Singh', role: UserRole.STUDENT, yearGroup: 'YR7' },
  { id: 's2', name: 'Aisha Khan', role: UserRole.STUDENT, yearGroup: 'YR8' },
  { id: 's3', name: 'Luca Rossi', role: UserRole.STUDENT, yearGroup: 'YR9' },
  { id: 's4', name: 'Zoe Chen', role: UserRole.STUDENT, yearGroup: 'YR10' },
  { id: 's5', name: 'Yusuf Ahmed', role: UserRole.STUDENT, yearGroup: 'YR7' },
];

export const CURRENT_TEACHER: UserProfile = {
  id: 't1',
  name: 'Praveena Devi',
  role: UserRole.TEACHER
};
