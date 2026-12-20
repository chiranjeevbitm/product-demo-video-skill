import {Beat} from './scenes/ScreenBeat';

const full = (at: number) => ({at, x: 720, y: 406, z: 1});

// ---------- Owner / admin beats ----------
export const ownerDash = (dur = 180): Beat => ({
  shot: 'O1', kicker: 'Owner dashboard', title: 'Your whole hospital, *live* on one screen', sub: 'OPD, beds, collections and dues, updated as they happen', side: 'left', dur,
  cams: [full(0), full(dur * 0.18), {at: dur * 0.34, x: 520, y: 190, z: 2}, {at: dur * 0.55, x: 520, y: 190, z: 2}, {at: dur * 0.68, x: 840, y: 725, z: 1.75}, {at: dur, x: 860, y: 725, z: 1.85}],
  boxes: [{from: dur * 0.72, x: 285, y: 642, w: 1112, h: 165, label: 'Live beds, collection & dues'}],
  cuts: [{from: dur * 0.8, x: 1134, y: 642, w: 263, h: 165, scale: 1.35, dy: -70, dx: -60}],
});
export const ownerPalette = (dur = 120): Beat => ({
  shot: 'O16', kicker: 'Ctrl + K', title: 'Any patient, any action. *One keystroke.*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 720, y: 300, z: 1.55}, {at: dur, x: 720, y: 300, z: 1.62}],
  boxes: [{from: dur * 0.45, x: 412, y: 100, w: 616, h: 62}],
});
export const ownerApprovals = (dur = 180): Beat => ({
  shot: 'O2', kicker: 'Approvals', title: 'Refunds, discounts and bill changes wait for *your OK*', side: 'left', dur,
  cams: [full(0), full(dur * 0.15), {at: dur * 0.38, x: 1080, y: 300, z: 1.6}, {at: dur, x: 1120, y: 300, z: 1.7}],
  boxes: [{from: dur * 0.4, to: dur * 0.6, x: 1274, y: 158, w: 114, h: 336, label: 'One tap'}],
  clicks: [{at: Math.round(dur * 0.66), x: 1330, y: 181, fromX: 1150, fromY: 420}],
});
export const ownerReports = (dur = 150): Beat => ({
  shot: 'O3', kicker: 'Reports', title: '*27 reports,* one tap away', sub: 'Bed status, discharges, referrals, doctor-wise counts and more', side: 'right', dur,
  cams: [full(0), {at: dur * 0.25, x: 560, y: 260, z: 1.6}, {at: dur * 0.6, x: 1100, y: 260, z: 1.6}, {at: dur, x: 840, y: 640, z: 1.55}],
});
export const ownerCollection = (dur = 150): Beat => ({
  shot: 'O4', kicker: 'Daily collection', title: 'Every rupee, every counter, *every day*', side: 'left', dur,
  cams: [full(0), {at: dur * 0.3, x: 840, y: 295, z: 1.75}, {at: dur * 0.6, x: 840, y: 295, z: 1.75}, {at: dur, x: 900, y: 560, z: 1.5}],
  boxes: [{from: dur * 0.32, to: dur * 0.66, x: 283, y: 257, w: 1018, h: 80}],
});
export const ownerCashUser = (dur = 120): Beat => ({
  shot: 'B11', kicker: 'Cash by counter', title: 'See *who collected what:* cash, GPay, PhonePe, card', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 840, y: 365, z: 1.75}, {at: dur, x: 860, y: 365, z: 1.85}],
  boxes: [{from: dur * 0.4, x: 283, y: 343, w: 1112, h: 44}],
});
export const ownerActivity = (dur = 120): Beat => ({
  shot: 'O9', kicker: 'Activity log', title: 'Every action logged, *with name and time*', side: 'left', dur,
  cams: [full(0), {at: dur * 0.35, x: 600, y: 480, z: 1.6}, {at: dur, x: 620, y: 520, z: 1.7}],
});
export const ownerRoles = (dur = 150): Beat => ({
  shot: 'O13', kicker: 'Roles & access', title: 'You decide *who sees and does what*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.3, x: 700, y: 260, z: 1.7}, {at: dur, x: 900, y: 480, z: 1.7}],
  cuts: [{from: dur * 0.5, to: dur * 0.95, x: 300, y: 395, w: 1060, h: 40, scale: 1.25, dy: -30}],
});
export const ownerRoster = (dur = 150): Beat => ({
  shot: 'O6', kicker: 'Staff & roster', title: 'Attendance and duty roster for *every shift*', side: 'left', dur,
  cams: [full(0), {at: dur * 0.3, x: 900, y: 300, z: 1.6}, {at: dur, x: 950, y: 420, z: 1.6}],
});
export const ownerSettings = (dur = 120): Beat => ({
  shot: 'O10', kicker: 'Settings', title: "Set doctors' fees, tariffs and ward rents *yourself*", side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 1100, y: 290, z: 1.7}, {at: dur, x: 1110, y: 290, z: 1.78}],
  boxes: [{from: dur * 0.4, x: 1176, y: 145, w: 104, h: 282, label: 'Doctor fees'}],
});

// ---------- Department beats ----------
export const recReg = (dur = 120): Beat => ({
  shot: 'R2', kicker: 'Reception', title: 'Register a patient in *seconds*', sub: 'Scan an ID or ABHA card to fill the form', side: 'left', dur,
  cams: [full(0), {at: dur * 0.3, x: 560, y: 280, z: 1.8}, {at: dur, x: 580, y: 290, z: 1.9}],
  boxes: [{from: dur * 0.35, x: 300, y: 203, w: 182, h: 34, label: 'Scan ID / ABHA'}],
  clicks: [{at: Math.round(dur * 0.7), x: 390, y: 220, fromX: 650, fromY: 420}],
});
export const recQueue = (dur = 120): Beat => ({
  shot: 'R5', kicker: 'Appointments', title: 'Slots, bookings and *token queues*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 760, y: 420, z: 1.5}, {at: dur, x: 800, y: 420, z: 1.6}],
});
export const docDesk = (dur = 120): Beat => ({
  shot: 'D2', kicker: 'Doctor desk', title: "The doctor's queue, *ready when they are*", side: 'left', dur,
  cams: [full(0), {at: dur * 0.35, x: 900, y: 200, z: 1.7}, {at: dur, x: 920, y: 210, z: 1.8}],
  clicks: [{at: Math.round(dur * 0.65), x: 1335, y: 189, fromX: 1100, fromY: 420}],
});
export const docVitals = (dur = 120): Beat => ({
  shot: 'D4', kicker: 'ICU', title: 'Vitals trends with *early-warning alerts*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 720, y: 600, z: 1.7}, {at: dur, x: 740, y: 610, z: 1.8}],
  boxes: [{from: dur * 0.4, x: 660, y: 552, w: 234, h: 28, label: 'NEWS2 alert'}],
});
export const nurseBeds = (dur = 120): Beat => ({
  shot: 'N2', kicker: 'Wards', title: 'A *live bed board* for every ward', side: 'left', dur,
  cams: [full(0), {at: dur * 0.3, x: 840, y: 160, z: 1.7}, {at: dur * 0.6, x: 840, y: 470, z: 1.55}, {at: dur, x: 860, y: 480, z: 1.6}],
});
export const nurseChart = (dur = 120): Beat => ({
  shot: 'N5', kicker: 'Nursing', title: 'Rounds, notes and *vital charts*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 700, y: 420, z: 1.6}, {at: dur, x: 720, y: 470, z: 1.65}],
});
export const otBeat = (dur = 120): Beat => ({
  shot: 'N10', kicker: 'Operation theatre', title: 'OT schedule with *full surgical team*', side: 'left', dur,
  cams: [full(0), {at: dur * 0.35, x: 720, y: 300, z: 1.5}, {at: dur, x: 760, y: 330, z: 1.6}],
});
export const labBeat = (dur = 120): Beat => ({
  shot: 'L2', kicker: 'Lab & X-ray', title: 'From sample to report, *tracked*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 840, y: 170, z: 1.6}, {at: dur, x: 860, y: 175, z: 1.7}],
});
export const labXray = (dur = 120): Beat => ({
  shot: 'L5', kicker: 'Radiology', title: 'Enter findings, *release in one click*', side: 'left', dur,
  cams: [full(0), {at: dur * 0.3, x: 760, y: 400, z: 1.4}, {at: dur, x: 900, y: 520, z: 1.6}],
  clicks: [{at: Math.round(dur * 0.7), x: 1065, y: 648, fromX: 800, fromY: 760}],
});
export const pharmaStock = (dur = 120): Beat => ({
  shot: 'P7', kicker: 'Pharmacy', title: 'Stock, batches and *expiry alerts*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 760, y: 560, z: 1.5}, {at: dur, x: 800, y: 580, z: 1.6}],
  boxes: [{from: dur * 0.4, x: 930, y: 488, w: 135, h: 322, label: 'Expiry'}],
});
export const pharmaPO = (dur = 120): Beat => ({
  shot: 'P9', kicker: 'Purchase', title: 'Re-order lists and *purchase orders*', side: 'left', dur,
  cams: [full(0), {at: dur * 0.35, x: 720, y: 420, z: 1.45}, {at: dur, x: 720, y: 420, z: 1.55}],
});
export const billOpd = (dur = 120): Beat => ({
  shot: 'B2', kicker: 'Billing', title: 'OPD bills with your *own rate list*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 620, y: 560, z: 1.5}, {at: dur, x: 640, y: 570, z: 1.6}],
});
export const billFinal = (dur = 120): Beat => ({
  shot: 'B8', kicker: 'Discharge', title: 'Final bill and settlement, *no surprises*', side: 'left', dur,
  cams: [full(0), {at: dur * 0.35, x: 1180, y: 480, z: 1.6}, {at: dur, x: 1180, y: 520, z: 1.7}],
  boxes: [{from: dur * 0.4, x: 995, y: 485, w: 380, h: 38, label: 'Balance payable'}],
});

export const WALL_SHOTS = ['R2', 'D2', 'N2', 'N10', 'L2', 'P7', 'B8', 'O1'];
export const WALL_LABELS = ['Reception', 'Doctor', 'Wards', 'OT', 'Lab & X-ray', 'Pharmacy', 'Billing', 'Owner'];
export const ownerAttendance = (dur = 120): Beat => ({
  shot: 'O5', kicker: 'Attendance', title: 'Who is in, who is late, *at a glance*', side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 840, y: 240, z: 1.6}, {at: dur, x: 860, y: 250, z: 1.68}],
});
export const pharmaDispense = (dur = 105): Beat => ({
  shot: 'P2', kicker: 'Dispensing', title: "Dispense the doctor's prescription *in a few taps*", side: 'right', dur,
  cams: [full(0), {at: dur * 0.35, x: 480, y: 500, z: 1.5}, {at: dur, x: 500, y: 560, z: 1.6}],
  clicks: [{at: Math.round(dur * 0.72), x: 1105, y: 787, fromX: 900, fromY: 600}],
});
