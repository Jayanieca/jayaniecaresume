import type { ProjectScreenshot } from './portfolioData';

const shots = (
  title: string,
  files: string[],
  conceptual = false,
): ProjectScreenshot[] =>
  files.map((file, index) => ({
    src: `/projects/${file}`,
    alt: `${title} — ${
      conceptual ? 'conceptual dashboard preview' : 'project image'
    } ${index + 1}`,
    caption: conceptual
      ? `Conceptual dashboard preview ${index + 1}. Illustrative mockup; displayed scores are not measured model predictions.`
      : `${title} — project image ${index + 1}`,
  }));

export const PROJECT_SCREENSHOTS: Record<string, ProjectScreenshot[]> = {
  'digital-stethoscope': shots('Digital Stethoscope', [
    'stethoscope-01.png.jpeg',
    'stethoscope-02.png.jpeg',
  ]),

  'ai-iot-health-band': shots('AI-IoT Health Band', [
    'health-band-01.png',
    'health-band-02.png',
    'health-band-03.png',
    'health-band-04.png',
    'health-band-05.png',
    'health-band-06.png',
    'health-band-07.png',
    'health-band-09.png',
    'health-band-10.png',
  ]),

  'smart-garbage-detection': shots('Smart Garbage Detection System', [
    'garbage-detection-01.png.jpeg',
    'garbage-detection-02.png.jpeg',
    'garbage-detection-03.png.jpeg',
  ]),

  'mosfet-adaptive-charging': shots(
    'MOSFET-Based Adaptive Charging System',
    [
      'adaptive-charging-01.png.png',
      'adaptive-charging-02.png.png',
    ],
  ),

  'quantum-kernel-phishing': shots(
    'Quantum Kernel-Based Phishing Detection',
    [
      'quantum-phishing-01.png',
      'quantum-phishing-02.png',
    ],
    true,
  ),

  'icu-bed-priority-allocator': [],

  'airboard-ai': shots('AirBoard AI', [
    'airboard-01.png.png',
    'airboard-02.png.png',
  ]),

  'shareflow': shots('ShareFlow', [
    'shareflow-01.png.png',
  ]),

  'whowasthat': shots('WhoWasThat', [
    'whowasthat-01.png.jpeg',
    'whowasthat-02.png.jpeg',
    'whowasthat-03.png.jpeg',
  ]),

  'ai-investment-platform': [],
};