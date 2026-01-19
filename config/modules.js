const path = require('node:path');

const promptsDir = path.join(__dirname, '..', 'prompts');

module.exports = [
  // BMAD code review module with loop behavior
  {
    id: 'bmad-review',
    name: 'Amelia [Dev: Review]',
    description: 'BMAD Developer for code review',
    promptPath: [
      path.join(promptsDir, 'templates', 'bmad', 'shared', 'system-files-protection.md'),
      path.join(promptsDir, 'templates', 'bmad', '07-dev', 'amelia.md'),
      path.join(promptsDir, 'templates', 'bmad', '07-dev', '02-code-review', 'instructions.xml'),
      path.join(promptsDir, 'templates', 'bmad', '07-dev', '02-code-review', 'checklist.md'),
    ],
    engine: 'claude',
    chainedPromptsPath: [
      path.join(promptsDir, 'templates', 'bmad', '07-dev', '02-code-review', 'next-state.xml'),
      path.join(promptsDir, 'templates', 'bmad', '07-dev', '02-code-review', 'ensure-loop.xml'),
    ],
    behavior: {
      type: 'loop',
      action: 'stepBack',
    },
  },
];
