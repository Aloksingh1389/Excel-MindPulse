export const SECS = [
  { id: 'A', name: 'Awareness & Learning', color: '#4a8fe8', bg: 'rgba(74,143,232,.12)', icon: '🔍', img: 'assets/section-1-stress-management.png', qs: [1, 2, 3, 4, 5], reverse: false },
  { id: 'B', name: 'Skill Development', color: '#3ec9a7', bg: 'rgba(62,201,167,.12)', icon: '💚', img: 'assets/section-2-emotional-management.png', qs: [6, 7, 8, 9, 10], reverse: false },
  { id: 'C', name: 'Behavioural Change', color: '#d4a843', bg: 'rgba(212,168,67,.12)', icon: '⚖️', img: 'assets/section-3-work-life-balance.png', qs: [11, 12, 13, 14, 15], reverse: false },
  { id: 'D', name: 'Coping & Application', color: '#9b6de8', bg: 'rgba(155,109,232,.12)', icon: '🛡️', img: 'assets/section-4-coping-strategies.png', qs: [16, 17, 18, 19, 20], reverse: false },
  { id: 'E', name: 'Burnout Reduction', color: '#e8624a', bg: 'rgba(232,98,74,.12)', icon: '⚠️', img: 'assets/section-5-burnout-indicators.png', qs: [21, 22, 23, 24, 25], reverse: false },
];

export const OPTIONS = [
  { t: 'Strongly Disagree', s: 1 },
  { t: 'Disagree', s: 2 },
  { t: 'Neutral', s: 3 },
  { t: 'Agree', s: 4 },
  { t: 'Strongly Agree', s: 5 },
];

export const QUESTIONS = [
  // Section A
  { id: 1, sec: 'A', text: 'I have a clear understanding of stress and burnout.' },
  { id: 2, sec: 'A', text: 'I can identify my personal stress triggers more clearly now.' },
  { id: 3, sec: 'A', text: 'I recognize early warning signs of stress better than before.' },
  { id: 4, sec: 'A', text: 'I understand how stress impacts my thoughts and behavior.' },
  { id: 5, sec: 'A', text: 'I am more aware of my emotional responses.' },
  // Section B
  { id: 6, sec: 'B', text: 'I am able to stay calm in challenging situations.' },
  { id: 7, sec: 'B', text: 'I can manage my emotions more effectively now.' },
  { id: 8, sec: 'B', text: 'I can recover faster from stressful situations.' },
  { id: 9, sec: 'B', text: 'I feel more confident in handling work pressure.' },
  { id: 10, sec: 'B', text: 'I can apply stress management techniques effectively.' },
  // Section C
  { id: 11, sec: 'C', text: 'I am taking steps to improve my work-life balance.' },
  { id: 12, sec: 'C', text: 'I am consciously making time for relaxation.' },
  { id: 13, sec: 'C', text: 'I am able to disconnect from work when needed.' },
  { id: 14, sec: 'C', text: 'I am prioritizing my well-being more than before.' },
  { id: 15, sec: 'C', text: 'I am managing my time more effectively.' },
  // Section D
  { id: 16, sec: 'D', text: 'I am using practical strategies (breathing, mindfulness, etc.) to manage stress.' },
  { id: 17, sec: 'D', text: 'I am more open to seeking support when needed.' },
  { id: 18, sec: 'D', text: 'I approach challenges with a positive mindset.' },
  { id: 19, sec: 'D', text: 'I feel more adaptable to changes.' },
  { id: 20, sec: 'D', text: 'I am committed to practicing stress management techniques regularly.' },
  // Section E
  { id: 21, sec: 'E', text: 'I feel less emotionally exhausted than before.' },
  { id: 22, sec: 'E', text: 'I feel more engaged in my teaching role.' },
  { id: 23, sec: 'E', text: 'I feel more motivated at work.' },
  { id: 24, sec: 'E', text: 'I feel more in control of my workload.' },
  { id: 25, sec: 'E', text: 'I feel mentally more relaxed at the end of the day.' },
];

export const PROFILES = [
  {
    min: 100, max: 125, label: 'Excellent', color: '#3ec9a7',
    profile: 'Balanced, confident & proactive faculty',
    interp: 'Strong learning transfer, excellent application of stress management techniques, clear shift from stress to balance with improved emotional control and work-life harmony.',
    suggestions: [' Continue practicing stress management techniques consistently','Mentor colleagues and share best practices','Take initiative in promoting well-being in the institution','Practice advanced techniques (mindfulness, journaling, self-reflection)','Focus on sustaining long-term balance']
  },
  {
    min: 75, max: 99, label: 'Moderate', color: '#d4a843',
    profile: 'Progressing and adapting faculty',
    interp: 'Good understanding of stress management concepts with moderate application. Positive changes are visible, but consistency and depth need improvement.',
    suggestions: ['Strengthen daily stress management routines', 'Improve consistency in applying techniques', 'Focus on work-life balance and time management', 'Practice emotional regulation regularly','Set personal well-being goals and track progress']
  },
  {
    min: 50, max: 74, label: 'High Stress', color: '#e87a30',
    profile: 'Aware but struggling to apply',
    interp: 'Basic awareness has improved, but practical implementation is low. Stress levels may still be high due to lack of consistent behavioural change.',
    suggestions: ['Start with simple, daily stress management practices (5–10 mins)', ' Focus on one technique at a time (breathing, relaxation, etc.)', 'Identify key stress triggers and work on them', ' Seek peer or mentor support', 'Reduce over commitment and manage workload effectively']
  },
  {
    min: 25, max: 49, label: 'Burnout Risk', color: '#e8624a',
    profile: 'High stress / burnout-prone faculty',
    interp: 'Limited improvement after training. High stress levels and burnout indicators may still be present. Immediate attention and support are required.',
    suggestions: ['Take immediate steps for rest and recovery', 'Seek professional or peer support', 'Reduce workload wherever possible', 'Begin basic self-care routines (sleep, breaks, physical activity)', 'Practice simple stress relief techniques daily','Avoid isolation—engage with supportive colleagues']
  },
];

export const SEC_RECO = {
  A: {
    low: {
      label: 'Low (5-14)', items: ['Revisit basic concepts of stress and burnout using simple examples.',
        'Spend 5 minutes daily reflecting: “What stressed me today?” ',
        'Identify at least 3 common stress triggers in your routine',
        'Discuss real-life situations with peers to improve understanding',
        'Observe physical and emotional signs (fatigue, irritation, etc.)']
    },
    mod: {
      label: 'Moderate (15-19)', items: ['Connect stress concepts with your daily teaching experiences',
        'Maintain a weekly reflection journal',
        'Identify patterns (time, workload, people causing stress)',
        'Practice observing your reactions during stressful situations',
        'Ask yourself: “Why did I react this way?” ']
    },
    high: {
      label: 'High (20-25)', items: ['Help colleagues identify stress triggers',
        'Share insights during team discussions or meetings',
        'Practice self-coaching (analyze and guide your own responses) ',
        'Focus on prevention rather than reaction',
        'Predict stress situations and prepare in advance']
    }
  },
  B: {
    low: {
      label: 'Low (5-14)', items: ['Practice deep breathing (inhale–hold–exhale) daily for 5 minutes',
        'Use “Pause before responding” in difficult situations',
        'Try grounding techniques (focus on surroundings) ',
        'Practice one simple technique consistently every day ',
        'Avoid reacting immediately—give yourself thinking time ']
    },
    mod: {
      label: 'Moderate (15-19)', items: ['Apply stress management techniques in real situations ',
        'Practice emotional control during meetings/classes ',
        'Reflect after stressful situations: “What worked?” ',
        'Improve consistency in using techniques daily ',
        'Learn one new technique (mindfulness, relaxation, etc.) ']
    },
    high: {
      label: 'High (20-25)', items: ['Use techniques even in high-pressure situations ',
        'Guide others in managing stress effectively',
        'Practice advanced techniques (mindfulness, visualization) ',
        'Handle conflicts calmly and professionally',
        'Become a role model for emotional control ']
    }
  },
  C: {
    low: {
      label: 'Low (5-14)', items: ['Start with small habits (10 minutes relaxation daily) ',
        'Fix a specific time for personal well-being ',
        'Avoid taking work home unnecessarily',
        'Reduce screen time after work hours',
        'Take short breaks between tasks']
    },
    mod: {
      label: 'Moderate (15-19)', items: ['Create a simple daily routine (work + relaxation) ',
        'Track your habits weekly ',
        'Improve time management using priority lists ',
        'Balance teaching, admin work, and personal life ',
        'Ensure at least one “me-time” activity daily ']
    },
    high: {
      label: 'High (20-25)', items: ['Maintain a consistent healthy routine ',
        'Encourage colleagues to follow work-life balance ',
        'Set long-term well-being goals',
        'Continue improving time management skills ',
        'Inspire others through your disciplined habits']
    }
  },
  D: {
    low: {
      label: 'Low (5-14)', items: ['Choose 1–2 simple techniques (breathing, walking) ',
        'Practice daily for at least 5–10 minutes',
        'Set reminders for relaxation breaks ',
        'Talk to a colleague or friend when stressed ',
        'Avoid ignoring stress — address it early.']
    },
    mod: {
      label: 'Moderate (15-19)', items: ['Use techniques regularly (not only during stress) ',
        'Try different methods (yoga, meditation, hobbies) ',
        'Build a personal stress management routine ',
        'Stay positive by focusing on solutions ',
        'Practice flexibility in handling changes ']
    },
    high: {
      label: 'High (20-25)', items: ['Use the most effective techniques consistently',
        'Handle unexpected changes with ease ',
        'Share coping strategies with peers ',
        'Help create a supportive work environment ',
        'Continuously improve your stress management methods']
    }
  },
  E: {
    low: {
      label: 'Low (5-14) - Immediate intervention needed', items: ['Take immediate rest (short breaks or leave if possible) ',
        'Reduce workload and avoid overcommitment ',
        'Talk to a mentor, colleague, or counselor',
        'Focus on sleep, food, and physical health ',
        'Start simple recovery practices (walking, relaxation) ']
    },
    mod: {
      label: 'Moderate (15-19)', items: ['Improve recovery habits (proper sleep, breaks) ',
        'Monitor stress levels regularly ',
        'Balance workload and personal time',
        'Avoid continuous overworking ',
        'Practice relaxation techniques daily ']
    },
    high: {
      label: 'High (20-25)', items: ['Maintain current energy and motivation levels ',
        'Continue practicing stress management techniques ',
        'Focus on long-term well-being and sustainability ',
        'Support colleagues experiencing burnout ',
        'Stay proactive in maintaining balance']
    }
  },
};

export function pct(s, m) { return Math.round((s / m) * 100) }
export function getProfile(total) { return PROFILES.find(p => total >= p.min && total <= p.max) || PROFILES[PROFILES.length - 1] }
export function getSecBand(score) { return score >= 20 ? 'high' : score >= 15 ? 'mod' : 'low' }
