export const SECS = [
  { id: 'A', name: 'Stress Awareness', color: '#4a8fe8', bg: 'rgba(74,143,232,.12)', icon: '🔍', img: 'assets/section-1-stress-management.png', qs: Array.from({length: 10}, (_, i) => i + 1), reverse: false },
  { id: 'B', name: 'Emotional Management', color: '#3ec9a7', bg: 'rgba(62,201,167,.12)', icon: '💚', img: 'assets/section-2-emotional-management.png', qs: Array.from({length: 10}, (_, i) => i + 11), reverse: false },
  { id: 'C', name: 'Work-Life Balance', color: '#d4a843', bg: 'rgba(212,168,67,.12)', icon: '⚖️', img: 'assets/section-3-work-life-balance.png', qs: Array.from({length: 10}, (_, i) => i + 21), reverse: false },
  { id: 'D', name: 'Coping Strategies', color: '#9b6de8', bg: 'rgba(155,109,232,.12)', icon: '🛡️', img: 'assets/section-4-coping-strategies.png', qs: Array.from({length: 10}, (_, i) => i + 31), reverse: false },
  { id: 'E', name: 'Burnout Indicators', color: '#e8624a', bg: 'rgba(232,98,74,.12)', icon: '⚠️', img: 'assets/section-5-burnout-indicators.png', qs: Array.from({length: 10}, (_, i) => i + 41), reverse: true },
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
  { id: 1, sec: 'A', text: 'I am aware of the major sources of stress in my work.' },
  { id: 2, sec: 'A', text: 'I can identify when I start feeling stressed.' },
  { id: 3, sec: 'A', text: 'I understand how stress affects my performance.' },
  { id: 4, sec: 'A', text: 'I recognize early signs of burnout.' },
  { id: 5, sec: 'A', text: 'I regularly reflect on my stress levels.' },
  { id: 6, sec: 'A', text: 'I can differentiate between short-term stress and long-term stress.' },
  { id: 7, sec: 'A', text: 'I notice physical signs of stress (headache, fatigue, etc.).' },
  { id: 8, sec: 'A', text: 'I am aware of situations that trigger my stress instantly.' },
  { id: 9, sec: 'A', text: 'I can predict stressful situations in advance.' },
  { id: 10, sec: 'A', text: 'I understand how my thoughts influence my stress levels.' },

  // Section B
  { id: 11, sec: 'B', text: 'I remain calm under pressure.' },
  { id: 12, sec: 'B', text: 'I handle difficult situations without losing control.' },
  { id: 13, sec: 'B', text: 'I feel emotionally balanced during work.' },
  { id: 14, sec: 'B', text: 'I recover quickly after stressful situations.' },
  { id: 15, sec: 'B', text: 'I express my emotions in a healthy way.' },
  { id: 16, sec: 'B', text: 'I stay patient when dealing with challenging students or colleagues.' },
  { id: 17, sec: 'B', text: 'I manage my anger or frustration effectively.' },
  { id: 18, sec: 'B', text: 'I avoid overreacting in stressful situations.' },
  { id: 19, sec: 'B', text: 'I maintain a positive attitude even during tough times.' },
  { id: 20, sec: 'B', text: 'I am able to control my emotional responses consciously.' },

  // Section C
  { id: 21, sec: 'C', text: 'I maintain a healthy balance between work and personal life.' },
  { id: 22, sec: 'C', text: 'I take time to relax regularly.' },
  { id: 23, sec: 'C', text: 'I can disconnect from work after working hours.' },
  { id: 24, sec: 'C', text: 'I prioritize my well-being.' },
  { id: 25, sec: 'C', text: 'I manage my time effectively.' },
  { id: 26, sec: 'C', text: 'I set clear boundaries between my professional and personal life.' },
  { id: 27, sec: 'C', text: 'I spend quality time with family and friends.' },
  { id: 28, sec: 'C', text: 'I avoid taking work stress into my personal life.' },
  { id: 29, sec: 'C', text: 'I schedule time for hobbies or personal interests.' },
  { id: 30, sec: 'C', text: 'I feel satisfied with the balance between my work and personal commitments.' },

  // Section D
  { id: 31, sec: 'D', text: 'I use techniques like exercise, meditation, or hobbies to manage stress.' },
  { id: 32, sec: 'D', text: 'I seek support when I feel stressed.' },
  { id: 33, sec: 'D', text: 'I approach problems with a positive mindset.' },
  { id: 34, sec: 'D', text: 'I use relaxation techniques when needed.' },
  { id: 35, sec: 'D', text: 'I adapt well to changes in my work environment.' },
  { id: 36, sec: 'D', text: 'I practice deep breathing or mindfulness during stressful moments.' },
  { id: 37, sec: 'D', text: 'I break down problems into manageable steps.' },
  { id: 38, sec: 'D', text: 'I look for solutions instead of focusing on problems.' },
  { id: 39, sec: 'D', text: 'I take short breaks to refresh myself during work.' },
  { id: 40, sec: 'D', text: 'I learn from stressful experiences to handle future challenges better.' },

  // Section E
  { id: 41, sec: 'E', text: 'I feel emotionally exhausted due to my work.' },
  { id: 42, sec: 'E', text: 'I feel less interested in my teaching responsibilities.' },
  { id: 43, sec: 'E', text: 'I find it difficult to stay motivated at work.' },
  { id: 44, sec: 'E', text: 'I feel overwhelmed by my workload.' },
  { id: 45, sec: 'E', text: 'I feel mentally drained at the end of the day.' },
  { id: 46, sec: 'E', text: 'I feel detached from my work or students.' },
  { id: 47, sec: 'E', text: 'I feel that my efforts are not making a difference.' },
  { id: 48, sec: 'E', text: 'I experience frequent fatigue even after rest.' },
  { id: 49, sec: 'E', text: 'I feel irritable or frustrated at work.' },
  { id: 50, sec: 'E', text: 'I feel like I am losing enthusiasm for my profession.' },
];

export const PROFILES = [
  {
    min: 200, max: 250, label: 'Flourishing', color: '#3ec9a7',
    profile: 'Highly resilient & thriving faculty',
    interp: 'Faculty in this range demonstrate a high level of awareness and mastery over their stress. They are able to clearly identify stress triggers and respond to them in a calm, composed, and constructive manner. Their emotional stability allows them to handle challenges effectively without becoming overwhelmed. They maintain a healthy integration between their professional responsibilities and personal life, ensuring sustained well-being. Their consistent use of positive coping strategies not only supports their own performance but also positions them as role models for others in managing stress effectively.',
    suggestions: ['Continue and refine current practices', 'Mentor peers or junior faculty on stress management', 'Take leadership in well-being or faculty development initiatives', 'Explore advanced practices (mindfulness, reflective journaling, coaching others)']
  },
  {
    min: 150, max: 199, label: 'Stable', color: '#d4a843',
    profile: 'Well-managed but with scope for growth',
    interp: 'Faculty in this category are generally able to manage stress effectively in most situations, though there may be occasional fluctuations. They demonstrate a reasonable level of emotional control and are able to maintain balance during routine pressures. However, their work-life balance and coping strategies may not always be consistent, especially during peak demands. With some conscious effort and regular practice, they can further strengthen their resilience and move toward a more proactive and balanced approach to stress management.',
    suggestions: ['Strengthen consistency in stress management routines', 'Set clearer work-life boundaries', 'Build emotional regulation habits (pause–respond approach)', 'Integrate short daily recovery practices (breathing, reflection, breaks)']
  },
  {
    min: 100, max: 149, label: 'Vulnerable', color: '#e87a30',
    profile: 'Managing but at risk',
    interp: 'Faculty in this range experience noticeable stress across multiple areas of their professional and personal life. While they may attempt to manage their stress, their responses can sometimes be reactive rather than controlled. Emotional balance may fluctuate, and work-life boundaries may not be well maintained. Their coping strategies are often inconsistent, which can lead to increased strain over time. Without timely intervention, this level of stress may gradually impact their effectiveness, motivation, and overall well-being.',
    suggestions: ['Identify and address top stress triggers immediately', 'Practice daily relaxation techniques (5–10 minutes)', 'Improve time management and prioritization', 'Create a structured routine for self-care', 'Seek peer support when needed']
  },
  {
    min: 75, max: 99, label: 'Strained', color: '#e8624a',
    profile: 'High stress & declining balance',
    interp: 'Faculty falling in this category are likely experiencing high levels of stress that significantly affect their emotional and professional functioning. They may frequently feel overwhelmed, mentally fatigued, and unable to effectively manage pressures. Emotional responses may become more intense or difficult to regulate, and maintaining a healthy work-life balance becomes challenging. Their coping mechanisms may be limited or ineffective, leading to a cycle of stress and exhaustion. Immediate attention is needed to prevent further decline.',
    suggestions: ['Reduce overload and avoid over commitment', 'Start simple stress-reduction habits (walking, breathing, digital detox)', 'Seek guidance from mentors or professional support', 'Take intentional breaks and recovery time', 'Rebuild boundaries between work and personal life']
  },
  {
    min: 50, max: 74, label: 'Burnout Risk', color: '#d32f2f',
    profile: 'Emotionally exhausted & critical stage',
    interp: 'Faculty in this range are at a critical stage of stress and burnout. They may feel emotionally drained, disengaged, and disconnected from their work and responsibilities. There is a significant decline in motivation, energy, and overall interest in teaching or professional roles. Stress at this level can impact both personal well-being and professional effectiveness. Immediate intervention is essential to support recovery and prevent long-term consequences on mental and physical health.',
    suggestions: ['Take immediate rest and recovery (leave, reduced workload if possible)', 'Seek professional counselling or psychological support', 'Focus on basic self-care (sleep, nutrition, physical movement)', 'Avoid isolation—connect with trusted colleagues or family', 'Gradually rebuild routine with small, manageable steps']
  },
];

export const SEC_RECO = {
  A: {
    low: {
      label: 'Low (10-29)', items: ['Revisit basic concepts of stress and burnout using simple examples.',
        'Spend 5 minutes daily reflecting: “What stressed me today?” ',
        'Identify at least 3 common stress triggers in your routine',
        'Discuss real-life situations with peers to improve understanding',
        'Observe physical and emotional signs (fatigue, irritation, etc.)']
    },
    mod: {
      label: 'Moderate (30-39)', items: ['Connect stress concepts with your daily teaching experiences',
        'Maintain a weekly reflection journal',
        'Identify patterns (time, workload, people causing stress)',
        'Practice observing your reactions during stressful situations',
        'Ask yourself: “Why did I react this way?” ']
    },
    high: {
      label: 'High (40-50)', items: ['Help colleagues identify stress triggers',
        'Share insights during team discussions or meetings',
        'Practice self-coaching (analyze and guide your own responses) ',
        'Focus on prevention rather than reaction',
        'Predict stress situations and prepare in advance']
    }
  },
  B: {
    low: {
      label: 'Low (10-29)', items: ['Practice deep breathing (inhale–hold–exhale) daily for 5 minutes',
        'Use “Pause before responding” in difficult situations',
        'Try grounding techniques (focus on surroundings) ',
        'Practice one simple technique consistently every day ',
        'Avoid reacting immediately—give yourself thinking time ']
    },
    mod: {
      label: 'Moderate (30-39)', items: ['Apply stress management techniques in real situations ',
        'Practice emotional control during meetings/classes ',
        'Reflect after stressful situations: “What worked?” ',
        'Improve consistency in using techniques daily ',
        'Learn one new technique (mindfulness, relaxation, etc.) ']
    },
    high: {
      label: 'High (40-50)', items: ['Use techniques even in high-pressure situations ',
        'Guide others in managing stress effectively',
        'Practice advanced techniques (mindfulness, visualization) ',
        'Handle conflicts calmly and professionally',
        'Become a role model for emotional control ']
    }
  },
  C: {
    low: {
      label: 'Low (10-29)', items: ['Start with small habits (10 minutes relaxation daily) ',
        'Fix a specific time for personal well-being ',
        'Avoid taking work home unnecessarily',
        'Reduce screen time after work hours',
        'Take short breaks between tasks']
    },
    mod: {
      label: 'Moderate (30-39)', items: ['Create a simple daily routine (work + relaxation) ',
        'Track your habits weekly ',
        'Improve time management using priority lists ',
        'Balance teaching, admin work, and personal life ',
        'Ensure at least one “me-time” activity daily ']
    },
    high: {
      label: 'High (40-50)', items: ['Maintain a consistent healthy routine ',
        'Encourage colleagues to follow work-life balance ',
        'Set long-term well-being goals',
        'Continue improving time management skills ',
        'Inspire others through your disciplined habits']
    }
  },
  D: {
    low: {
      label: 'Low (10-29)', items: ['Choose 1–2 simple techniques (breathing, walking) ',
        'Practice daily for at least 5–10 minutes',
        'Set reminders for relaxation breaks ',
        'Talk to a colleague or friend when stressed ',
        'Avoid ignoring stress — address it early.']
    },
    mod: {
      label: 'Moderate (30-39)', items: ['Use techniques regularly (not only during stress) ',
        'Try different methods (yoga, meditation, hobbies) ',
        'Build a personal stress management routine ',
        'Stay positive by focusing on solutions ',
        'Practice flexibility in handling changes ']
    },
    high: {
      label: 'High (40-50)', items: ['Use the most effective techniques consistently',
        'Handle unexpected changes with ease ',
        'Share coping strategies with peers ',
        'Help create a supportive work environment ',
        'Continuously improve your stress management methods']
    }
  },
  E: {
    low: {
      label: 'Low (10-29) - Immediate intervention needed', items: ['Take immediate rest (short breaks or leave if possible) ',
        'Reduce workload and avoid overcommitment ',
        'Talk to a mentor, colleague, or counselor',
        'Focus on sleep, food, and physical health ',
        'Start simple recovery practices (walking, relaxation) ']
    },
    mod: {
      label: 'Moderate (30-39)', items: ['Improve recovery habits (proper sleep, breaks) ',
        'Monitor stress levels regularly ',
        'Balance workload and personal time',
        'Avoid continuous overworking ',
        'Practice relaxation techniques daily ']
    },
    high: {
      label: 'High (40-50)', items: ['Maintain current energy and motivation levels ',
        'Continue practicing stress management techniques ',
        'Focus on long-term well-being and sustainability ',
        'Support colleagues experiencing burnout ',
        'Stay proactive in maintaining balance']
    }
  },
};

export function pct(s, m) { return Math.round((s / m) * 100) }
export function getProfile(total) { return PROFILES.find(p => total >= p.min && total <= p.max) || PROFILES[PROFILES.length - 1] }
export function getSecBand(score) { return score >= 40 ? 'high' : score >= 30 ? 'mod' : 'low' }
