// « J'assiste à la messe ici » : la messe du jour choisie (journal + passeport), utilisée par le missel et le sermon.
import { today, churchLabel } from "./ui.js";
import * as store from "./store.js";

export const idMesse = (c, d = today()) => "messe-" + d + "-" + c.id;
export async function assisterMesse(c) {
  const d = today(), id = idMesse(c, d);
  if (!store.get("journal", id)) await store.put("journal", id, { id, date: d, categorie: "Messe", eglise: churchLabel(c), egliseId: c.id, notes: "", passages: "", reflexions: "", intentions: "" });
  if (!store.get("visits", c.id)) await store.put("visits", c.id, { churchId: c.id, nom: churchLabel(c), date: d, note: "" });
  const mc = { date: d, id, eglise: churchLabel(c), egliseId: c.id };
  store.prefs.setQuiet("messeEnCours", mc);
  return mc;
}
// messe choisie aujourd'hui, ou null
export const messeDuJour = () => { const mc = store.prefs.get("messeEnCours", null); return mc && mc.date === today() ? mc : null; };
