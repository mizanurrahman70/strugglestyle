// The builder's whole state and the rules for changing it (design D10): the selection, the active collection tab,
// the showcase view, the open rail flyout, the last kind of look change (it picks the transition), and the calculator fields.
import { fabricOf, initialSelection, lookCm, lookMoq, normalizeSelection, pickColour, pickFabric, pickGarment } from './utils.js';

// GSM follows the fabric, MOQ follows the garments and CM follows the garments' cut & make, each only when that
// source changes: a value the buyer typed stays until the garments or fabric change again (legacy syncCalc).
export function syncInputs(cat, state) {
  const inputs = { ...state.inputs };
  const synced = { ...state.synced };
  const fabric = fabricOf(cat, state.sel);
  const moq = lookMoq(cat, state.sel);
  const cm = lookCm(cat, state.sel);
  if (synced.fabric !== fabric.id) {
    inputs.gsm = String(fabric.g);
    synced.fabric = fabric.id;
  }
  if (synced.moq !== moq) {
    inputs.moq = String(moq);
    synced.moq = moq;
  }
  if (synced.cm !== cm) {
    inputs.cm = String(cm);
    synced.cm = cm;
  }
  return { ...state, inputs, synced };
}

export function initBuilder({ cat, style = null }) {
  return syncInputs(cat, {
    // A style tab can name a garment the catalogue no longer has: normalizing takes it off.
    sel: normalizeSelection(cat, initialSelection(cat, style)),
    styleId: style?.id ?? null, // the active collection tab; its detail photos follow it
    view: 'look', // look | detail | fabric
    flyOpen: null, // colour | fabric | wash | size
    mode: undefined, // turn | drape: how the next look arrives (none for the first one)
    inputs: { qty: '1000', moq: '', gsm: '', cm: '', ship: shipId(cat, cat.initial.ship ?? 'sea') },
    synced: {},
  });
}

// The shipping method's id when the catalogue has it, else the first method's.
const shipId = (cat, id) => (cat.pricing.shipping.some((s) => s.id === id) ? id : cat.pricing.shipping[0].id);

// A look change always syncs the calculator; a garment change also leaves the swatch view for the whole look.
function changed(cat, state, sel, mode) {
  if (sel === state.sel) return state;
  return syncInputs(cat, { ...state, sel: normalizeSelection(cat, sel), mode });
}

export function builderReducer(state, action) {
  const { cat } = action;
  switch (action.type) {
    case 'garment': {
      const next = changed(cat, state, pickGarment(cat, state.sel, action.id), 'turn');
      return next === state || state.view !== 'fabric' ? next : { ...next, view: 'look' };
    }
    case 'colour':
      return changed(cat, state, pickColour(state.sel, action.garment, action.colour), 'drape');
    case 'fabric':
      return changed(cat, state, pickFabric(cat, state.sel, action.id), 'drape');
    case 'style': {
      const sel = { ...state.sel, full: null, top: action.style.top, bottom: action.style.bottom };
      return syncInputs(cat, { ...state, sel, styleId: action.style.id, mode: 'turn' });
    }
    case 'wash':
      return { ...state, sel: { ...state.sel, wash: action.id } };
    case 'size':
      return { ...state, sel: { ...state.sel, size: action.id } };
    case 'view':
      return { ...state, view: action.view };
    case 'fly':
      return { ...state, flyOpen: action.open };
    // The catalogue changed under the builder (an edit in the editor, published and refreshed): drop what it no longer
    // offers, and refill GSM, MOQ and CM from the new figures so the edit shows at once.
    case 'catalogue': {
      const sel = normalizeSelection(cat, state.sel);
      const inputs = { ...state.inputs, ship: shipId(cat, state.inputs.ship) };
      return syncInputs(cat, { ...state, sel, inputs, synced: {} });
    }
    case 'input':
      return { ...state, inputs: { ...state.inputs, [action.name]: action.value } };
    default:
      return state;
  }
}
