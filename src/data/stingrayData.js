import icon01 from '../assets_pack/icons_svg/icon_01_no_paint_damage.svg';
import icon02 from '../assets_pack/icons_svg/icon_02_remote_controller.svg';
import icon03 from '../assets_pack/icons_svg/icon_03_cargo_vessel.svg';
import icon04 from '../assets_pack/icons_svg/icon_04_docking_calendar.svg';
import icon05 from '../assets_pack/icons_svg/icon_05_sonar_sensor.svg';
import icon06 from '../assets_pack/icons_svg/icon_06_uwild_analytics.svg';
import icon07 from '../assets_pack/icons_svg/icon_07_portable_case.svg';
import icon08 from '../assets_pack/icons_svg/icon_08_diverless_rov.svg';

export const MARQUEE_TICKER_ITEMS = [
  'NO PAINT DAMAGE',
  'NO DIVER RISK',
  'ZERO DOWNTIME',
  '12-YEAR DOCKING INTERVAL',
  'UWILD INSPECTION',
  'ONE-MAN PORTABLE',
];

export const HERO_STATS = [
  {
    prefix: '',
    value: '24/7',
    label: 'OPERATION',
  },
  {
    prefix: 'UP TO',
    value: '55%',
    label: 'LESS GHG',
  },
  {
    prefix: 'UP TO',
    value: '12-YR',
    label: 'DOCKING INTERVAL',
  },
];

export const HERO_HOTSPOTS = [
  {
    id: 'thrusters',
    label: '4 Vertical Thrusters',
    detail: 'Vector-stabilized brushless thrusters maintaining 1,800 N active hull normal force in 3-knot currents.',
    pin: { x: 49.5, y: 27.5 },
    labelPos: { x: 32, y: 12 },
  },
  {
    id: 'tracks',
    label: 'N52 Magnetic Tracks',
    detail: 'Dual high-flux Neodymium N52 caterpillar tracks with quadrature encoders for zero-slip hull traversal.',
    pin: { x: 77, y: 50 },
    labelPos: { x: 89, y: 31 },
  },
  {
    id: 'camera',
    label: 'Stereoscopic Camera + Sonar',
    detail: 'Dual low-light global-shutter stereo optics paired with 1.2 MHz multibeam imaging sonar.',
    pin: { x: 25.5, y: 65.5 },
    labelPos: { x: 18, y: 83 },
  },
];

export const FEATURE_GRID_ITEMS = [
  {
    num: '01',
    title: 'NO DAMAGE TO PAINT',
    description:
      'Cavitation micro-bubbles implode safely on fouling without stripping protective antifouling hull coatings.',
    icon: icon01,
    tag: 'COATING SAFE',
  },
  {
    num: '02',
    title: 'NO RISK TO HUMAN LIFE',
    description:
      '100% surface-operated remote robotic deployment eliminates commercial diver hazards in high-risk zones.',
    icon: icon02,
    tag: 'ZERO DIVER HAZARD',
  },
  {
    num: '03',
    title: 'ZERO DOWNTIME (CLEANS DURING LOADING)',
    description:
      'Cleans vessels during active port cargo operations or at anchorage without altering commercial schedules.',
    icon: icon03,
    tag: 'PORT READY',
  },
  {
    num: '04',
    title: 'UP TO 12-YR DOCKING EXTENSION',
    description:
      'Continuous hull maintenance enables maximum extended docking intervals up to 12 years.',
    icon: icon04,
    tag: 'UWILD COMPLIANT',
  },
  {
    num: '05',
    title: 'MODULAR SENSOR ARCHITECTURE (SONAR / NDT)',
    description:
      'Interchangeable payload bay supporting multibeam sonar, NDT hull thickness sensors, and HD cameras.',
    icon: icon05,
    tag: 'HOT-SWAP BAY',
  },
  {
    num: '06',
    title: 'REAL-TIME ANALYTICS & UWILD',
    description:
      'Instant optical and acoustic telemetry for class-approved underwater inspection in lieu of drydocking.',
    icon: icon06,
    tag: 'LIVE TELEMETRY',
  },
  {
    num: '07',
    title: 'ONE-MAN PORTABLE',
    description:
      'Compact, lightweight rapid-deployment system transportable by standard service vehicle and single operator.',
    icon: icon07,
    tag: '34 KG AIR WEIGHT',
  },
  {
    num: '08',
    title: '100% DIVER-LESS OPERATION',
    description:
      'Fully autonomous and tethered robotic execution from deck level, zero commercial dive teams required.',
    icon: icon08,
    tag: 'AUTONOMOUS',
  },
];

export const PAYLOAD_MODES = {
  sonar: {
    id: 'sonar',
    label: 'Imaging Sonar',
    coverage: 87.4,
    surveyed: '1,420 M²',
    defects: '0',
    compliance: 'DNV-GL / ABS READY',
    scanRate: '1.2 M²/S',
    adhesion: '1,800 N',
    interface: 'RS485 / GIGABIT ETHERNET',
    draw: '340W MAX',
    highlightIds: ['imaging-sonar', 'stereo-camera', 'mast'],
  },
  ndt: {
    id: 'ndt',
    label: 'NDT Probe',
    coverage: 94.2,
    surveyed: '1,685 M²',
    defects: '2 MICRO-PITS',
    compliance: 'LLOYDS / DNV CLASS',
    scanRate: '0.8 M²/S',
    adhesion: '1,950 N',
    interface: 'UT-PULSER / GIGABIT ETHERNET',
    draw: '290W MAX',
    highlightIds: ['alu-frame', 'magnetic-track', 'buoyancy'],
  },
  cavitation: {
    id: 'cavitation',
    label: 'Cavitation Array',
    coverage: 79.8,
    surveyed: '2,140 M²',
    defects: '0 COATING LOSS',
    compliance: 'IMO BIOFOULING STD',
    scanRate: '1.8 M²/S',
    adhesion: '1,800 N',
    interface: '350 BAR HP PUMP + RS485',
    draw: '480W MAX',
    highlightIds: ['pump-inlet', 'thrusters', 'low-drag'],
  },
};

export const BLUEPRINT_CALLOUTS = [
  {
    id: 'low-drag',
    title: 'LOW DRAG PROFILE',
    subtitle: 'Hydrodynamic Fairing',
    x: 20,
    y: 16,
    anchor: 'right',
    target: { x: 35, y: 27 },
  },
  {
    id: 'magnetic-track',
    title: 'MAGNETIC TRACK SYSTEM',
    subtitle: '(N52 MAGNETS + WHEEL ENCODER)',
    x: 11,
    y: 28,
    anchor: 'right',
    target: { x: 25, y: 40 },
  },
  {
    id: 'thrusters',
    title: '4× VERTICAL THRUSTERS',
    subtitle: 'Active Downforce Hold',
    x: 8,
    y: 44,
    anchor: 'right',
    target: { x: 24, y: 48 },
  },
  {
    id: 'stereo-camera',
    title: 'STEREOSCOPIC & REAR CAMERA',
    subtitle: '4K Low-Light Optics',
    x: 9,
    y: 77,
    anchor: 'right',
    target: { x: 26, y: 62 },
  },
  {
    id: 'imaging-sonar',
    title: 'IMAGING SONAR',
    subtitle: 'Turbid Water Profiling',
    x: 16,
    y: 90,
    anchor: 'right',
    target: { x: 28, y: 69 },
  },
  {
    id: 'mast',
    title: 'LOCALISATION SYSTEM MAST',
    subtitle: 'USBL + IMU Telemetry',
    x: 56,
    y: 13,
    anchor: 'left',
    target: { x: 48, y: 26 },
  },
  {
    id: 'buoyancy',
    title: 'R3318 BUOYANCY FOAM',
    subtitle: 'Syntactic Deep-Sea Core',
    x: 61,
    y: 24,
    anchor: 'left',
    target: { x: 49, y: 46 },
  },
  {
    id: 'alu-frame',
    title: 'ALUMINUM FRAME',
    subtitle: '6061-T6 Marine Anodized',
    x: 59,
    y: 80,
    anchor: 'left',
    target: { x: 49, y: 58 },
  },
  {
    id: 'pump-inlet',
    title: 'PUMP INLET & CAVITATION MODULE',
    subtitle: '350 Bar Quick-Lock Bay',
    x: 56,
    y: 91,
    anchor: 'left',
    target: { x: 40, y: 71 },
  },
];

export const RND_ROLES = [
  {
    title: 'Subsea Control & Autonomy Engineer',
    track: 'ROS2 / C++ / Kalman Filtering',
    location: 'Saharanpur, IN (On-Site)',
  },
  {
    title: 'Embedded Robotics Firmware Lead',
    track: 'STM32 / CAN-FD / Tether Telemetry',
    location: 'Saharanpur, IN (On-Site)',
  },
  {
    title: 'Marine Mechanical & CAD Designer',
    track: 'Pressure Housings / N52 Magnetics',
    location: 'Saharanpur, IN (On-Site)',
  },
  {
    title: 'Acoustic & Vision Perception Engineer',
    track: 'Multibeam Sonar / Stereo SLAM',
    location: 'Saharanpur, IN (On-Site)',
  },
];
