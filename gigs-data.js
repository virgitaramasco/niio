/**
 * ============================================================================
 * NIIO - CALENDARIO DATE / GIGS
 * ============================================================================
 * 
 * COME MODIFICARE / AGGIUNGERE NUOVE DATE:
 * 1. Modifica o aggiungi un blocco tra le parentesi graffe { ... } nell'array NIIO_GIGS qui sotto.
 * 2. Ogni data contiene:
 *    - date:      La data dell'evento (es. "07/11/2026")
 *    - venue:     Il locale o il festival (es. "Ronin", "The Sanctuary", "Officina")
 *    - city:      La città / nazione (es. "Milan, IT", "Verona, IT")
 *    - ticketUrl: Link per i biglietti (es. "https://dice.fm/..." oppure "#" se non ancora disponibile)
 *    - status:    Testo del bottone (es. "Tickets", "Free Entry", "Sold Out", "Info soon")
 * 
 * NOTA IMPORTANTE:
 * Le date passate VENGONO RIMOSSE AUTOMATICAMENTE dal sito!
 * Non c'è bisogno di cancellarle a mano: il sistema verifica l'orario attuale
 * e mostra ai visitatori esclusivamente le date future in ordine cronologico.
 * Se non ci sono date in programma, il sito mostra automaticamente "No upcoming tour dates".
 */

window.NIIO_GIGS = [
  {
    date: "05/12/2026",
    venue: "Ronin",
    city: "Milan, IT",
    ticketUrl: "https://partiful.com/e/vT3WRHQIB1s2vLVzxmco?c=1cFTKvUj",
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
    date: "18/12/2026",
    venue: "The Sanctuary",
    city: "Milan, IT",
    ticketUrl: "https://xceed.me/it/milano/event/niio-at-the-sanctuary-milan/256489",
    status: "Tickets"
  },
  {
    date: "20/12/2026",
    venue: "Mogo",
    city: "Milan, IT",
    ticketUrl: "https://partiful.com/e/fLkDvJYfsGBCXscLP7rS?c=Shvc2KIg",
    status: "Tickets"
  }
];
