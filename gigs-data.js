/**
 * ============================================================================
 * NIIO - CALENDARIO DATE / GIGS
 * ============================================================================
 * 
 * COME MODIFICARE / AGGIUNGERE NUOVE DATE:
 * 1. Modifica o aggiungi un blocco tra le parentesi graffe { ... } nell'array NIIO_GIGS qui sotto.
 * 2. Ogni data contiene:
 *    - date:      La data dell'evento (es. "09/01/2027")
 *    - venue:     Il locale o il festival (es. "Ronin", "The Sanctuary", "Gate")
 *    - city:      La città / nazione (es. "Milan, IT", "Verona, IT")
 *    - ticketUrl: Link per i biglietti (es. "https://dice.fm/..." oppure "#" se non ancora disponibile)
 *    - status:    Testo del bottone (es. "Tickets", "Free Entry", "Sold Out", "Info soon")
 * 
 * NOTA IMPORTANTE:
 * - Le date future vengono mostrate in alto in ordine cronologico.
 * - Alle 06:00 del mattino successivo all'evento, ogni data scaduta passa
 *   automaticamente nella sezione "Past Dates" (in ordine dalla più recente).
 * - Per nascondere completamente la sezione delle date passate, imposta:
 *   window.NIIO_SHOW_PAST_GIGS = false;
 */

window.NIIO_SHOW_PAST_GIGS = true;

window.NIIO_GIGS = [
  // --- UPCOMING 2027 ---
  {
    date: "09/01/2027",
    venue: "The Sanctuary",
    city: "Milan, IT",
    ticketUrl: "#",
    status: "Tickets"
  },
  {
    date: "30/01/2027",
    venue: "Ronin",
    city: "Milan, IT",
    ticketUrl: "#",
    status: "Tickets"
  },
  {
    date: "19/03/2027",
    venue: "Gate",
    city: "Milan, IT",
    ticketUrl: "#",
    status: "Tickets"
  },

  // --- PAST 2026 ---
  {
    date: "20/12/2026",
    venue: "Mogo",
    city: "Milan, IT",
    ticketUrl: "https://partiful.com/e/fLkDvJYfsGBCXscLP7rS?c=Shvc2KIg",
    status: "Tickets"
  },
  {
    date: "18/12/2026",
    venue: "The Sanctuary",
    city: "Milan, IT",
    ticketUrl: "https://xceed.me/it/milano/event/niio-at-the-sanctuary-milan/256489",
    status: "Tickets"
  },
  {
    date: "12/12/2026",
    venue: "The Sanctuary",
    city: "Milan, IT",
    ticketUrl: "https://xceed.me/it/milano/event/cincity-at-the-sanctuary-milan/255542/channel/2a-srl",
    status: "Tickets"
  },
  {
    date: "05/12/2026",
    venue: "Ronin",
    city: "Milan, IT",
    ticketUrl: "https://partiful.com/e/vT3WRHQIB1s2vLVzxmco?c=1cFTKvUj",
    status: "Tickets"
  },
  {
    date: "28/11/2026",
    venue: "Ronin",
    city: "Milan, IT",
    ticketUrl: "https://partiful.com/e/6wZDiggFxt5ML2rzsPeN?c=P1gQ1mJu",
    status: "Tickets"
  },
  {
    date: "14/11/2026",
    venue: "The Sanctuary",
    city: "Milan, IT",
    ticketUrl: "https://xceed.me/it/milano/event/super-flu-at-the-sanctuary-milan/251375/channel/2a-srl",
    status: "Tickets"
  },
  {
    date: "13/11/2026",
    venue: "Officina",
    city: "Milan, IT",
    ticketUrl: "https://xceed.me/en/milano/event/soulstice-at-officina-milano-1/250657/channel/soulstice-1",
    status: "Tickets"
  },
  {
    date: "07/11/2026",
    venue: "Ronin",
    city: "Milan, IT",
    ticketUrl: "#",
    status: "Tickets"
  }
];
